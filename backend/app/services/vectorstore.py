import logging
from typing import Any

import chromadb
from chromadb import EmbeddingFunction
from chromadb.utils import embedding_functions

logger = logging.getLogger(__name__)


class ChromaManager:
    def __init__(self, persist_directory: str):
        self.persist_directory = persist_directory
        self._client: chromadb.PersistentClient | None = None
        self._collection: chromadb.Collection | None = None
        self._embedding_fn: EmbeddingFunction | None = None

    def _get_embedding_function(self) -> EmbeddingFunction:
        if self._embedding_fn is None:
            self._embedding_fn = embedding_functions.SentenceTransformerEmbeddingFunction(
                model_name="sentence-transformers/all-MiniLM-L6-v2"
            )
        return self._embedding_fn

    def _get_client(self) -> chromadb.PersistentClient:
        if self._client is None:
            self._client = chromadb.PersistentClient(path=self.persist_directory)
        return self._client

    def get_collection(self, name: str = "portfolio_docs") -> chromadb.Collection:
        if self._collection is None:
            client = self._get_client()
            self._collection = client.get_or_create_collection(
                name=name,
                embedding_function=self._get_embedding_function(),
            )
        return self._collection

    def similarity_search(self, query: str, k: int = 10) -> list[tuple[str, float]]:
        collection = self.get_collection()
        results = collection.query(query_texts=[query], n_results=k)
        documents = results.get("documents", [[]])[0]
        distances = results.get("distances", [[]])[0]
        metadatas = results.get("metadatas", [[]])[0]
        ids = results.get("ids", [[]])[0]
        if not documents:
            return []
        scores = [1.0 - (d / 2.0) for d in distances]
        paired: list[tuple[str, float]] = []
        for doc_text, score, meta, doc_id in zip(documents, scores, metadatas, ids):
            paired.append((doc_text, score))
        return paired

    def add_documents(self, documents: list[str], metadatas: list[dict], ids: list[str]) -> None:
        collection = self.get_collection()
        collection.add(documents=documents, metadatas=metadatas, ids=ids)
        logger.info("Added %d documents to Chroma", len(documents))

    def delete_document(self, document_id: str) -> None:
        collection = self.get_collection()
        collection.delete(ids=[document_id])
        logger.info("Deleted document %s from Chroma", document_id)

    def delete_chunks_by_source(self, filename: str) -> int:
        prefix = f"{filename}_chunk_"
        collection = self.get_collection()
        data = collection.get(include=[])
        ids = [i for i in (data.get("ids") or []) if str(i).startswith(prefix)]
        if ids:
            collection.delete(ids=ids)
            logger.info("Deleted %d chunks for source '%s' from Chroma", len(ids), filename)
        return len(ids)

    def get_all_documents(self) -> list[str]:
        collection = self.get_collection()
        result = collection.get(include=["documents"])
        return list(result.get("documents") or [])

    def count(self) -> int:
        collection = self.get_collection()
        return collection.count()
