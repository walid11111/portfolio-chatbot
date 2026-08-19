import json
import logging
import os
import pickle

from langchain_core.documents import Document
from rank_bm25 import BM25Okapi

logger = logging.getLogger(__name__)


def build_bm25_index(
    documents: list[Document],
    bm25_index_dir: str,
) -> BM25Okapi:
    corpus_texts = []
    for doc in documents:
        corpus_texts.append(doc.page_content)

    tokenized = [text.lower().split() for text in corpus_texts]
    bm25 = BM25Okapi(tokenized)

    os.makedirs(bm25_index_dir, exist_ok=True)

    with open(os.path.join(bm25_index_dir, "bm25.pkl"), "wb") as f:
        pickle.dump(bm25, f)

    doc_texts = [doc.page_content for doc in documents]
    with open(os.path.join(bm25_index_dir, "documents.json"), "w", encoding="utf-8") as f:
        json.dump(doc_texts, f, ensure_ascii=False)

    logger.info("Built BM25 index with %d documents", len(documents))
    return bm25


def load_bm25_index(
    bm25_index_dir: str,
) -> tuple[BM25Okapi | None, list[list[str]], list[str]]:
    bm25_path = os.path.join(bm25_index_dir, "bm25.pkl")
    docs_path = os.path.join(bm25_index_dir, "documents.json")
    if not os.path.exists(bm25_path) or not os.path.exists(docs_path):
        logger.warning("BM25 index not found at %s", bm25_index_dir)
        return None, [], []

    try:
        with open(bm25_path, "rb") as f:
            bm25 = pickle.load(f)
        with open(docs_path, "r", encoding="utf-8") as f:
            doc_texts = json.load(f)
        tokenized_corpus = [text.lower().split() for text in doc_texts]
        logger.info("Loaded BM25 index with %d documents", len(doc_texts))
        return bm25, tokenized_corpus, doc_texts
    except Exception as exc:
        logger.error("Failed to load BM25 index: %s", exc)
        return None, [], []
