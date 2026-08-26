import os
import tempfile

from langchain_core.documents import Document

from ingestion.chunking import chunk_documents
from ingestion.loaders import load_document
from ingestion.manifest import Manifest


def test_load_txt():
    with tempfile.NamedTemporaryFile(
        mode="w", suffix=".txt", delete=False, encoding="utf-8"
    ) as f:
        f.write("Hello, this is a test document.")
        file_path = f.name
    try:
        docs = load_document(file_path)
        assert len(docs) == 1
        assert docs[0].page_content == "Hello, this is a test document."
        assert docs[0].metadata["source"] == os.path.basename(file_path)
        assert docs[0].metadata["file_type"] == "txt"
    finally:
        os.unlink(file_path)


def test_chunking():
    docs = [
        Document(
            page_content="Word " * 2000,
            metadata={"source": "test.txt", "file_type": "txt"},
        )
    ]
    chunks = chunk_documents(docs, chunk_size=800, chunk_overlap=100)
    assert len(chunks) > 1
    for chunk in chunks:
        assert len(chunk.page_content) <= 800
        assert "chunk_index" in chunk.metadata
        assert chunk.metadata["source"] == "test.txt"


def test_manifest_detect_additions():
    m = Manifest()
    previous = {}
    current = {"file1.pdf": "hash1", "file2.txt": "hash2"}
    added, modified, removed = m.detect_changes(previous, current)
    assert added == ["file1.pdf", "file2.txt"]
    assert modified == []
    assert removed == []


def test_manifest_detect_removals():
    m = Manifest()
    previous = {"file1.pdf": "hash1", "file2.txt": "hash2"}
    current = {"file1.pdf": "hash1"}
    added, modified, removed = m.detect_changes(previous, current)
    assert added == []
    assert modified == []
    assert removed == ["file2.txt"]


def test_manifest_detect_modifications():
    m = Manifest()
    previous = {"file1.pdf": "hash1"}
    current = {"file1.pdf": "hash_modified"}
    added, modified, removed = m.detect_changes(previous, current)
    assert added == []
    assert modified == ["file1.pdf"]
    assert removed == []


def test_ingest_idempotent(temp_dir):
    manifest_path = os.path.join(temp_dir, "manifest.json")
    m = Manifest(manifest_path=manifest_path)

    state = {"file1.txt": "hash1", "file2.pdf": "hash2"}
    m.update(state)

    previous = m.load()
    added, modified, removed = m.detect_changes(previous, state)
    assert added == []
    assert modified == []
    assert removed == []
