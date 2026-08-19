import logging
import time
from threading import Lock

logger = logging.getLogger(__name__)

MAX_HISTORY_TURNS = 10


class SessionMemory:
    def __init__(self, ttl_minutes: int = 30):
        self.ttl_seconds = ttl_minutes * 60
        self._sessions: dict[str, dict] = {}
        self._lock = Lock()

    def get_session(self, session_id: str) -> list[dict]:
        self._cleanup_expired()
        with self._lock:
            session = self._sessions.get(session_id)
            if session is None:
                now = time.time()
                self._sessions[session_id] = {
                    "messages": [],
                    "expires_at": now + self.ttl_seconds,
                }
                session = self._sessions[session_id]
            else:
                session["expires_at"] = time.time() + self.ttl_seconds
            return session["messages"][-MAX_HISTORY_TURNS * 2 :]

    def add_message(self, session_id: str, role: str, content: str) -> None:
        with self._lock:
            session = self._sessions.get(session_id)
            if session is None:
                now = time.time()
                self._sessions[session_id] = {
                    "messages": [],
                    "expires_at": now + self.ttl_seconds,
                }
                session = self._sessions[session_id]
            session["messages"].append({"role": role, "content": content})
            session["expires_at"] = time.time() + self.ttl_seconds

    def clear_session(self, session_id: str) -> None:
        with self._lock:
            self._sessions.pop(session_id, None)

    def _cleanup_expired(self) -> None:
        now = time.time()
        with self._lock:
            expired = [
                sid
                for sid, session in self._sessions.items()
                if session["expires_at"] < now
            ]
            for sid in expired:
                del self._sessions[sid]
            if expired:
                logger.debug("Cleaned up %d expired sessions", len(expired))
