import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import Settings
from app.core.logging import setup_logging
from app.deps import get_settings
from app.routers import chat as chat_router
from ingestion.check_and_reindex import check_and_reindex

logger = logging.getLogger(__name__)

settings = get_settings()

cors_origins = [
    origin.strip()
    for origin in settings.cors_origins.split(",")
    if origin.strip()
]


@asynccontextmanager
async def lifespan(app: FastAPI):
    setup_logging()
    logger.info("Starting Portfolio Chatbot API")

    try:
        reindexed = check_and_reindex(settings)
        if reindexed:
            logger.info("Re-indexing completed at startup")
        else:
            logger.info("No re-indexing needed at startup")
    except Exception as exc:
        logger.warning("Startup re-index check failed: %s", exc)

    # Warm up retrieval/reranker services at startup to avoid first-request latency.
    try:
        chat_router._init_services(settings)
    except Exception as exc:
        logger.warning("Service warm-up deferred to first request: %s", exc)

    logger.info("Portfolio Chatbot API startup complete")
    yield
    logger.info("Shutting down Portfolio Chatbot API")


app = FastAPI(
    title="Portfolio Chatbot API",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router.router)
