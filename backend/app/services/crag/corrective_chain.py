import asyncio
import logging
from collections.abc import AsyncGenerator

from langchain_groq import ChatGroq

from app.config import Settings
from app.services.crag.grader import RelevanceGrader
from app.services.crag.query_rewriter import QueryRewriter
from app.services.memory import SessionMemory
from app.services.rag_chain import RAGChain
from app.services.retrieval.hybrid_retriever import HybridRetriever
from app.services.retrieval.reranker import Reranker

logger = logging.getLogger(__name__)


class CorrectiveRAGChain:
    def __init__(
        self,
        hybrid_retriever: HybridRetriever,
        reranker: Reranker,
        grader: RelevanceGrader,
        query_rewriter: QueryRewriter,
        llm: ChatGroq,
        session_memory: SessionMemory,
        settings: Settings,
    ):
        self.hybrid_retriever = hybrid_retriever
        self.reranker = reranker
        self.grader = grader
        self.query_rewriter = query_rewriter
        self.llm = llm
        self.session_memory = session_memory
        self.settings = settings
        self.rag_chain = RAGChain(llm=llm, settings=settings)

    async def invoke(
        self, query: str, session_id: str
    ) -> AsyncGenerator[str, None]:
        chat_history = self.session_memory.get_session(session_id)

        logger.debug("CRAG: Starting for query='%s' session=%s", query[:50], session_id)

        candidate_docs = await asyncio.to_thread(
            self.hybrid_retriever.search,
            query=query,
            k_dense=self.settings.retrieval_k_dense,
            k_sparse=self.settings.retrieval_k_sparse,
            k_final=self.settings.retrieval_k_final,
        )
        if not candidate_docs:
            logger.debug("CRAG: No documents retrieved")
            self.session_memory.add_message(session_id, "assistant", "I don't have that information")
            yield "I don't have that information"
            return

        candidate_texts = [doc for doc, _ in candidate_docs]
        logger.debug(
            "CRAG: Retrieved %d docs, top score=%.4f",
            len(candidate_texts),
            candidate_docs[0][1],
        )

        reranked = await asyncio.to_thread(
            self.reranker.rerank,
            query=query,
            documents=candidate_texts,
            top_k=self.settings.retrieval_k_final,
        )
        if not reranked:
            logger.debug("CRAG: Reranker returned no results")
            self.session_memory.add_message(session_id, "assistant", "I don't have that information")
            yield "I don't have that information"
            return

        reranked_texts = [doc for doc, _ in reranked]
        logger.debug(
            "CRAG: After rerank, top score=%.4f",
            reranked[0][1],
        )

        grade, confidence = await asyncio.to_thread(self.grader.grade, query, reranked_texts)
        logger.debug(
            "CRAG: Grade=%s, confidence=%.2f (threshold=%.2f)",
            grade,
            confidence,
            self.settings.crag_relevance_threshold,
        )

        if grade == "relevant":
            async for token in self._generate_and_stream(query, reranked_texts, chat_history, session_id):
                yield token
            return

        if grade == "ambiguous":
            logger.debug("CRAG: Ambiguous, attempting query rewrite")
            rewritten = await asyncio.to_thread(self.query_rewriter.rewrite, query, chat_history)

            candidate_docs_2 = await asyncio.to_thread(
                self.hybrid_retriever.search,
                query=rewritten,
                k_dense=self.settings.retrieval_k_dense,
                k_sparse=self.settings.retrieval_k_sparse,
                k_final=self.settings.retrieval_k_final,
            )
            if candidate_docs_2:
                candidate_texts_2 = [doc for doc, _ in candidate_docs_2]
                reranked_2 = await asyncio.to_thread(
                    self.reranker.rerank,
                    query=rewritten,
                    documents=candidate_texts_2,
                    top_k=self.settings.retrieval_k_final,
                )
                if reranked_2:
                    reranked_texts_2 = [doc for doc, _ in reranked_2]
                    grade2, confidence2 = await asyncio.to_thread(
                        self.grader.grade, rewritten, reranked_texts_2
                    )
                    logger.debug(
                        "CRAG: After rewrite, grade=%s, confidence=%.2f",
                        grade2,
                        confidence2,
                    )
                    if grade2 == "relevant":
                        async for token in self._generate_and_stream(
                            rewritten, reranked_texts_2, chat_history, session_id
                        ):
                            yield token
                        return

            # Graceful degradation: docs were retrieved but grading stayed ambiguous
            # (e.g. LLM grader unavailable). Answer from the best-ranked context and
            # let the generation prompt decide whether it contains enough information,
            # instead of hard-refusing every question.
            logger.debug("CRAG: Still ambiguous after rewrite, generating best-effort answer")
            async for token in self._generate_and_stream(query, reranked_texts, chat_history, session_id):
                yield token
            return

        logger.debug("CRAG: No relevant information found")
        self.session_memory.add_message(session_id, "assistant", "I don't have that information")
        yield "I don't have that information"

    async def _generate_and_stream(
        self,
        query: str,
        context_docs: list[str],
        chat_history: list[dict],
        session_id: str,
    ) -> AsyncGenerator[str, None]:
        """Stream the answer token-by-token and persist it to memory once complete."""
        self.session_memory.add_message(session_id, "user", query)
        parts: list[str] = []
        try:
            async for token in self.rag_chain.stream(
                query=query,
                context_docs=context_docs,
                chat_history=chat_history,
            ):
                parts.append(token)
                yield token
        finally:
            full_response = "".join(parts).strip()
            if full_response:
                self.session_memory.add_message(session_id, "assistant", full_response)
