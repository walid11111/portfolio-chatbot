export const portfolioData = {
  profile: {
    name: "Walid Khan",
    logo: "WK.",
    title: "AI Engineer | LLM, RAG & Backend Developer",
    rotatingTitles: [
      "AI Engineer",
      "LLM & RAG Engineer",
      "Agentic AI Developer",
      "Python Backend Developer",
    ],
    tagline:
      "I build production-grade LLM systems — advanced RAG pipelines, multi-agent workflows, and intelligent backends.",
    location: "Swat, Khyber Pakhtunkhwa, Pakistan",
    email: "swatwalid4142@gmail.com",
    phone: "+92 314 9442379",
    github: "https://github.com/walid11111",
    linkedin: "https://www.linkedin.com/in/walid-khan-aa691726a/",
    resumeUrl: "/Walid-Khan-CV.pdf",
    openToRoles: [
      "AI Engineer",
      "LLM Engineer",
      "Machine Learning Engineer",
      "Python Backend Developer",
    ],
  },
  about: {
    paragraphs: [
      "Hi, I'm Walid — an AI Engineer with 1+ year of experience architecting advanced RAG applications and agentic AI workflows. I specialize in turning LLMs into reliable, production-grade systems: hybrid retrieval, cross-encoder reranking, corrective-RAG loops, and multi-agent orchestration.",
      "Currently at IREG-IT, I develop AI-powered applications spanning conversational AI, document processing, and intelligent workflow automation — backed by solid Python/Django/FastAPI engineering. My toolkit spans LangChain, LangGraph, Qdrant, FAISS, PyTorch, and TensorFlow.",
      "I hold a BS in Computer Science (AI specialization) from UET Mardan with a 3.71/4.00 CGPA, and I'm seeking AI Engineer, LLM Engineer, or Python Backend roles where I can drive end-to-end intelligent solutions.",
    ],
    highlights: [
      { value: "1+", label: "Years building LLM systems" },
      { value: "10+", label: "AI/ML projects shipped" },
      { value: "5", label: "Agent workflows designed" },
      { value: "3.71", label: "CGPA / 4.00" },
    ],
  },
  experience: [
    {
      role: "AI & Backend Engineer",
      company: "IREG-IT",
      period: "Jun 2026 — Present",
      location: "Pakistan",
      current: true,
      bullets: [
        "Contribute to AI-powered applications involving LLMs, Retrieval-Augmented Generation, conversational AI, document processing, and intelligent workflow automation.",
        "Develop backend functionality using Python and Django — REST API development, application logic, API integration, and AI-service integration.",
        "Work with database models and data workflows, including CRUD operations and communication between frontend, backend, and AI components.",
        "Integrate chatbot workflows, vector search, semantic retrieval, prompt-based workflows, and external AI model APIs into web applications.",
        "Collaborate on feature development, debugging, API testing, code improvement, and technical documentation.",
      ],
      tech: ["Python", "Django", "LLMs", "RAG", "REST APIs", "Vector Search"],
    },
    {
      role: "Advanced AI Bootcamp: From ML to LLMs",
      company: "GIK Institute & Asher Aziz Foundation",
      period: "Jul 2025 — Aug 2025",
      location: "Pakistan",
      current: false,
      bullets: [
        "Completed hands-on training in Machine Learning, Deep Learning, NLP, Transformers, Generative AI, LLM applications, MLOps, and AI deployment concepts.",
        "Built practical AI projects using TensorFlow, PyTorch, LangChain, MLflow, Docker, and Git-based development workflows.",
      ],
      tech: ["TensorFlow", "PyTorch", "LangChain", "MLflow", "Docker"],
    },
    {
      role: "Machine Learning Intern",
      company: "CodeAlpha",
      period: "Oct 2024 — Jan 2025",
      location: "Pakistan",
      current: false,
      bullets: [
        "Developed machine learning models using TensorFlow and scikit-learn for predictive analytics on real-world datasets.",
        "Performed data preprocessing, exploratory data analysis, feature engineering, model training, evaluation, and hyperparameter tuning.",
        "Built end-to-end ML workflows and documented modeling approaches, results, and implementation processes.",
      ],
      tech: ["TensorFlow", "scikit-learn", "Pandas", "NumPy"],
    },
  ],
  featuredProjects: [
    {
      title: "Pakistan Legal Chatbot",
      subtitle: "AI Legal Research Assistant",
      description:
        "Citation-grounded chatbot for Pakistani legal documents. Custom legal-document chunking, hybrid retrieval, conversational memory, voice input/output, and a five-agent LangGraph workflow for routing, retrieval, generation, verification, and response formatting.",
      tags: ["Python", "FastAPI", "Next.js", "LangGraph", "Qdrant", "RAG"],
      link: "https://github.com/walid11111/Pakistan_Legal_Chatbot",
      icon: "scale",
    },
    {
      title: "Multi-Agent Coding Assistant",
      subtitle: "Natural language → working software",
      description:
        "Converts natural-language requirements into software project plans, architecture, and generated code. Task planning, agent workflows (Planner, Architect, Coder), file generation, real-time progress streaming, file-tree visualization, live previews, and downloadable project output.",
      tags: ["Python", "LangGraph", "Groq API", "Streamlit"],
      link: "https://github.com/walid11111/Multi-Agent-Coding-Assistant-",
      icon: "workflow",
    },
    {
      title: "AI-Powered Portfolio Chatbot",
      subtitle: "Corrective RAG in production",
      description:
        "This website's assistant: Corrective RAG pipeline with hybrid retrieval (Chroma dense + BM25 sparse, RRF fusion), cross-encoder reranking, LLM-graded relevance, query rewriting, and real-time token streaming over SSE.",
      tags: ["Python", "FastAPI", "LangChain", "ChromaDB", "Groq", "SSE"],
      link: "https://github.com/walid11111/portfolio-chatbot",
      icon: "bot",
    },
    {
      title: "Enterprise RAG with RBAC & Guardrails",
      subtitle: "Secure document intelligence",
      description:
        "Enterprise RAG chatbot that securely answers questions from private company documents using role-based access control, PII-protection guardrails, out-of-scope query filtering, monitoring and evaluation, ready for cloud deployment.",
      tags: ["Python", "LangChain", "RBAC", "Guardrails", "Monitoring"],
      link: "https://github.com/walid11111/RAG-with-RBAC-Guardrails-and-Monitoring",
      icon: "shield",
    },
  ],
  otherProjects: [
    {
      title: "Document AI Assistant",
      description:
        "RAG-based question answering over PDF, DOCX, TXT, PPTX, CSV and XLSX files with semantic retrieval and an interactive interface.",
      tags: ["LangChain", "FAISS", "HuggingFace", "Gradio"],
      link: "https://github.com/walid11111/Document-AI-Assistant-RAG",
    },
    {
      title: "Tool-Calling AI Agent",
      description:
        "An AI agent that selects and calls defined tools to execute user-requested tasks — tool definitions, workflow automation, task execution.",
      tags: ["Python", "LangChain", "LLM APIs"],
      link: "https://github.com/walid11111/ToolCallingAIAgentGIK",
    },
    {
      title: "Twitter Sentiment Analysis",
      description:
        "Fine-tuned DistilBERT for multi-class sentiment classification achieving 87% accuracy, with error analysis and an interactive demo.",
      tags: ["DistilBERT", "Transformers", "Gradio"],
      link: "https://github.com/walid11111/twitter-sentiment-distilbert",
    },
    {
      title: "Construction Site Safety Detection",
      description:
        "Computer vision system detecting safety helmets and vests in construction-site images and video using YOLOv11.",
      tags: ["YOLOv11", "OpenCV", "Computer Vision"],
      link: "https://github.com/walid11111/Construction-Site-Safety-Detection",
    },
    {
      title: "Object Detection & Segmentation",
      description:
        "YOLOv11n-seg instance segmentation on a custom dataset — dataset preparation, 40-epoch training, validation, and optimization.",
      tags: ["YOLOv11n-seg", "Instance Segmentation"],
      link: "https://github.com/walid11111/Custom-Dataset-for-Object-Detection-Instance-Segmentation.",
    },
    {
      title: "Fashion-MNIST Classifier",
      description:
        "Transfer learning with VGG16 to classify Fashion MNIST images — preprocessing, training, evaluation, performance visualization.",
      tags: ["VGG16", "Transfer Learning", "Keras"],
      link: "https://github.com/walid11111/fashion-mnist-vgg16-classifier",
    },
    {
      title: "CardioNet — Heart Disease Detection",
      description:
        "End-to-end ML system predicting heart disease from healthcare data, comparing multiple classifiers.",
      tags: ["Healthcare", "scikit-learn"],
      link: "https://github.com/walid11111/CardioNet-Intelligent-system-for-heart-disease-detection",
    },
    {
      title: "AgriClimate Risk Prediction",
      description:
        "ANN model predicting crop yield under climate-related risks with advanced preprocessing and feature engineering.",
      tags: ["ANN", "Agriculture", "Feature Engineering"],
      link: "https://github.com/walid11111/AgriClimateRisk-2025-ANN",
    },
    {
      title: "PDF Malware Detection (LSTM)",
      description:
        "Deep learning model using LSTM to detect malicious content in PDF files through sequential analysis.",
      tags: ["LSTM", "Cybersecurity"],
      link: "https://github.com/walid11111/PDF-Malware-Detection-Using-LSTM",
    },
    {
      title: "Multi-Factor Authentication System",
      description:
        "Secure login system with two-factor authentication via email/SMS OTP, bcrypt hashing, and a desktop GUI.",
      tags: ["Security", "OTP", "bcrypt"],
      link: "https://github.com/walid11111/Multi-Factor-Auth-System",
    },
  ],
  skillGroups: [
    {
      category: "Languages",
      skills: ["Python", "SQL", "Next.js / TypeScript"],
    },
    {
      category: "AI / ML",
      skills: [
        "LLMs",
        "RAG",
        "Prompt Engineering",
        "AI Agents",
        "LangGraph",
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "Computer Vision",
        "Generative AI",
      ],
    },
    {
      category: "Frameworks",
      skills: [
        "LangChain",
        "Hugging Face",
        "TensorFlow",
        "PyTorch",
        "scikit-learn",
        "FastAPI",
        "Django",
        "Streamlit",
        "Gradio",
      ],
    },
    {
      category: "Backend",
      skills: [
        "REST APIs",
        "API Integration",
        "Database Models",
        "CRUD Operations",
        "Authentication",
      ],
    },
    {
      category: "Data & Vector Search",
      skills: [
        "FAISS",
        "Qdrant",
        "ChromaDB",
        "Embeddings",
        "Semantic Search",
        "Pandas",
        "NumPy",
        "Data Preprocessing",
        "Feature Engineering",
      ],
    },
    {
      category: "Tools",
      skills: ["Git", "GitHub", "Docker", "MLflow", "Postman", "Jupyter"],
    },
  ],
  education: {
    degree: "BS Computer Science — Artificial Intelligence",
    institution: "University of Engineering and Technology Mardan",
    location: "Mardan, Pakistan",
    cgpa: "3.71 / 4.00",
  },
  awards: [
    {
      title: "Dean's List Certificate of Appreciation",
      detail: "University of Engineering and Technology Mardan — 2024 & 2025",
    },
    {
      title: "Second Place, Advanced AI Bootcamp Project Competition",
      detail: "Organized by SKYLabs AI, Asher Aziz Foundation & GIK Institute",
    },
  ],
  languagesSpoken: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Urdu", level: "Native" },
    { name: "Pashto", level: "Native" },
  ],
};
