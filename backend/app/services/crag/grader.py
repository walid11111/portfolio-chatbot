import json
import logging
import re

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq

logger = logging.getLogger(__name__)

GRADER_SYSTEM_PROMPT = """You are a relevance grader for a RAG system.
Given a user question and retrieved document chunks, classify how relevant the chunks are.

Output a JSON object with these fields:
- "grade": one of "relevant", "ambiguous", "irrelevant"
- "confidence": float between 0.0 and 1.0
- "reasoning": brief explanation

Thresholds:
- confidence >= 0.7 -> relevant
- confidence >= 0.4 -> ambiguous
- confidence < 0.4 -> irrelevant

Examples:
Question: "What is Walid's experience with React?"
Chunks: ["Walid has 3 years of experience building React applications."]
Output: {"grade": "relevant", "confidence": 0.95, "reasoning": "The chunk directly answers the question about React experience."}

Question: "What is Walid's email?"
Chunks: ["Walid is a full-stack developer based in New York."]
Output: {"grade": "irrelevant", "confidence": 0.1, "reasoning": "The chunk does not contain any contact information."}
"""


class RelevanceGrader:
    def __init__(self, llm: ChatGroq):
        self.llm = llm

    def grade(self, query: str, documents: list[str]) -> tuple[str, float]:
        if not documents:
            logger.debug("No documents to grade for query: %s", query[:50])
            return ("irrelevant", 0.0)

        context = "\n\n---\n\n".join(
            f"Chunk {i+1}: {doc}" for i, doc in enumerate(documents)
        )
        user_prompt = f"Question: {query}\n\nRetrieved Chunks:\n{context}"

        try:
            messages = [
                SystemMessage(content=GRADER_SYSTEM_PROMPT),
                HumanMessage(content=user_prompt),
            ]
            response = self.llm.invoke(messages)
            content = response.content.strip()

            json_match = re.search(r"\{.*\}", content, re.DOTALL)
            if json_match:
                data = json.loads(json_match.group())
            else:
                data = json.loads(content)

            grade = data.get("grade", "irrelevant")
            confidence = float(data.get("confidence", 0.0))
            logger.debug(
                "Grader: grade=%s, confidence=%.2f for query: %s",
                grade,
                confidence,
                query[:50],
            )
            return (grade, confidence)
        except Exception as exc:
            logger.error("Grader failed for query '%s': %s", query[:50], exc)
            return ("ambiguous", 0.5)
