import json
import logging
import threading
from typing import AsyncGenerator

from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import StreamingResponse
from langchain_groq import ChatGroq

from app.config import Settings
from app.core.rate_limit import check_rate_limit
from app.deps import get_settings, get_vectorstore
from app.models.schemas import ChatRequest, HealthResponse
from app.services.crag.corrective_chain import CorrectiveRAGChain
from app.services.crag.grader import RelevanceGrader
from app.services.crag.query_rewriter import QueryRewriter
from app.services.memory import SessionMemory
from app.services.rag_chain import RAGChain
from app.services.retrieval.dense_retriever import DenseRetriever
from app.services.retrieval.hybrid_retriever import HybridRetriever
from app.services.retrieval.reranker import Reranker
from app.services.retrieval.sparse_retriever import SparseRetriever
from app.services.vectorstore import ChromaManager

logger = logging.getLogger(__name__)

router = APIRouter()

_session_memory: SessionMemory | None = None
_corrective_chain: CorrectiveRAGChain | None = None
_init_lock = threading.Lock()


def _get_llm(settings: Settings) -> ChatGroq:
    return ChatGroq(
        api_key=settings.groq_api_key,
        model_name=settings.model_name,
        temperature=settings.temperature,
        max_tokens=settings.max_tokens,
        model_kwargs={"reasoning_effort": settings.reasoning_effort},
    )


def _init_services(settings: Settings) -> None:
    global _session_memory, _corrective_chain
    if _corrective_chain is not None:
        return

    with _init_lock:
        if _corrective_chain is not None:
            return

        logger.info("Initializing RAG services")
        _session_memory = SessionMemory(ttl_minutes=settings.session_ttl_minutes)
        chroma_manager = get_vectorstore()
        llm = _get_llm(settings)

        dense = DenseRetriever(chroma_manager=chroma_manager)
        sparse = SparseRetriever(bm25_index_dir=settings.bm25_index_dir)
        sparse.load_index()
        hybrid = HybridRetriever(dense=dense, sparse=sparse)
        reranker = Reranker(model_name=settings.reranker_model)
        reranker.load_model()
        grader = RelevanceGrader(llm=llm)
        rewriter = QueryRewriter(llm=llm)

        _corrective_chain = CorrectiveRAGChain(
            hybrid_retriever=hybrid,
            reranker=reranker,
            grader=grader,
            query_rewriter=rewriter,
            llm=llm,
            session_memory=_session_memory,
            settings=settings,
        )
        logger.info("RAG services initialized")

        # Pre-warm the embedding model + collection so the first user message
        # doesn't pay a multi-second model-load penalty.
        try:
            chroma_manager.similarity_search(query="warmup", k=1)
            logger.info("Vectorstore warmed up")
        except Exception as exc:
            logger.warning("Vectorstore warmup failed: %s", exc)


@router.post("/api/chat")
async def chat(
    request: Request,
    chat_request: ChatRequest,
    settings: Settings = Depends(get_settings),
):
    check_rate_limit(request)

    if not chat_request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    _init_services(settings)

    async def stream_generator() -> AsyncGenerator[bytes, None]:
        try:
            async for word in _corrective_chain.invoke(
                query=chat_request.message, session_id=chat_request.session_id
            ):
                # JSON-encode so tokens containing newlines keep valid SSE framing.
                yield f"data: {json.dumps(word)}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as exc:
            logger.error("Chat streaming error: %s", exc)
            yield f"data: {json.dumps('I encountered an error. Please try again.')}\n\n"
            yield "data: [DONE]\n\n"

    return StreamingResponse(
        stream_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@router.get("/health", response_model=HealthResponse)
async def health(
    settings: Settings = Depends(get_settings),
):
    return HealthResponse(status="ok", model=settings.model_name)
