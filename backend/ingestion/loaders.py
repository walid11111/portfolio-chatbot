import logging
import os
from typing import Callable

from langchain_core.documents import Document

logger = logging.getLogger(__name__)

LOADER_REGISTRY: dict[str, Callable[[str], list[Document]]] = {}


def register_loader(extension: str):
    def decorator(func: Callable[[str], list[Document]]):
        LOADER_REGISTRY[extension.lower()] = func
        return func
    return decorator


@register_loader(".pdf")
def load_pdf(file_path: str) -> list[Document]:
    from pypdf import PdfReader
    docs: list[Document] = []
    try:
        reader = PdfReader(file_path)
        for page_num, page in enumerate(reader.pages):
            text = page.extract_text()
            if text.strip():
                docs.append(
                    Document(
                        page_content=text.strip(),
                        metadata={
                            "source": os.path.basename(file_path),
                            "file_type": "pdf",
                            "page_number": page_num + 1,
                        },
                    )
                )
    except Exception as exc:
        logger.error("Failed to load PDF %s: %s", file_path, exc)
    return docs


@register_loader(".docx")
def load_docx(file_path: str) -> list[Document]:
    from docx import Document as DocxDocument
    docs: list[Document] = []
    try:
        doc = DocxDocument(file_path)
        text = "\n".join(p.text for p in doc.paragraphs if p.text.strip())
        if text.strip():
            docs.append(
                Document(
                    page_content=text.strip(),
                    metadata={
                        "source": os.path.basename(file_path),
                        "file_type": "docx",
                    },
                )
            )
    except Exception as exc:
        logger.error("Failed to load DOCX %s: %s", file_path, exc)
    return docs


@register_loader(".txt")
def load_txt(file_path: str) -> list[Document]:
    docs: list[Document] = []
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            text = f.read()
        if text.strip():
            docs.append(
                Document(
                    page_content=text.strip(),
                    metadata={
                        "source": os.path.basename(file_path),
                        "file_type": "txt",
                    },
                )
            )
    except Exception as exc:
        logger.error("Failed to load TXT %s: %s", file_path, exc)
    return docs


def load_document(file_path: str) -> list[Document]:
    ext = os.path.splitext(file_path)[1].lower()
    loader = LOADER_REGISTRY.get(ext)
    if loader is None:
        logger.warning("Unsupported file type: %s for %s", ext, file_path)
        return []
    return loader(file_path)
