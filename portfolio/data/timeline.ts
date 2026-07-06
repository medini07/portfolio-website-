export type TimelineEntry = {
  hash: string;
  date: string;
  type: "education" | "internship" | "project";
  title: string;
  description: string;
};

// Ordered newest-first, styled like a commit log — each entry is a real
// milestone, so the chronology itself carries information.
export const timeline: TimelineEntry[] = [
  {
    hash: "f4c8a2",
    date: "2026",
    type: "internship",
    title: "Major Project — Nokia Networks, CMM Team",
    description:
      "Interning on the Cloud Mobility Management team under Dr. Noopur Tyagi. Built AI-assisted tooling for regression script cleanup and duplicate customer-issue detection across 4G/5G test environments.",
  },
  {
    hash: "b19d7e",
    date: "2025",
    type: "project",
    title: "Food Freshness Classifier",
    description:
      "Trained a CNN to classify produce freshness from images, exploring transfer learning and data augmentation to generalize across a small, imbalanced dataset.",
  },
  {
    hash: "9c2f0a",
    date: "2025",
    type: "project",
    title: "CleanSlate",
    description:
      "Designed a similarity engine to detect duplicate and dead regression test scripts, cutting manual review time for large TCL / Robot Framework suites.",
  },
  {
    hash: "6ad431",
    date: "2022 — Present",
    type: "education",
    title: "B.Tech, Artificial Intelligence & Machine Learning",
    description:
      "Manipal University Jaipur, Department of AI & ML. Coursework spanning algorithms, machine learning, and systems, alongside consistent competitive programming practice.",
  },
];
