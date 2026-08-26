from unittest.mock import AsyncMock, MagicMock, patch

import pytest


def _make_fake_stream(text: str):
    async def stream(*args, **kwargs):
        yield text

    return stream


class TestGrader:
    def test_grader_relevant(self):
        from app.services.crag.grader import RelevanceGrader

        mock_llm = MagicMock()
        mock_response = MagicMock()
        mock_response.content = '{"grade": "relevant", "confidence": 0.95, "reasoning": "Direct match"}'
        mock_llm.invoke.return_value = mock_response
        grader = RelevanceGrader(llm=mock_llm)
        grade, confidence = grader.grade("test query", ["relevant doc"])
        assert grade == "relevant"
        assert confidence == 0.95

    def test_grader_irrelevant(self):
        from app.services.crag.grader import RelevanceGrader

        mock_llm = MagicMock()
        mock_response = MagicMock()
        mock_response.content = '{"grade": "irrelevant", "confidence": 0.1, "reasoning": "No match"}'
        mock_llm.invoke.return_value = mock_response
        grader = RelevanceGrader(llm=mock_llm)
        grade, confidence = grader.grade("test query", ["unrelated doc"])
        assert grade == "irrelevant"
        assert confidence == 0.1


class TestCorrectiveChain:
    @pytest.mark.asyncio
    async def test_corrective_high_confidence(self):
        from app.services.crag.corrective_chain import CorrectiveRAGChain
        from app.config import Settings

        mock_hybrid = MagicMock()
        mock_hybrid.search.return_value = [("relevant doc about Walid", 0.9)]
        mock_reranker = MagicMock()
        mock_reranker.rerank.return_value = [("relevant doc about Walid", 0.95)]
        mock_grader = MagicMock()
        mock_grader.grade.return_value = ("relevant", 0.95)
        mock_rewriter = MagicMock()
        mock_llm = MagicMock()
        mock_memory = MagicMock()
        mock_memory.get_session.return_value = []
        settings = Settings()

        chain = CorrectiveRAGChain(
            hybrid_retriever=mock_hybrid,
            reranker=mock_reranker,
            grader=mock_grader,
            query_rewriter=mock_rewriter,
            llm=mock_llm,
            session_memory=mock_memory,
            settings=settings,
        )
        chain.rag_chain.stream = _make_fake_stream("Walid is a developer.")
        results = []
        async for word in chain.invoke("Tell me about Walid", "test-session"):
            results.append(word)
        combined = "".join(results)
        assert "don't have" not in combined

    @pytest.mark.asyncio
    async def test_corrective_low_relevance(self):
        from app.services.crag.corrective_chain import CorrectiveRAGChain
        from app.config import Settings

        mock_hybrid = MagicMock()
        mock_hybrid.search.return_value = [("unrelated doc", 0.3)]
        mock_reranker = MagicMock()
        mock_reranker.rerank.return_value = [("unrelated doc", 0.2)]
        mock_grader = MagicMock()
        mock_grader.grade.return_value = ("irrelevant", 0.1)
        mock_rewriter = MagicMock()
        mock_llm = MagicMock()
        mock_memory = MagicMock()
        mock_memory.get_session.return_value = []
        settings = Settings()

        chain = CorrectiveRAGChain(
            hybrid_retriever=mock_hybrid,
            reranker=mock_reranker,
            grader=mock_grader,
            query_rewriter=mock_rewriter,
            llm=mock_llm,
            session_memory=mock_memory,
            settings=settings,
        )
        results = []
        async for word in chain.invoke("Tell me about Walid", "test-session"):
            results.append(word)
        combined = "".join(results)
        assert "don't have that information" in combined
