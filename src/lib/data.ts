
import type { Project, Badge, TimelineItem } from "@/types";

export const projects: Project[] = [
  {
    id: "deivabot",
    title: "DeivaBot",
    tag: "NLP · Chatbot",
    color: "#6366f1",
    description:
      "A rule-based intelligent chatbot built with Python and NLTK that uses cosine similarity for semantic response matching.",
    problem:
      "Existing rule-based chatbots rely on rigid keyword matching, failing when users phrase questions differently.",
    solution:
      "DeivaBot uses TF-IDF vectorization and cosine similarity to semantically match user queries against a trained corpus, enabling flexible and context-aware responses without deep learning overhead.",
    features: [
      "Cosine similarity-based response matching",
      "NLTK-powered text preprocessing (tokenization, lemmatization)",
      "Scikit-learn TF-IDF vectorizer pipeline",
      "Interactive terminal and web interface",
      "Custom intents and expandable knowledge base",
    ],
    techStack: [
      "Python",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
      "Cosine Similarity",
    ],
    github:
      "https://github.com/DEIVA-LAKSHMEE-AI/Deivabot-chatbot-nlp",
    future: [
      "Integrate transformer-based embeddings (BERT/Sentence-BERT)",
      "Add multi-turn dialogue context memory",
      "Build a React frontend chat UI",
    ],
    lessons: [
      "Deep understanding of NLP preprocessing pipelines",
      "Practical experience with vectorization and similarity metrics",
      "Importance of corpus quality for chatbot accuracy",
    ],
  },
  {
    id: "parkinsons",
    title: "Parkinson's Disease Detection",
    tag: "ML · Healthcare",
    color: "#a855f7",
    description:
      "A machine learning model achieving 90%+ accuracy in detecting Parkinson's Disease from biomedical voice measurements using Support Vector Machine.",
    problem:
      "Early Parkinson's diagnosis relies on neurological exams that are expensive and inaccessible. Voice biomarkers provide a non-invasive, low-cost alternative.",
    solution:
      "Built an SVM classifier trained on the UCI Parkinson's voice dataset with careful feature selection, normalization, and cross-validation to detect disease presence from vocal characteristics.",
    features: [
      "90%+ prediction accuracy on test set",
      "Feature importance analysis and selection",
      "MDVP voice parameter preprocessing",
      "Cross-validation and hyperparameter tuning",
      "Model evaluation with confusion matrix, ROC-AUC",
    ],
    techStack: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SVM",
      "Matplotlib",
    ],
    github:
      "https://github.com/DEIVA-LAKSHMEE-AI/Parkinson_Disease_Detection_ML_Project",
    future: [
      "Deploy as a web app with real-time voice recording",
      "Explore deep learning with CNN on spectrograms",
      "Extend to multiclass severity prediction",
    ],
    lessons: [
      "Medical dataset handling and class imbalance techniques",
      "Importance of feature scaling for SVM performance",
      "Translating model accuracy into clinical relevance",
    ],
  },
  {
    id: "smart-drain",
    title: "Smart Drain Clearance System",
    tag: "IoT · Automation",
    color: "#06b6d4",
    description:
      "An IoT-powered smart drainage monitoring system using Raspberry Pi and ultrasonic sensors to detect blockages and automate worker assignment.",
    problem:
      "Urban drainage blockages are often discovered only after flooding. Manual inspection is slow, costly, and reactive rather than preventive.",
    solution:
      "Deployed ultrasonic sensors in drain access points connected to Raspberry Pi for real-time level monitoring. Automated alerts trigger worker assignment when thresholds are exceeded.",
    features: [
      "Real-time drain level monitoring",
      "Automated blockage detection and alerting",
      "Worker assignment notification system",
      "Live analytics dashboard",
      "Low-power sensor deployment design",
    ],
    techStack: [
      "Python",
      "Raspberry Pi",
      "Ultrasonic Sensors",
      "GPIO",
      "IoT",
      "Flask",
    ],
    github:
      "https://github.com/DEIVA-LAKSHMEE-AI/Smart-drain-iot",
    future: [
      "Add LoRaWAN for city-wide mesh network",
      "Integrate computer vision for blockage classification",
      "ML-based predictive maintenance alerts",
    ],
    lessons: [
      "Hardware-software integration challenges",
      "Designing for reliability in physical environments",
      "Real-world IoT deployment constraints",
    ],
  },
  {
    id: "helpnearby",
    title: "HelpNearby",
    tag: "Mobile · Social Impact",
    color: "#10b981",
    description:
      "A geolocation-based mobile app prototype connecting users with nearby daily wage workers — helping bridge employment gaps through technology.",
    problem:
      "Daily wage workers lack digital visibility. Potential employers have no easy way to find local helpers for short-term tasks.",
    solution:
      "Built a React Native app with Firebase backend and Geolocation APIs to match workers and employers by proximity, skill category, and availability in real time.",
    features: [
      "Real-time geolocation-based worker discovery",
      "Category-based skill matching (plumbing, carpentry, cleaning, etc.)",
      "Worker registration and profile workflow",
      "Responsive mobile-first UI with smooth navigation",
      "APK prototype demonstrating full user flow",
    ],
    techStack: [
      "React Native",
      "Firebase",
      "Geolocation APIs",
      "Expo",
      "JavaScript",
    ],
    github:
      "https://github.com/DEIVA-LAKSHMEE-AI/HelpNearBy",
    future: [
      "Payment integration with UPI and Razorpay",
      "Rating and review system",
      "In-app chat between employer and worker",
    ],
    lessons: [
      "Understanding real-world employment challenges through user research",
      "React Native cross-platform development patterns",
      "Designing inclusive UI for non-technical users",
    ],
  },
  {
    id: "favs-route",
    title: "Favs Route Finder",
    tag: "Algorithms · In Progress",
    color: "#f59e0b",
    description:
      "A route optimization application that finds the most efficient path to a set of user-defined favorite locations — currently in active development.",
    problem:
      "Users with multiple regular destinations (gym, market, office, etc.) often take suboptimal routes, wasting time and fuel.",
    solution:
      "Implementing graph algorithms and map APIs to compute optimal multi-stop routes, with a user-friendly interface for saving and reusing favorite location sets.",
    features: [
      "Multi-stop route optimization",
      "Favorite location saving and management",
      "Map visualization with route overlay",
      "Algorithm comparison (Dijkstra, A*, TSP approximation)",
      "Export optimized routes",
    ],
    techStack: [
      "Python",
      "Graph Algorithms",
      "Maps API",
      "React",
      "TypeScript",
    ],
    future: [
      "Real-time traffic data integration",
      "Mobile app version with turn-by-turn",
      "ML-based personalized route learning",
    ],
    lessons: [
      "Graph theory applied to real-world routing",
      "Trade-offs between algorithmic optimality and performance",
    ],
  },
];

export const googleBadges: Badge[] = [
  { name: "Generative AI Fundamentals", category: "AI & ML", color: "#6366f1" },
  { name: "Introduction to Large Language Models", category: "AI & ML", color: "#a855f7" },
  { name: "Introduction to Responsible AI", category: "AI & ML", color: "#6366f1" },
  { name: "Introduction to Generative AI", category: "AI & ML", color: "#a855f7" },
  { name: "Encoder-Decoder Architecture", category: "Deep Learning", color: "#06b6d4" },
  { name: "Attention Mechanism", category: "Deep Learning", color: "#06b6d4" },
  { name: "Transformer Models & BERT", category: "NLP", color: "#10b981" },
  { name: "Create Image Captioning Models", category: "Computer Vision", color: "#f59e0b" },
  { name: "Introduction to Image Generation", category: "Computer Vision", color: "#f59e0b" },
  { name: "Diffusion Models", category: "Generative AI", color: "#ec4899" },
  { name: "Vector Search & Embeddings", category: "AI & ML", color: "#6366f1" },
  { name: "MLOps for Generative AI", category: "MLOps", color: "#10b981" },
];

export const timeline: TimelineItem[] = [
  {
    year: "2022",
    title: "Class X — Maharishi Vidhya Mandir",
    subtitle: "Chennai, India",
    description:
      "Grade: 88%. Built a strong foundation in mathematics and sciences.",
    type: "education",
  },
  {
    year: "2024",
    title: "Class XII — Ryan International School",
    subtitle: "Chennai, India",
    description:
      "Grade: 74%. Developed an early interest in programming, leading to the choice of Artificial Intelligence and Data Science.",
    type: "education",
  },
  {
    year: "Dec 2025",
    title: "Full Stack Development Intern",
    subtitle: "Internezy Private Limited, Chennai",
    description:
      "Built responsive web applications using React JS, Node.js, and Supabase. Worked on frontend-backend integration, authentication systems, and database connectivity.",
    type: "work",
  },
  {
    year: "30 Jun – 30 Jul 2026",
    title: "Data Engineering Intern",
    subtitle: "Cognifyz IT Solutions Pvt. Ltd.",
    description:
      "Worked on data engineering assignments and practical tasks, developing exposure to data processing workflows, analytical problem-solving, attention to detail, and technical coordination.",
    type: "work",
  },
  {
    year: "Jul–Sep 2026",
    title: "Data Science & Data Analytics Intern",
    subtitle: "Aenexz Tech Private Limited",
    description:
      "Participated in a three-month Data Science and Data Analytics internship and training program, gaining practical exposure to data science concepts, analytical workflows, and industry-oriented assignments.",
    type: "work",
  },
  {
    year: "2024–2028",
    title: "B.Tech — Artificial Intelligence & Data Science",
    subtitle: "Rajalakshmi Engineering College, Chennai",
    description:
      "CGPA: 8.5/10. Specializing in Machine Learning, AI, LLM, Data Science, NLP, Deep Learning, and Full-Stack AI Systems.",
    type: "education",
  },
  {
    year: "2024 – Present",
    title: "Master Program in Applied AI, Gen AI & Data Science",
    subtitle: "Hope AI Pvt. Limited",
    description:
      "Pursuing structured professional training in Applied Artificial Intelligence, Generative AI, and Data Science.",
    type: "education",
  },
];

export const skillGroups = [
  {
    category: "Programming & Computer Science",
    icon: "Code2",
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: "Brain",
    skills: [
      "Machine Learning",
      "Supervised Learning",
      "Unsupervised Learning",
      "Deep Learning",
      "Predictive Analytics",
      "Feature Engineering",
      "Model Evaluation",
      "XGBoost",
      "LightGBM",
    ],
  },
  {
    category: "Deep Learning & NLP",
    icon: "Network",
    skills: [
      "Artificial Neural Networks",
      "CNN",
      "RNN",
      "LSTM",
      "Transformers",
      "Natural Language Processing",
      "Computer Vision",
      "Hugging Face",
      "OpenCV",
    ],
  },
  {
    category: "Generative AI & LLMs",
    icon: "Sparkles",
    skills: [
      "Generative AI",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "Vector Databases",
      "Embeddings",
      "LLM Evaluation",
      "Model Fine-Tuning",
    ],
  },
  {
    category: "Python & ML Frameworks",
    icon: "Cpu",
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "Keras",
      "SciPy",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    category: "Data Engineering & Analytics",
    icon: "Database",
    skills: [
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "ETL Pipelines",
      "Data Visualization",
      "Apache Spark",
      "PySpark",
      "Apache Airflow",
      "MongoDB",
      "PostgreSQL",
      "Supabase",
      "Firebase",
    ],
  },
  {
    category: "Backend & API Development",
    icon: "Server",
    skills: [
      "FastAPI",
      "Flask",
      "Node.js",
      "REST APIs",
      "Microservices",
      "React JS",
      "React Native",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Cloud & MLOps",
    icon: "Cloud",
    skills: [
      "AWS",
      "Google Cloud Platform",
      "Microsoft Azure",
      "Docker",
      "Kubernetes",
      "MLflow",
      "CI/CD",
      "Model Deployment",
      "Model Monitoring",
      "GitHub Actions",
    ],
  },
  {
    category: "Tools & Development",
    icon: "Wrench",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Postman",
      "Linux",
      "Agile Development",
    ],
  },
  {
    category: "Statistics & Mathematics",
    icon: "ChartNoAxesCombined",
    skills: [
      "Probability",
      "Statistical Analysis",
      "Hypothesis Testing",
      "Linear Algebra",
      "Calculus",
      "Optimization",
      "A/B Testing",
      "Time Series Analysis",
    ],
  },
];
