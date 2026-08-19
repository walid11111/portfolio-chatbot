import logging

from app.services.vectorstore import ChromaManager

logger = logging.getLogger(__name__)


class DenseRetriever:
    def __init__(self, chroma_manager: ChromaManager):
        self.chroma_manager = chroma_manager

    def search(self, query: str, k: int = 10) -> list[tuple[str, float]]:
        results = self.chroma_manager.similarity_search(query, k=k)
        logger.debug("Dense search returned %d results for query: %s", len(results), query[:50])
        return results
