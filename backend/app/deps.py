from functools import lru_cache

from app.config import Settings
from app.services.vectorstore import ChromaManager


@lru_cache
def get_settings() -> Settings:
    return Settings()


_chroma_manager: ChromaManager | None = None


def get_vectorstore() -> ChromaManager:
    global _chroma_manager
    if _chroma_manager is None:
        settings = get_settings()
        _chroma_manager = ChromaManager(persist_directory=settings.chroma_persist_dir)
    return _chroma_manager
