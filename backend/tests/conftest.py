import os
import tempfile

import pytest

from app.config import Settings


@pytest.fixture
def temp_dir():
    with tempfile.TemporaryDirectory() as tmpdir:
        yield tmpdir


@pytest.fixture
def test_settings(temp_dir):
    return Settings(
        chroma_persist_dir=os.path.join(temp_dir, "chroma"),
        bm25_index_dir=os.path.join(temp_dir, "bm25"),
    )


@pytest.fixture
def sample_documents():
    return [
        {
            "content": "Walid Khan is a full-stack developer with 5 years of experience.",
            "metadata": {"source": "test.txt", "file_type": "txt"},
        },
        {
            "content": "He specializes in React, Python, and cloud infrastructure.",
            "metadata": {"source": "test.txt", "file_type": "txt"},
        },
    ]
