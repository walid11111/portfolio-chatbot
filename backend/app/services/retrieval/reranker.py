import logging
from typing import Any

from sentence_transformers import CrossEncoder

logger = logging.getLogger(__name__)


class Reranker:
    def __init__(self, model_name: str = "cross-encoder/ms-marco-MiniLM-L-6-v2"):
        self.model_name = model_name
        self._model: CrossEncoder | None = None

    def load_model(self) -> None:
        if self._model is None:
            logger.info("Loading cross-encoder model: %s", self.model_name)
            self._model = CrossEncoder(self.model_name)

    def rerank(
        self,
        query: str,
        documents: list[str],
        top_k: int = 6,
    ) -> list[tuple[str, float]]:
        if not documents:
            return []
        try:
            self.load_model()
            pairs = [(query, doc) for doc in documents]
            scores = self._model.predict(pairs, show_progress_bar=False)
            scored = list(zip(documents, scores.tolist()))
            scored.sort(key=lambda x: x[1], reverse=True)
            result = scored[:top_k]
            logger.debug(
                "Reranker: top score=%.4f, bottom score=%.4f for top_k=%d",
                result[0][1] if result else 0,
                result[-1][1] if result else 0,
                top_k,
            )
            return result
        except Exception as exc:
            logger.error("Reranker failed: %s, falling back to input order", exc)
            return [(doc, 0.0) for doc in documents[:top_k]]
