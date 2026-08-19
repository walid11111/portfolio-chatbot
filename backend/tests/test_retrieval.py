import tempfile
from unittest.mock import MagicMock, patch

from app.services.retrieval.hybrid_retriever import HybridRetriever


class TestDenseRetriever:
    def test_dense_retriever(self):
        mock_chroma = MagicMock()
        mock_chroma.similarity_search.return_value = [
            ("doc1", 0.9),
            ("doc2", 0.8),
        ]
        from app.services.retrieval.dense_retriever import DenseRetriever

        retriever = DenseRetriever(chroma_manager=mock_chroma)
        results = retriever.search("test query", k=2)
        assert len(results) == 2
        assert results[0][0] == "doc1"


class TestSparseRetriever:
    def test_sparse_retriever(self):
        from app.services.retrieval.sparse_retriever import SparseRetriever

        with tempfile.TemporaryDirectory() as tmpdir:
            retriever = SparseRetriever(bm25_index_dir=tmpdir)
            retriever.add_documents(["Walid is a developer", "He knows React"])
            results = retriever.search("developer", k=2)
            assert len(results) > 0


class TestHybridRetriever:
    def test_hybrid_rrf(self):
        mock_dense = MagicMock()
        mock_dense.search.return_value = [
            ("doc1", 0.9),
            ("doc2", 0.8),
            ("doc3", 0.7),
        ]
        mock_sparse = MagicMock()
        mock_sparse.search.return_value = [
            ("doc2", 0.85),
            ("doc4", 0.75),
            ("doc1", 0.7),
        ]
        hybrid = HybridRetriever(dense=mock_dense, sparse=mock_sparse)
        results = hybrid.search("test", k_dense=3, k_sparse=3, k_final=2)
        assert len(results) == 2
        texts = [r[0] for r in results]
        assert "doc1" in texts or "doc2" in texts


class TestReranker:
    def test_reranker(self):
        from app.services.retrieval.reranker import Reranker

        reranker = Reranker()
        docs = ["Walid is a developer", "He knows React"]
        results = reranker.rerank("developer", docs, top_k=1)
        assert len(results) == 1
