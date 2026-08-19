Portfolio-Chatbot-Rgggg/
├── frontend/               # Next.js 14+ (App Router, TS, Tailwind, Framer Motion)
│   ├── app/                # Pages + API proxy route
│   ├── components/         # UI, Layout, Sections, Chatbot
│   ├── lib/                # constants, api client, utils
│   ├── styles/globals.css
│   └── package.json
├── backend/                # FastAPI + LangChain + Chroma + BM25 + Groq
│   ├── app/                # main.py, config, routers, services, models
│   │   ├── services/
│   │   │   ├── retrieval/  # dense, sparse, hybrid (RRF), reranker
│   │   │   └── crag/       # grader, query_rewriter, corrective_chain
│   ├── ingestion/          # loaders, chunking, manifest, ingest CLI
│   ├── tests/              # 4 test suites
│   ├── data/source_documents/  # <-- drop PDFs/DOCX here
│   └── Dockerfile
├── docs/                   # ARCHITECTURE.md, DEPLOYMENT.md, API.md
├── .github/workflows/ci.yml
└── README.md




# Email: artificial---> cloudy 
# open opencode and get the fisrt session 
# this are the instruction for overall project :
 after running the project search about to projec 



python -m venv myvenv
myvenv/Scripts/activate

pip install -r requirements.txt


Drop your documents into:       Done this also
backend/data/source_documents/
Supported: .pdf, .docx, .txt (CV, certificates, project write-ups, etc.)
Install dependencies & build the index:


cd backend 
python -m ingestion.ingest   -- done this 


Start the backend:
cd backend
uvicorn app.main:app --reload --port 8000

Verify: open http://localhost:8000/health → should show {"status":"ok"}


3. Set up the Frontend
cd frontend
npm run dev
Open http://localhost:3000 — portfolio is live with the chatbot widget at bottom-right.
Adding new documents later


1. Drop PDF/DOCX into backend/data/source_documents/
2. Run python -m ingestion.ingest (only new/changed files are processed)
3. That's it — the chatbot now knows about the new documents
If you push to production (Railway), the backend auto-reindexes on deploy so you don't need to run ingestion manually — just push the new files.



today work: chatbot answer is not proper heading 