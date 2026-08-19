export const portfolioData = {
  profile: {
    name: "Walid Khan",
    title: "AI Engineer",
    titles: [
      "AI Engineer",
      "Machine Learning Specialist",
      "NLP Developer",
      "Computer Vision Expert",
    ],
    bio: "Passionate AI Engineer crafting innovative solutions in Machine Learning, Deep Learning, NLP, and Computer Vision.",
    image: "/assets/profile.jpg",
    cvUrl: "/assets/cv.pdf",
  },
  about: {
    whoIAm: {
      description: [
        "I am a passionate AI Engineer with a strong foundation in machine learning, deep learning, and artificial intelligence. My journey in AI began with curiosity about how machines can learn and make decisions, and it has evolved into a professional pursuit of creating intelligent systems that solve real-world problems.",
        "With expertise in Python, TensorFlow, PyTorch, and various AI frameworks, I enjoy pushing the boundaries of what's possible with AI. I believe in continuous learning and staying updated with the latest advancements in the field.",
      ],
    },
    expertise: [
      { name: "AI Development", description: "Building intelligent systems" },
      { name: "Machine Learning", description: "Creating predictive models" },
      { name: "Deep Learning", description: "Neural networks expertise" },
      { name: "Problem Solving", description: "Creative solutions" },
    ],
  },
  education: [
    {
      degree: "Bachelor of Science in Artificial Intelligence",
      institution: "University of Engineering and Technology Mardan",
      period: "2022–2026",
      details: "CGPA: 3.67/4.0",
    },
  ],
  skills: [
    { name: "Python", level: 90 },
    { name: "TensorFlow", level: 85 },
    { name: "PyTorch", level: 80 },
    { name: "Machine Learning", level: 88 },
    { name: "Deep Learning", level: 85 },
    { name: "Natural Language Processing", level: 90 },
    { name: "Computer Vision", level: 80 },
    { name: "LangChain", level: 90 },
  ],
  experience: [
    {
      role: "Machine Learning Intern",
      company: "CodeAlpha Pakistan",
      period: "Oct 2024 - Jan 2025",
      description:
        "Developed and optimized ML models, performing preprocessing and predictive analytics on real datasets. Worked on automation pipelines, improving model accuracy and deployment readiness.",
    },
    {
      role: "Advanced AI Bootcamp Trainee",
      organization: "GIK Institute & Asher Aziz Foundation",
      period: "Jul 2025 - Aug 2025",
      description:
        "Completed hands-on training in Machine Learning, Deep Learning, Computer Vision, NLP, Transformers, MLOps, and Generative AI. Built and deployed real-world AI projects using TensorFlow, PyTorch, MLflow, Docker, and CI/CD pipelines.",
    },
  ],
  projects: [
    {
      title: "Tool Calling AI Agent",
      description:
        "An AI agent built with Python and LangChain for tool calling and task automation.",
      category: "ai-ml",
      tags: ["Python", "LangChain", "AI"],
      link: "https://github.com/walid11111/ToolCallingAIAgentGIK",
      image: "/assets/tool-calling-agent.jpg",
    },
    {
      title: "Document-AI-Assistant-RAG",
      description:
        "A RAG-based chatbot using LangChain, HuggingFace, FAISS, and Gradio for document Q&A.",
      category: "nlp",
      tags: ["RAG", "LangChain", "HuggingFace"],
      link: "https://github.com/walid11111/Document-AI-Assistant-RAG",
      image: "/assets/document-ai-assistant-rag.jpg",
    },
    {
      title: "Fashion-MNIST-VGG16-Classifier",
      description:
        "A deep learning project applying transfer learning to classify Fashion MNIST images with data preprocessing and VGG16.",
      category: "computer-vision",
      tags: ["Deep Learning", "Transfer Learning", "VGG16"],
      link: "https://github.com/walid11111/fashion-mnist-vgg16-classifier",
      image: "/assets/fashion-mnist-vgg16-classifier.png",
    },
    {
      title: "Construction-Site-Safety-Detection",
      description:
        "Real-time detection of safety compliance using YOLOv11n for helmets, vests, and protective gear.",
      category: "computer-vision",
      tags: ["YOLO", "Real-time", "Safety"],
      link: "https://github.com/walid11111/Construction-Site-Safety-Detection",
      image: "/assets/construction-site-safety-detection.jpg",
    },
    {
      title: "Multi-Factor-Auth-System",
      description:
        "Secure 2FA login system with email/SMS OTP using Python and Tkinter.",
      category: "web-apps",
      tags: ["Security", "Authentication", "Python"],
      link: "https://github.com/walid11111/Multi-Factor-Auth-System",
      image: "/assets/multi-factor-auth-system.jpg",
    },
    {
      title: "CardioNet-Intelligent-system-for-heart-disease-detection",
      description:
        "End-to-end ML system for heart disease prediction with data preprocessing and algorithm comparison.",
      category: "ai-ml",
      tags: ["Healthcare", "Machine Learning", "Data Analysis"],
      link: "https://github.com/walid11111/CardioNet-Intelligent-system-for-heart-disease-detection",
      image: "/assets/cardionet-heart-disease-detection.jpg",
    },
    {
      title: "Object Detection & Segmentation (YOLOv11n-seg)",
      description:
        "A computer vision project utilizing YOLOv11n for object detection and instance segmentation on a custom dataset.",
      category: "computer-vision",
      tags: ["YOLO", "Object Detection", "Instance Segmentation"],
      link: "https://github.com/walid11111/Custom-Dataset-for-Object-Detection-Instance-Segmentation.",
      image: "/assets/yolo11n-segmentation.jpg",
    },
    {
      title: "PDF Malware Detection (LSTM)",
      description:
        "A deep learning model using LSTM to detect malicious content in PDF files through sequential data analysis.",
      category: "ai-ml",
      tags: ["LSTM", "Cybersecurity", "Deep Learning"],
      link: "https://github.com/walid11111/PDF-Malware-Detection-Using-LSTM",
      image: "/assets/pdf-malware-detection-lstm.jpg",
    },
    {
      title: "AgriClimate Risk Prediction (ANN)",
      description:
        "An artificial neural network model to predict agricultural risks due to climate factors, incorporating weather and crop data.",
      category: "ai-ml",
      tags: ["ANN", "Agriculture", "Climate"],
      link: "https://github.com/walid11111/AgriClimateRisk-2025-ANN",
      image: "/assets/agriclimate-risk-prediction.jpg",
    },
    {
      title: "Diabetes & Stress Prediction Models",
      description:
        "Machine learning models to predict diabetes and stress levels using health and behavioral data with comparative analysis.",
      category: "ai-ml",
      tags: ["Healthcare", "Machine Learning", "Prediction"],
      link: "https://github.com/walid11111/Diabities-Prediction",
      image: "/assets/diabetes-stress-prediction.jpg",
    },
  ],
  contact: {
    email: "swatwalid4142@gmail.com",
    phone: "+92 314 9442379",
    location: "Swat, KPK, Pakistan",
    github: "https://github.com/walid11111",
    linkedin: "https://linkedin.com/in/walid11111",
  },
};
