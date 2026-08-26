from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    groq_api_key: str = ""
    chroma_persist_dir: str = "./data/chroma"
    bm25_index_dir: str = "./data/bm25"
    reranker_model: str = "cross-encoder/ms-marco-MiniLM-L-6-v2"
    crag_relevance_threshold: float = 0.6
    cors_origins: str = "http://localhost:3000"
    model_name: str = "openai/gpt-oss-120b"
    reasoning_effort: str = "low"
    max_tokens: int = 2048
    temperature: float = 0.3
    chunk_size: int = 800
    chunk_overlap: int = 100
    retrieval_k_dense: int = 10
    retrieval_k_sparse: int = 10
    retrieval_k_final: int = 6
    session_ttl_minutes: int = 30

    model_config = {"env_file": ".env", "protected_namespaces": ("settings_",)}
