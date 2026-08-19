# Architecture

## Overview

Two-service architecture: a public-facing **Next.js frontend** (Vercel) and a **FastAPI backend** (Railway) with an advanced RAG pipeline.

```
┌─────────────────────────────────────────────────────────────────┐
│  Browser                                                        │
│  ┌──────────────────────┐    ┌───────────────────────────────┐  │
│  │  Next.js Frontend     │    │  ChatWidget                  │  │
│  │  ┌──────────────────┐ │    │  ┌─────────────────────────┐│  │
│  │  │ Portfolio Pages   │ │    │  │ useChatStream hook     ││  │
│  │  │ (Hero, About,    │ │    │  │ → /api/chat proxy      ││  │
│  │  │  Projects, etc.)  │ │    │  │ → SSE stream           ││  │
│  │  └──────────────────┘ │    │  └─────────────────────────┘│  │
│  └──────────┬────────────┘    └──────────────┬────────────────┘  │
└─────────────┼────────────────────────────────┼───────────────────┘
              │                                │
              ▼                                ▼
    ┌─────────────────────┐        ┌──────────────────────┐
    │  Vercel Edge        │        │  Next.js API Route    │
    │  (Static Assets)    │        │  /api/chat/route.ts   │
    └─────────────────────┘        │  (Proxies to backend) │
                                   └───────────┬──────────┘
                                               │ POST /api/chat
                                               │ {session_id, message}
                                               ▼
                              ┌──────────────────────────────────────┐
                              │  FastAPI Backend (Railway)           │
                              │                                      │
                              │  ┌──────────────────────────────────┐│
                              │  │  /api/chat → CorrectiveRAGChain  ││
                              │  │  /health    → Health check       ││
                              │  └──────────────────────────────────┘│
                              │                                      │
                              │  ┌──────────┐ ┌──────────┐ ┌──────┐ │
                              │  │ Chroma   │ │ BM25    │ │Groq  │ │
                              │  │ (Dense)  │ │(Sparse) │ │ LLM  │ │
                              │  └──────────┘ └──────────┘ └──────┘ │
                              │  ┌──────────┐ ┌──────────────────┐  │
                              │  │ Cross-   │ │ Session Memory   │  │
                              │  │ Encoder  │ │ (In-process TTL) │  │
                              │  │ Reranker │ └──────────────────┘  │
                              │  └──────────┘                       │
                              └──────────────────────────────────────┘
```

## Frontend (Next.js 14+)

- **App Router** with TypeScript strict mode
- **Tailwind CSS** for styling, dark mode via `next-themes`
- **Framer Motion** for animations
- **shadcn/ui**-style components (custom, no Radix dependency)
- **ChatWidget** fixed bottom-right on every page
- **API proxy** at `/api/chat` — hides backend URL from client

## Backend (FastAPI)

### RAG Pipeline (Corrective RAG)

For each incoming message, the `CorrectiveRAGChain` orchestrates:

1. **Hybrid Retrieval** — Chroma dense search + BM25 sparse search in parallel, merged via Reciprocal Rank Fusion (RRF)
2. **Cross-Encoder Reranking** — reranks fused candidates with `ms-marco-MiniLM-L-6-v2`
3. **CRAG Relevance Grading** — LLM-graded relevance check on reranked chunks
4. **Branching**:
   - **High confidence** → generate grounded response
   - **Ambiguous** → rewrite query → retry retrieve+rerank → re-grade
   - **Low relevance** → return "I don't have that information"
5. **Generation** — grounded prompt + chat history → Groq → SSE stream

### Ingestion

Documents are added locally by dropping files into `data/source_documents/` and running:
```bash
python -m ingestion.ingest
```

A startup safety net in `main.py` auto-reindexes if the manifest detects changes.

### Session Memory

In-process TTL cache keyed by `session_id` (generated client-side). Expires after 30 minutes of inactivity.
