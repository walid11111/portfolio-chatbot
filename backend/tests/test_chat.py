import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app


class FakeChain:
    async def invoke(self, query: str, session_id: str):
        yield "hello "
        yield "world"


@pytest.mark.asyncio
async def test_health_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"


@pytest.mark.asyncio
async def test_empty_message_rejected():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/chat",
            json={"session_id": "test-session", "message": ""},
        )
    assert response.status_code in (400, 422)


@pytest.mark.asyncio
async def test_message_too_long_rejected():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/chat",
            json={"session_id": "test-session", "message": "x" * 3000},
        )
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_chat_endpoint_streams(monkeypatch):
    from app.routers import chat as chat_router

    monkeypatch.setattr(chat_router, "_corrective_chain", FakeChain())

    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/chat",
            json={"session_id": "test-session", "message": "Hello"},
        )
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    content = (await response.aread()).decode()
    assert "[DONE]" in content
