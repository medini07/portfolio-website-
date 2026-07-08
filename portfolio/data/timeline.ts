export type TimelineEntry = {
  hash: string;
  date: string;
  title: string;
  description: string;
};

export const experienceTimeline: TimelineEntry[] = [
  {
    hash: "f4c8a2",
    date: "2026",
    title: "Student Intern — Nokia CMM Functional Test, Packet Core CNS",
    description:
      "Worked within the Nokia CMM Functional Test organisation validating cloud-native packet-core subscriber mobility across 4G LTE and 5G NR. Owned TCL/Robot regression suites, containerised lab deployments, NETCONF/YANG signalling debugging, and reproducing Critical Customer Issues.",
  },
  {
    hash: "d3e41b",
    date: "May 2025 — July 2025",
    title: "Practical Trainee — Intel Digital Readiness Practical Training",
    description:
      "Developed an end-to-end NLP/ML project under Intel’s academic SDLC program, building a sentiment classifier and chatbot with 88–90% accuracy on 5,000+ samples, and designed a Streamlit web app with a feedback analyzer and query-based chatbot.",
  },
];

export const projectTimeline: TimelineEntry[] = [
  {
    hash: "b19d7e",
    date: "Jan 2025 — Apr 2025",
    title: "Food Freshness Classifier",
    description:
      "Trained a deep learning model using EfficientNet-B2 and PyTorch on 45,000+ images to classify fresh vs. stale produce with almost 95% accuracy.",
  },
  {
    hash: "9c2f0a",
    date: "Sep 2024 — Apr 2025",
    title: "CLEANSLATE — Nicotine Tracker Website",
    description:
      "Engineered an AI-enabled FastAPI app with Gemini 1.5 Flash and SQLAlchemy, and published a patent titled 'CLEANSLATE: HOLISTIC DIGITAL STRATEGY FOR TRACKING NICOTINE USE IN QUITTING'.",
  },
  {
    hash: "e48a6c",
    date: "May 2025 — July 2025",
    title: "Sentiment Classification on Amazon Polarity Dataset",
    description:
      "Evaluated seven NLP models for binary sentiment classification, achieving 93.1% accuracy/F1 with RoBERTa and recommending DistilBERT for low-latency use cases.",
  },
];
