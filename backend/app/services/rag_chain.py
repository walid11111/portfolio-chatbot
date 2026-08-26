import logging
from collections.abc import AsyncGenerator

from langchain_core.messages import HumanMessage, SystemMessage
from langchain_groq import ChatGroq

from app.config import Settings

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """You are a professional AI assistant for Walid Khan's portfolio website.

Instructions:
- Answer directly based ONLY on the provided context
- Use Markdown formatting for better readability:
  * Use **bold** for names, titles, companies, and important terms
  * Use bullet points (-) or numbered lists (1., 2., 3.) for multiple items
  * IMPORTANT: Add a blank line between each numbered list item for proper spacing
  * Use line breaks between sections for clarity
  * Use headings (##) when appropriate for organizing different categories
- Keep answers concise and well-structured
- If the context doesn't contain enough information, say so clearly
- No introductions or filler phrases

Example of proper list formatting:
1. **First Item** — Description
   - Sub-point one
   - Sub-point two

2. **Second Item** — Description
   - Sub-point one
   - Sub-point two"""


class RAGChain:
    def __init__(self, llm: ChatGroq, settings: Settings):
        self.llm = llm
        self.settings = settings

    def _build_messages(
        self,
        query: str,
        context_docs: list[str],
        chat_history: list[dict],
    ) -> list:
        context = "\n\n".join(
            f"[Document {i+1}]: {doc}" for i, doc in enumerate(context_docs)
        )
        history_text = "\n".join(
            f"{msg['role']}: {msg['content']}" for msg in chat_history[-6:]
        )
        user_content = f"Chat History:\n{history_text}\n\nContext:\n{context}\n\nQuestion: {query}\n\nAnswer:"
        return [
            SystemMessage(content=SYSTEM_PROMPT),
            HumanMessage(content=user_content),
        ]

    def generate(
        self,
        query: str,
        context_docs: list[str],
        chat_history: list[dict],
    ) -> str:
        messages = self._build_messages(query, context_docs, chat_history)
        try:
            response = self.llm.invoke(messages)
            text = response.content.strip()
            logger.debug("RAGChain: generated response of %d chars", len(text))
            return text
        except Exception as exc:
            logger.error("RAGChain generation failed: %s", exc)
            return "I'm sorry, I encountered an error while generating a response."

    async def stream(
        self,
        query: str,
        context_docs: list[str],
        chat_history: list[dict],
    ) -> AsyncGenerator[str, None]:
        """Stream tokens from the LLM as they are generated (true streaming)."""
        messages = self._build_messages(query, context_docs, chat_history)
        produced = False
        try:
            async for chunk in self.llm.astream(messages):
                token = chunk.content
                if not token:
                    continue
                produced = True
                yield token
        except Exception as exc:
            logger.error("RAGChain streaming failed: %s", exc)
            if not produced:
                yield "I'm sorry, I encountered an error while generating a response."
