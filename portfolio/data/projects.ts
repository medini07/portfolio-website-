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
    commitHash: "a3f9c1",
    title: "CleanSlate",
    tagline: "Automated regression-script cleanup",
    description:
      "An AI-assisted tool that audits large regression test suites, flags dead or duplicate test cases, and rewrites brittle scripts — cutting review time for telecom test teams.",
    technologies: ["Python", "TCL", "Robot Framework", "Cursor", "Static Analysis"],
    githubUrl: "https://github.com/your-username/cleanslate",
    liveUrl: undefined,
    videoSrc: "/videos/cleanslate-demo.mp4",
    imageSrc: "/images/cleanslate-cover.png",
    detail: {
      problem:
        "Regression suites for 5G/4G test environments accumulate thousands of scripts over years. Many are duplicates written under different names, some test conditions that no longer exist, and almost none are documented — so engineers spend more time figuring out what a script does than running it.",
      solution:
        "CleanSlate parses existing TCL and Robot Framework scripts, clusters them by structural and semantic similarity, and surfaces near-duplicate or dead test cases for an engineer to confirm before removal. An AI-assisted editing layer (built on Cursor) then proposes cleaned-up, consistently formatted replacements.",
      architecture:
        "A parsing layer extracts test steps and assertions into a normalized intermediate representation. A similarity engine compares scripts pairwise using structural fingerprints, ranking candidates for review. A lightweight review UI lets an engineer accept, merge, or reject suggestions, with every change logged for traceability.",
      techStack: ["Python", "TCL", "Robot Framework", "Cursor (AI code editor)", "Pandas"],
      challenges:
        "The hardest part was distinguishing genuinely duplicate tests from tests that looked similar but covered different edge cases in state-machine transitions — getting this wrong risked silently deleting real coverage. Tuning the similarity threshold required manually reviewing hundreds of flagged pairs alongside the CMM team.",
      results:
        "Reduced the time needed to triage a regression suite for duplicate and dead scripts, and gave the team a repeatable process instead of ad-hoc manual review. Qualitatively, engineers reported far more confidence deleting scripts once they could see exactly why each one was flagged.",
      futureImprovements:
        "Extend similarity detection to cross-suite duplicates, add a confidence score visible to reviewers, and integrate directly into the CI pipeline so flags appear automatically on each commit.",
    },
  },
  {
    id: "food-freshness-classifier",
    commitHash: "e71b4d",
    title: "Food Freshness Classifier",
    tagline: "Computer vision model for spoilage detection",
    description:
      "A convolutional neural network that classifies fruits and vegetables as fresh, aging, or spoiled from a single photo — built to explore practical, low-cost food-waste reduction.",
    technologies: ["Python", "TensorFlow", "CNN", "OpenCV", "Transfer Learning"],
    githubUrl: "https://github.com/your-username/food-freshness-classifier",
    liveUrl: undefined,
    videoSrc: "/videos/freshness-demo.mp4",
    imageSrc: "/images/freshness-cover.png",
    detail: {
      problem:
        "Household and retail food waste is often driven by a simple failure: people can't reliably tell how much shelf life is left in produce just by looking at it, especially before visible mold or rot appears.",
      solution:
        "A CNN trained on labeled images of produce at different freshness stages predicts a three-class freshness label (fresh / aging / spoiled) from a single image, with transfer learning from a pretrained backbone to keep the model accurate despite a modest training set.",
      architecture:
        "Images are preprocessed with OpenCV (cropping, normalization, augmentation) before being passed to a fine-tuned convolutional backbone. A classification head outputs freshness probabilities, and a simple inference script wraps the model for quick testing on new photos.",
      techStack: ["Python", "TensorFlow / Keras", "OpenCV", "NumPy", "Matplotlib"],
      challenges:
        "Lighting and background variation in training images made the model overfit to photo conditions rather than the produce itself. Addressing this required aggressive data augmentation and careful validation splits to make sure the model generalized across different fruits and vegetables, not just the ones it saw most often.",
      results:
        "The classifier reliably distinguishes clearly fresh from clearly spoiled produce and handles the harder 'aging' middle category reasonably well. Qualitatively, it performs best on produce types well represented in training data, with the expected drop-off on visually unusual or rare items.",
      futureImprovements:
        "Expand the training set to more produce categories, add a confidence-calibrated 'uncertain' output for ambiguous cases, and package the model behind a lightweight mobile-friendly interface for real-world use.",
    },
  },
];
