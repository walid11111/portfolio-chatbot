# API

## POST /api/chat

Streaming chat endpoint using SSE.

### Request
```json
{
  "session_id": "uuid-string",
  "message": "What are Walid's skills?"
}
```

### Response
`text/event-stream`
```
data: "Walid"
data: " "
data: "Khan"
data: " "
...
data: [DONE]
```

## GET /health

### Response
```json
{
  "status": "ok",
  "model": "llama-3.3-70b-versatile"
}
```
