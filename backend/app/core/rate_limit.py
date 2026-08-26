import logging
import threading
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request

logger = logging.getLogger(__name__)

MAX_REQUESTS = 10
WINDOW_SECONDS = 60

_lock = threading.Lock()
_requests: dict[str, deque[float]] = defaultdict(deque)


def check_rate_limit(request: Request) -> None:
    """Sliding-window rate limit per client IP. Raises 429 when exceeded."""
    client_ip = request.client.host if request.client else "unknown"
    now = time.monotonic()

    with _lock:
        window = _requests[client_ip]
        while window and now - window[0] > WINDOW_SECONDS:
            window.popleft()
        if len(window) >= MAX_REQUESTS:
            logger.warning("Rate limit exceeded for %s", client_ip)
            raise HTTPException(
                status_code=429,
                detail="Too many requests. Please wait a moment before trying again.",
            )
        window.append(now)
