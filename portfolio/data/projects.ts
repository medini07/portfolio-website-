export type ProjectDetail = {
  problem: string;
  solution: string;
  architecture: string;
  techStack: string[];
  challenges: string;
  results: string;
  futureImprovements: string;
};

export type Project = {
  id: string;
  commitHash: string; // short hash used as a visual identifier, echoes the timeline's git-log motif
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  videoSrc: string; // replace with real demo.mp4 later
  imageSrc: string; // replace with real screenshot later
  detail: ProjectDetail;
};

export const projects: Project[] = [
  {
    id: "cleanslate",
    commitHash: "c2f8d4",
    title: "CLEANSLATE — Nicotine Tracker Website",
    tagline: "AI-enabled nicotine intake monitoring with LLM guidance-Patented by the Govt. of India",
    description:
      "An AI-powered FastAPI web app that tracks nicotine consumption, stores intake history with SQLAlchemy, and provides interactive chatbot support through Gemini 1.5 Flash.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "Gemini 1.5 Flash", "Streamlit"],
    githubUrl: "https://github.com/medini07/cleanslate-nicotine-tracker",
    liveUrl: undefined,
    videoSrc: "/videos/cleanslate-demo.mp4",
    imageSrc: "/images/cleanslate-cover.png",
    detail: {
      problem:
        "There was no private, intelligent way for users to monitor nicotine intake and get personalized support, so most tracking relied on manual notes and disconnected guidance.",
      solution:
        "Built a FastAPI app with SQLAlchemy-backed intake logging and integrated Gemini 1.5 Flash for a responsive chatbot experience that helps users interpret nicotine patterns and receive tailored feedback.",
      architecture:
        "The backend uses FastAPI with SQLAlchemy for persistent nicotine intake records. User queries are routed through Gemini 1.5 Flash to generate contextual chatbot responses, while analytics and session history are served through the app interface.",
      techStack: ["Python", "FastAPI", "SQLAlchemy", "Gemini 1.5 Flash", "Streamlit"],
      challenges:
        "Balancing chatbot responsiveness with domain-specific intake guidance was challenging, especially ensuring AI responses stayed relevant to log data and did not drift off-topic.",
      results:
        "Delivered an AI-enabled nicotine tracker with 95% chatbot response accuracy and a patent filed by the Government of India for the application concept.",
      futureImprovements:
        "Add personalized habit-change recommendations, mobile-friendly deployment, and trend-based nicotine risk alerts to support long-term user behavior.",
    },
  },
  {
    id: "food-freshness-classifier",
    commitHash: "e71b4d",
    title: "Food Freshness Classifier",
    tagline: "Deep learning for produce freshness prediction",
    description:
      "A computer vision model that classifies produce freshness from images, trained on 45,000+ examples and optimized for real-world food-waste reduction workflows.",
    technologies: ["Python", "PyTorch", "EfficientNet-B2", "OpenCV", "NumPy"],
    githubUrl: "https://github.com/medini07/food-freshness-classifier",
    liveUrl: undefined,
    videoSrc: "/videos/freshness-demo.mp4",
    imageSrc: "/images/freshness-cover.png",
    detail: {
      problem:
        "People often struggle to judge how fresh produce is before visible spoilage appears, contributing to unnecessary food waste and poor purchasing decisions.",
      solution:
        "Developed a CNN using EfficientNet-B2 and advanced OpenCV preprocessing to classify produce as fresh or stale based on a single image input.",
      architecture:
        "The pipeline normalizes and augments input images with OpenCV, then feeds them into an EfficientNet-B2 backbone in PyTorch. The classification head outputs freshness predictions and supports rapid inference for real-world testing.",
      techStack: ["Python", "PyTorch", "EfficientNet-B2", "OpenCV", "NumPy"],
      challenges:
        "Natural variation in lighting and backgrounds caused the model to overfit to photo conditions. I countered this with aggressive augmentation and careful validation splits to improve generalization.",
      results:
        "Achieved nearly 95% accuracy on the freshness classification task and demonstrated reliable performance on real-world produce photos.",
      futureImprovements:
        "Expand the dataset to more produce categories, add an ‘uncertain’ output for ambiguous cases, and wrap the model in a mobile-friendly interface for consumer use.",
    },
  },
  {
    id: "amazon-sentiment-classification",
    commitHash: "b5e2c8",
    title: "Sentiment Classification on Amazon Polarity Dataset",
    tagline: "Benchmarking NLP models for accuracy and latency",
    description:
      "Evaluated seven NLP models on Amazon review data to recommend the best balance of accuracy, latency, and resource use for production sentiment classification.",
    technologies: ["Python", "Hugging Face Transformers", "RoBERTa", "DistilBERT", "Scikit-learn"],
    githubUrl: "https://github.com/medini07/amazon-sentiment-classification",
    liveUrl: undefined,
    videoSrc: "/videos/sentiment-demo.mp4",
    imageSrc: "/images/sentiment-cover.png",
    detail: {
      problem:
        "Companies need reliable sentiment analysis for customer reviews while balancing model accuracy, latency, and inference cost.",
      solution:
        "Built and compared seven NLP models on the Amazon Polarity dataset, measuring accuracy, precision, recall, F1-score, latency, and memory usage to select optimal deployment candidates.",
      architecture:
        "Text data is preprocessed into tokenized inputs, then passed through Hugging Face Transformers models. Evaluation metrics are computed per model and summarized to guide selection between high-accuracy and low-latency options.",
      techStack: ["Python", "Hugging Face Transformers", "RoBERTa", "DistilBERT", "Scikit-learn"],
      challenges:
        "The key challenge was choosing a model that performed well without incurring unreasonable latency, especially for real-time sentiment applications.",
      results:
        "Achieved 93.1% accuracy/F1 with RoBERTa and recommended DistilBERT for latency-sensitive use cases while preserving strong classification quality.",
      futureImprovements:
        "Deploy as a production API, add multi-lingual support, and extend the pipeline to aspect-based sentiment analysis for richer review insights.",
    },
  },
];
