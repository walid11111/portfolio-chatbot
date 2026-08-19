import json
import logging
import os
import pickle

from rank_bm25 import BM25Okapi

logger = logging.getLogger(__name__)


class SparseRetriever:
    def __init__(self, bm25_index_dir: str):
        self.bm25_index_dir = bm25_index_dir
        self.bm25: BM25Okapi | None = None
        self.documents: list[str] = []
        self.corpus: list[list[str]] = []

    def load_index(self) -> None:
        bm25_path = os.path.join(self.bm25_index_dir, "bm25.pkl")
        docs_path = os.path.join(self.bm25_index_dir, "documents.json")
        if os.path.exists(bm25_path) and os.path.exists(docs_path):
            with open(bm25_path, "rb") as f:
                self.bm25 = pickle.load(f)
            with open(docs_path, "r", encoding="utf-8") as f:
                self.documents = json.load(f)
            self.corpus = [self._tokenize(doc) for doc in self.documents]
            logger.info("Loaded BM25 index with %d documents", len(self.documents))
        else:
            logger.warning("No BM25 index found at %s — sparse retrieval disabled until ingestion is run", self.bm25_index_dir)
            self.bm25 = None

    def save_index(self) -> None:
        os.makedirs(self.bm25_index_dir, exist_ok=True)
        bm25_path = os.path.join(self.bm25_index_dir, "bm25.pkl")
        docs_path = os.path.join(self.bm25_index_dir, "documents.json")
        with open(bm25_path, "wb") as f:
            pickle.dump(self.bm25, f)
        with open(docs_path, "w", encoding="utf-8") as f:
            json.dump(self.documents, f, ensure_ascii=False)
        logger.info("Saved BM25 index with %d documents", len(self.documents))

    def _tokenize(self, text: str) -> list[str]:
        return text.lower().split()

    def search(self, query: str, k: int = 10) -> list[tuple[str, float]]:
        if self.bm25 is None:
            return []
        tokenized_query = self._tokenize(query)
        scores = self.bm25.get_scores(tokenized_query)
        indexed = list(enumerate(scores))
        indexed.sort(key=lambda x: x[1], reverse=True)
        results = []
        for idx, score in indexed[:k]:
            results.append((self.documents[idx], float(score)))
        logger.debug("Sparse search returned %d results for query: %s", len(results), query[:50])
        return results

    def add_documents(self, documents: list[str]) -> None:
        self.documents.extend(documents)
        self.corpus.extend(self._tokenize(d) for d in documents)
        if self.bm25 is None:
            self.bm25 = BM25Okapi(self.corpus)
        else:
            self.bm25 = BM25Okapi(self.corpus)

    def remove_document(self, doc_id: str) -> None:
        filtered: list[str] = []
        for doc in self.documents:
            if doc_id not in doc:
                filtered.append(doc)
        self.documents = filtered
        self.corpus = [self._tokenize(d) for d in self.documents]
        self.bm25 = BM25Okapi(self.corpus)
