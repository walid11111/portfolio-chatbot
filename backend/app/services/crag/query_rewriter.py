import logging

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq

logger = logging.getLogger(__name__)

REWRITER_SYSTEM_PROMPT = """You are a query rewriting assistant for a RAG system.
Given a user's question and their chat history, rewrite the question to be more specific and standalone for better document retrieval.

Rules:
1. If the question refers to previous context, incorporate that context to make it standalone.
2. If the question has multiple parts, extract the primary question.
3. Remove greetings, small talk, and filler words.
4. Output ONLY the rewritten query, nothing else.
5. Keep it concise (under 50 words).
"""


class QueryRewriter:
    def __init__(self, llm: ChatGroq):
        self.llm = llm

    def rewrite(self, original_query: str, chat_history: list[dict]) -> str:
        try:
            history_text = "\n".join(
                f"{msg['role']}: {msg['content']}"
                for msg in chat_history[-6:]
            )
            prompt = f"Chat History:\n{history_text}\n\nCurrent Question: {original_query}\n\nRewritten Query:"
            messages = [
                SystemMessage(content=REWRITER_SYSTEM_PROMPT),
                HumanMessage(content=prompt),
            ]
            response = self.llm.invoke(messages)
            rewritten = response.content.strip()
            if not rewritten:
                rewritten = original_query
            logger.debug(
                "Rewrote query: '%s' -> '%s'", original_query[:50], rewritten[:50]
            )
            return rewritten
        except Exception as exc:
            logger.error("Query rewrite failed: %s", exc)
            return original_query
