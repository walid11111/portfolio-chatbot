# Deployment

## Frontend → Vercel

1. Push the `frontend/` directory to a Vercel-linked git repo
2. Set environment variable in Vercel dashboard:
   - `API_URL` — your Railway backend URL (e.g. `https://your-backend.up.railway.app`)
3. Deploy (Vercel auto-detects Next.js)

## Backend → Railway

1. Push the `backend/` directory to a Railway-linked git repo
2. **Persistent Volume**: Add a volume mounted at `/app/data` for `chroma/` and `bm25/`
3. Set environment variables:
   - `GROQ_API_KEY` — your Groq API key
   - `CORS_ORIGINS` — your Vercel frontend URL + localhost
   - `CHROMA_PERSIST_DIR=./data/chroma`
   - `BM25_INDEX_DIR=./data/bm25`
4. Deploy (Railway auto-detects Dockerfile)

## Adding Documents

1. Drop PDF/DOCX/TXT files into `backend/data/source_documents/`
2. Run locally: `python -m ingestion.ingest`
3. Commit `data/manifest.json` and push

Or just push new files — the startup hook auto-reindexes on deploy.
