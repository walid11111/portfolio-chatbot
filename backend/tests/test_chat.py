import json

import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app


@pytest.fixture
def client():
    transport = ASGITransport(app=app)
    return AsyncClient(transport=transport, base_url="http://test")


@pytest.mark.asyncio
async def test_health_endpoint(client):
    response = await client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"


@pytest.mark.asyncio
async def test_empty_message(client):
    response = await client.post(
        "/api/chat",
        json={"session_id": "test-session", "message": ""},
    )
    assert response.status_code == 400


@pytest.mark.asyncio
async def test_chat_endpoint(client):
    response = await client.post(
        "/api/chat",
        json={"session_id": "test-session", "message": "Hello"},
    )
    assert response.status_code == 200
    assert response.headers["content-type"] == "text/event-stream"
    content = await response.aread()
    assert content
