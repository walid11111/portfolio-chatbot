import logging
from collections import defaultdict

from app.services.retrieval.dense_retriever import DenseRetriever
from app.services.retrieval.sparse_retriever import SparseRetriever

logger = logging.getLogger(__name__)

RRF_K = 60


class HybridRetriever:
    def __init__(self, dense: DenseRetriever, sparse: SparseRetriever):
        self.dense = dense
        self.sparse = sparse

    def search(
        self,
        query: str,
        k_dense: int = 10,
        k_sparse: int = 10,
        k_final: int = 6,
    ) -> list[tuple[str, float]]:
        dense_results = self.dense.search(query, k=k_dense)
        sparse_results = self.sparse.search(query, k=k_sparse)

        rrf_scores: dict[str, dict] = {}

        for rank, (text, score) in enumerate(dense_results):
            rrf_scores.setdefault(text, {"rrf": 0.0, "dense_score": score, "sparse_score": 0.0})
            rrf_scores[text]["rrf"] += 1.0 / (RRF_K + rank + 1)

        for rank, (text, score) in enumerate(sparse_results):
            rrf_scores.setdefault(text, {"rrf": 0.0, "dense_score": 0.0, "sparse_score": score})
            rrf_scores[text]["rrf"] += 1.0 / (RRF_K + rank + 1)

        sorted_items = sorted(rrf_scores.items(), key=lambda x: x[1]["rrf"], reverse=True)
        top = sorted_items[:k_final]

        if not top:
            return []

        max_rrf = top[0][1]["rrf"]
        if max_rrf == 0:
            max_rrf = 1.0

        results = [(text, data["rrf"] / max_rrf) for text, data in top]
        logger.debug(
            "Hybrid search: dense=%d, sparse=%d, final=%d for query: %s",
            len(dense_results),
            len(sparse_results),
            len(results),
            query[:50],
        )
        return results
