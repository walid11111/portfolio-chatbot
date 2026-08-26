import argparse
import logging
import os
import sys

from langchain_core.documents import Document

from app.config import Settings
from app.services.vectorstore import ChromaManager
from ingestion.bm25_index import build_bm25_index
from ingestion.chunking import chunk_documents
from ingestion.loaders import load_document
from ingestion.manifest import Manifest

logger = logging.getLogger(__name__)


def run_ingest(source_dir: str = "./data/source_documents", force: bool = False) -> dict:
    settings = Settings()
    manifest = Manifest(manifest_path="./data/manifest.json")
    chroma = ChromaManager(persist_directory=settings.chroma_persist_dir)

    previous_state = manifest.load()
    current_state = manifest.get_current_state(source_dir)
    added, modified, removed = manifest.detect_changes(previous_state, current_state)

    if force:
        added = list(current_state.keys())
        modified = []
        removed = []

    if not added and not modified and not removed:
        logger.info("No changes detected in source documents")
        return {"added": 0, "modified": 0, "removed": 0}

    all_documents = []

    for filename in removed:
        chroma.delete_chunks_by_source(filename)

    for filename in added + modified:
        file_path = os.path.join(source_dir, filename)
        if not os.path.isfile(file_path):
            continue
        docs = load_document(file_path)
        if not docs:
            continue

        if force or filename in modified:
            chroma.delete_chunks_by_source(filename)

        chunks = chunk_documents(
            docs,
            chunk_size=settings.chunk_size,
            chunk_overlap=settings.chunk_overlap,
        )
        all_documents.extend(chunks)

        for i, chunk in enumerate(chunks):
            doc_id = f"{filename}_chunk_{i}"
            chroma.add_documents(
                documents=[chunk.page_content],
                metadatas=[chunk.metadata],
                ids=[doc_id],
            )

    # Rebuild BM25 from the FULL corpus (source of truth: Chroma) so sparse
    # retrieval never diverges from dense retrieval after incremental updates.
    full_corpus_texts = chroma.get_all_documents()
    if full_corpus_texts:
        corpus_docs = [Document(page_content=text) for text in full_corpus_texts]
        build_bm25_index(corpus_docs, settings.bm25_index_dir)

    manifest.update(current_state)

    summary = {
        "added": len(added),
        "modified": len(modified),
        "removed": len(removed),
    }
    logger.info("Ingest complete: added=%d, modified=%d, removed=%d", *summary.values())
    return summary


def main() -> None:
    logging.basicConfig(level=logging.INFO)
    parser = argparse.ArgumentParser(description="Ingest documents into the RAG pipeline")
    parser.add_argument("--source-dir", default="./data/source_documents", help="Source documents directory")
    parser.add_argument("--force", action="store_true", help="Force re-process all files")
    args = parser.parse_args()
    summary = run_ingest(source_dir=args.source_dir, force=args.force)
    print(f"Added: {summary['added']}, Modified: {summary['modified']}, Removed: {summary['removed']}")


if __name__ == "__main__":
    main()
