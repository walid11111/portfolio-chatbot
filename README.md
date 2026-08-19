# Portfolio Chatbot — Walid Khan

Production-grade portfolio website with an AI chatbot powered by **Corrective RAG** (hybrid retrieval + cross-encoder reranking + LLM-graded relevance).

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14+, TypeScript, Tailwind CSS, Framer Motion |
| Backend | FastAPI, LangChain, Chroma, BM25, Groq |
| Retrieval | Dense (Chroma) + Sparse (BM25) + RRF fusion |
| Reranking | Cross-Encoder (`ms-marco-MiniLM-L-6-v2`) |
| Corrective RAG | LLM-graded relevance + query rewrite + refusal |

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
cp .env.example .env  # add GROQ_API_KEY
python -m ingestion.ingest  # build vector index
uvicorn app.main:app --reload
```

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for pipeline details.
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for production setup.
