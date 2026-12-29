export type Profile = {
  name: string;
  handle: string;
  title: string;
  positioning: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  university: string;
  cgpa: string;
  sgpa: string;
  graduation: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  avatarUrl: string;
  systemStatus: "ONLINE";
  currentRole: string;
  currentOrg: string;
};

export const profile: Profile = {
  name: "Utsab Sinha",
  handle: "utsab-ai",
  title: "AI / ML ENGINEER & CS UNDERGRADUATE",
  positioning: "AI/ML Engineer | Full-Stack Developer | Intelligent Systems & Automation",
  tagline: "INTELLIGENT SYSTEMS, ENGINEERED END TO END.",
  description:
    "Computer Science undergraduate (CGPA 8.29/10) at UEM Jaipur building practical AI/ML pipelines, full-stack web platforms, real-time computer vision heuristics, NLP analytics, and predictive modeling workflows.",
  email: "utsabsinha468@gmail.com",
  phone: "+91-74395-43514",
  location: "Kolkata, West Bengal / Jaipur, Rajasthan",
  university: "University of Engineering & Management (UEM), Jaipur",
  cgpa: "8.29 / 10",
  sgpa: "8.17 / 10.0",
  graduation: "May 2027",
  github: "https://github.com/Utsabsinha19",
  linkedin: "https://linkedin.com/in/utsab-sinha-9801a5287",
  resumeUrl: "/utsab_sinha_resume.pdf",
  avatarUrl: "/utsab_profile.jpg",
  systemStatus: "ONLINE",
  currentRole: "AI/ML Intern",
  currentOrg: "FlyRank AI (Remote)",
};

export const techStrip = [
  "PYTHON",
  "PYTORCH",
  "OPENCV",
  "SCIKIT-LEARN",
  "VADER",
  "TEXTBLOB",
  "LDA",
  "FASTAPI",
  "REACT.JS",
  "NODE.JS",
  "TYPESCRIPT",
  "POSTGRESQL",
  "SMOTE",
  "GRIDSEARCHCV",
  "DOCKER",
  "TWEEPY",
  "PRAW",
];

export type StackCategory = {
  id: string;
  label: string;
  short: string;
  description: string;
  technologies: string[];
  accent: string;
  relatedProjects: string[];
};

export const aiStack: StackCategory[] = [
  {
    id: "nlp",
    label: "NLP & TEXT MINING",
    short: "Natural Language Processing",
    description:
      "Social media mining, lexicon-based sentiment polarity scoring, probabilistic NLP fundamentals, and LDA topic discovery.",
    technologies: [
      "VADER",
      "TextBlob",
      "LDA Topic Modelling",
      "Social Media Mining",
      "Twitter / Reddit APIs",
      "Probabilistic NLP",
    ],
    accent: "#F59E0B",
    relatedProjects: ["brand-intelligence"],
  },
  {
    id: "cv",
    label: "COMPUTER VISION",
    short: "Visual & Signal Intelligence",
    description:
      "Real-time webcam pipelines spanning CNN biometric verification in PyTorch/OpenCV and zero-dependency client-side heuristics.",
    technologies: [
      "PyTorch",
      "OpenCV",
      "CNN Architectures",
      "Data Augmentation",
      "Kalman / IIR Filtering",
      "HTML5 Canvas Vision",
    ],
    accent: "#FBBF24",
    relatedProjects: ["genauth-ai", "antar-ai"],
  },
  {
    id: "ml",
    label: "PREDICTIVE MACHINE LEARNING",
    short: "Tabular & Classical ML",
    description:
      "Feature engineering, SMOTE class-imbalance correction, hyperparameter sweeps with GridSearchCV, and cross-validated evaluation.",
    technologies: [
      "Scikit-learn",
      "SMOTE Class Balancing",
      "GridSearchCV",
      "Random Forest",
      "Gradient Boosting",
      "Feature Importance",
    ],
    accent: "#F97316",
    relatedProjects: ["booking-prediction"],
  },
  {
    id: "genai",
    label: "EMBEDDINGS & GENAI",
    short: "Semantic Search & Intent AI",
    description:
      "Vector embeddings, semantic clustering, intent classification, recommendation pipelines, and LLM fundamentals.",
    technologies: [
      "Vector Embeddings",
      "Clustering",
      "Intent Classification",
      "Recommendation Layers",
      "Generative AI Basics",
      "LLM Fundamentals",
    ],
    accent: "#D97706",
    relatedProjects: ["brand-intelligence", "antar-ai"],
  },
  {
    id: "data",
    label: "DATA & BI ENGINEERING",
    short: "Data Systems & APIs",
    description:
      "Relational modeling, REST API services, exploratory data analysis, automated reporting workflows, and analytics dashboards.",
    technologies: [
      "Pandas & NumPy",
      "PostgreSQL & MySQL",
      "MongoDB",
      "FastAPI & REST APIs",
      "Tableau & Streamlit",
      "Jupyter & EDA",
    ],
    accent: "#10B981",
    relatedProjects: ["address-intelligence", "booking-prediction", "brand-intelligence"],
  },
  {
    id: "devops",
    label: "LANGUAGES & CORE CS",
    short: "Full-Stack & Systems",
    description:
      "Production software engineering with React/Node/TypeScript, strong CS fundamentals (DSA, OS, Networking, Cloud, Security), and container tooling.",
    technologies: [
      "Python",
      "Java",
      "C++",
      "TypeScript / React.js",
      "Node.js & SQL",
      "Git & Docker",
    ],
    accent: "#FB923C",
    relatedProjects: ["antar-ai", "address-intelligence", "brand-intelligence"],
  },
];

export type EngineeringDecision = {
  question: string;
  decision: string;
  alternatives: string;
  limitation: string;
};

export type Project = {
  id: string;
  number: string;
  year: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  overview: string;
  description: string;
  longDescription: string;
  problem: string;
  objective: string;
  solution: string;
  dataset: string;
  preprocessing: string;
  algorithms: string;
  implementation: string;
  evaluation: string;
  results: string;
  deployment: string;
  limitations: string;
  improvements: string;
  engineeringDecisions: EngineeringDecision[];
  architecture: { label: string; accent?: boolean }[];
  metrics: { value: string; label: string }[];
  technologies: string[];
  domains: string[];
  github: string;
  demo: string;
  screenshot?: string;
  gradient: string;
  accent: string;
  category: string;
  verificationNote?: string;
};

export const projects: Project[] = [
  {
    id: "antar-ai",
    number: "01",
    year: "2025",
    title: "ANTAR AI",
    shortTitle: "Antar AI",
    subtitle:
      "Real-time engagement & focus platform using client-side CV heuristics, Kalman stabilization, Bayesian scoring, and webcam PPG.",
    overview:
      "A privacy-preserving browser platform that measures real-time engagement, blink-rate fatigue, focus stability, and heart-rate/HRV signals completely on the client without external ML APIs.",
    description:
      "Fully client-side computer vision and signal-processing engine analyzing webcam frames on a 120×90 canvas with sub-1ms processing and a 300ms Web Worker session loop.",
    longDescription:
      "Engineered a fully client-side computer vision pipeline (no external ML model or API) detecting faces and tracking pupils via custom RGB skin-tone and luminance-minimization heuristics on a downscaled 120×90 canvas, achieving sub-1ms frame processing at under 0.1% CPU usage. Combines gaze deviation, head-pose stability, blink-rate (EAR) fatigue detection, Kalman filter stabilization, exponential (IIR) smoothing, Bayesian focus-probability estimation, and webcam-based photoplethysmography (PPG) with adaptive weights across 4 activity modes (study, meeting, coding, gaming).",
    problem:
      "Server-side video analytics create privacy risks, API latency, and compute costs, while browser tab throttling interrupts long-running focus tracking sessions.",
    objective:
      "Deliver zero-API, low-CPU real-time engagement and physiological signal analytics directly inside the browser with uninterrupted session recovery.",
    solution:
      "A lightweight 120×90 canvas CV heuristic pipeline stabilized with Kalman and IIR filters, paired with Bayesian focus scoring and a dedicated Web Worker ticking every 300ms with local persistence.",
    dataset:
      "Live client-side webcam video frames downscaled in memory to 120×90 pixels (no video frames stored or transmitted externally).",
    preprocessing:
      "RGB skin-tone segmentation, luminance-minimization pupil localization, exponential (IIR) coordinate smoothing, and Kalman filter jitter reduction.",
    algorithms:
      "Custom RGB heuristic face/pupil detection, Eye Aspect Ratio (EAR) blink-rate fatigue estimator, Kalman + IIR filters, Bayesian focus-probability estimator, and green-channel webcam PPG signal extraction.",
    implementation:
      "Built in React, TypeScript, and HTML5 Canvas with adaptive scoring profiles across 4 modes (study, meeting, coding, gaming), offloaded polling via a 300ms Web Worker, and crash-safe local storage auto-recovery.",
    evaluation:
      "Measured frame-processing timing and CPU footprint during live browser execution: sub-1ms frame processing at under 0.1% CPU usage (per resume record).",
    results:
      "Deployed live web application supporting unified tracking of attention, gaze stability, blink-rate fatigue, and PPG heart-rate/HRV estimates in real time.",
    deployment:
      "Deployed on Vercel at https://antar-ai-v3.vercel.app/ with local browser-only execution.",
    limitations:
      "Heuristic skin-tone and webcam PPG accuracy depend on ambient lighting, camera quality, and user motion; heuristic tracking is less robust than heavy neural landmark models under extreme occlusion.",
    improvements:
      "Benchmark against standardized gaze/HR datasets, add explicit lighting calibration checks, and evaluate optional WebGPU face-mesh acceleration for low-light robustness.",
    engineeringDecisions: [
      {
        question: "Why client-side heuristics on a 120×90 canvas instead of a cloud or heavy neural model?",
        decision:
          "Downscaling to 120×90 and running RGB skin-tone + luminance heuristics keeps processing under 1ms and under 0.1% CPU while ensuring raw webcam video never leaves the user's browser — zero API cost and strong privacy.",
        alternatives:
          "Cloud vision APIs (rejected: latency, bandwidth, privacy exposure) and heavy browser neural face-mesh bundles (deferred: higher CPU/battery drain during multi-hour sessions).",
        limitation:
          "Heuristic detection is more sensitive to uneven lighting, skin-tone distribution edge cases, and severe head occlusion than modern landmark networks.",
      },
      {
        question: "Why combine Kalman filtering with exponential (IIR) smoothing?",
        decision:
          "Raw frame-by-frame pupil and gaze coordinates jitter even when a user looks steadily at the screen. IIR smoothing tames high-frequency pixel noise cheaply, while a Kalman filter tracks position/velocity smoothly across rapid movements.",
        alternatives:
          "Simple moving average (adds sluggish lag during quick saccades) or unsmoothed raw coordinates (triggers false distraction alerts).",
        limitation:
          "Filter gain tuning trades responsiveness against stability; sudden camera bumps can briefly bias estimates.",
      },
      {
        question: "Why Bayesian focus estimation with 4 adaptive activity modes?",
        decision:
          "Attention looks completely different when coding versus watching a lecture, joining a meeting, or gaming. Weighting signals (gaze, head pose, EAR blink rate) with mode-specific priors reduces false 'unfocused' flags.",
        alternatives:
          "Single fixed weighted threshold across all tasks (high false-positive rate when glancing at notes or a second monitor).",
        limitation:
          "Hand-calibrated priors have not yet been validated against a labeled multi-user attention benchmark.",
      },
      {
        question: "Why offload polling to a 300ms Web Worker with local persistence?",
        decision:
          "Modern browsers aggressively throttle `setInterval` timers on background tabs, breaking continuous focus sessions. A dedicated Web Worker keeps sampling steady while local storage enables crash-safe session recovery.",
        alternatives:
          "Main-thread timer loops (throttled when tabbed out) or constant backend polling (unnecessary server cost and network dependency).",
        limitation:
          "Browser power-saving policies can still suspend hidden tabs on some mobile OSes.",
      },
    ],
    architecture: [
      { label: "Webcam Stream" },
      { label: "120×90 Canvas CV", accent: true },
      { label: "Kalman + IIR Filter", accent: true },
      { label: "Bayesian & PPG Engine", accent: true },
      { label: "300ms Web Worker" },
      { label: "Session Dashboard" },
    ],
    metrics: [
      { value: "<1ms", label: "Frame Processing" },
      { value: "<0.1%", label: "CPU Usage" },
      { value: "300ms", label: "Worker Tick" },
      { value: "4 Modes", label: "Adaptive Weights" },
    ],
    technologies: [
      "TypeScript",
      "React.js",
      "HTML5 Canvas",
      "Web Workers",
      "Kalman Filter",
      "Webcam PPG",
      "Recharts",
      "Vercel",
    ],
    domains: ["cv", "devops", "genai"],
    github: "https://github.com/Utsabsinha19",
    demo: "https://antar-ai-v3.vercel.app/",
    screenshot: "/antar_ai_dashboard.png",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)",
    accent: "#F59E0B",
    category: "COMPUTER VISION · SIGNAL PROCESSING",
    verificationNote:
      "Repository link currently points to profile root (github.com/Utsabsinha19). Enriched with verified 2-page resume details (resume/utsab_sinha.pdf).",
  },
  {
    id: "brand-intelligence",
    number: "02",
    year: "2026",
    title: "AI BRAND INTELLIGENCE SYSTEM",
    shortTitle: "Brand Intelligence",
    subtitle:
      "3-stage NLP pipeline ingesting 10,000+ social posts per query run for sentiment scoring, 10-theme LDA modeling, and risk alerts.",
    overview:
      "A full-stack brand monitoring platform combining Twitter and Reddit ingestion with automated NLP classification, topic discovery, and complaint surfacing.",
    description:
      "Processes 10,000+ live social posts per query run through VADER/TextBlob sentiment, 10-theme LDA topic modeling, and keyword trend tracking behind a Node.js/REST API and 4-module React.js + Streamlit dashboard.",
    longDescription:
      "Built a full-stack brand monitoring platform ingesting live Twitter and Reddit data, processing 10,000+ posts per query run through a 3-stage NLP pipeline (VADER/TextBlob sentiment, LDA topic modelling across 10 themes, keyword trend tracking). Architected a Node.js/REST API backend feeding a 4-module React.js and Streamlit dashboard that automates detection of the top 5 consumer complaints and brand risks per cycle, cutting manual monitoring effort by 70%.",
    problem:
      "Brands struggle to synthesize thousands of noisy posts across fragmented social channels into prioritized consumer complaints and emerging risk alerts.",
    objective:
      "Automate ingestion, sentiment analysis, topic clustering, and top-complaint extraction in one monitoring workflow.",
    solution:
      "A 3-stage NLP pipeline (VADER/TextBlob → 10-theme LDA → keyword trend tracking) exposed via Node.js/REST APIs to a 4-module React.js and Streamlit interface.",
    dataset:
      "Live Twitter (via Tweepy) and Reddit (via PRAW) social media posts — 10,000+ posts processed per query run.",
    preprocessing:
      "Text normalization, tokenization, noise/URL stripping, and API rate-limit handling across social streams.",
    algorithms:
      "VADER and TextBlob lexicon-based sentiment polarity scoring, Latent Dirichlet Allocation (LDA) across 10 latent themes, and keyword frequency trend tracking.",
    implementation:
      "Python NLP pipeline paired with a Node.js/REST API backend and a 4-module Streamlit / React.js monitoring dashboard.",
    evaluation:
      "Evaluated operational impact: automated surfacing of top 5 consumer complaints/risks per cycle and reduced manual monitoring effort by 70% (per resume record).",
    results:
      "10,000+ posts/run processed across 10 LDA themes with 70% reduction in manual review time.",
    deployment:
      "Full-stack web + Streamlit deployment architecture (no public live demo URL currently published).",
    limitations:
      "Lexicon-based sentiment tools (VADER/TextBlob) struggle with sarcasm, regional slang, and domain-specific irony compared to fine-tuned transformers; depends on third-party social API availability.",
    improvements:
      "Evaluate transformer-based sentiment/ABSA models, add automated topic-coherence scoring (C_v), and persist historical drift metrics for alerting.",
    engineeringDecisions: [
      {
        question: "Why VADER & TextBlob instead of an LLM API or fine-tuned BERT?",
        decision:
          "Processing 10,000+ social posts per query run needs fast, deterministic, zero-marginal-cost scoring. VADER is specifically tuned for short, informal social text (punctuation, capitalization, emoticons) and pairs naturally with TextBlob polarity as a cross-check.",
        alternatives:
          "Hosted LLM classification (expensive and rate-limited at 10K+ posts/run) and fine-tuned transformers (stronger on sarcasm, but required GPU infra and labeled domain data not available at MVP stage).",
        limitation:
          "Lexicon methods miss sarcasm, nuanced context, regional slang, and aspect-level sentiment (e.g., praising product quality while hating delivery).",
      },
      {
        question: "Why LDA topic modeling across 10 themes?",
        decision:
          "Latent Dirichlet Allocation gives interpretable word distributions per topic without requiring labeled training categories, making it easy to surface emerging complaint clusters quickly.",
        alternatives:
          "Hardcoded keyword buckets (blind to unknown complaints) or BERTopic/dense clustering (heavier compute footprint; natural next-step upgrade).",
        limitation:
          "Topic count (10) requires manual tuning and bag-of-words LDA ignores word order and polysemy.",
      },
      {
        question: "Why a Node.js/REST backend feeding React.js and Streamlit?",
        decision:
          "Decoupling the Python NLP pipeline behind structured REST endpoints let stakeholders inspect rapid exploratory views in Streamlit while keeping a cleaner React.js dashboard for ongoing monitoring.",
        alternatives:
          "Streamlit-only monolith (faster to prototype, less flexible for multi-user frontend polish and API reuse).",
        limitation:
          "Maintaining two UI surfaces increases maintenance overhead; consolidating onto React/Next.js backed by FastAPI is cleaner long-term.",
      },
      {
        question: "Why report operational metrics (70% effort cut) — what's missing?",
        decision:
          "Measuring analyst review-time reduction proved immediate workflow value alongside surfacing the top 5 complaints per cycle.",
        alternatives:
          "Reporting model metrics only without tying them to manual monitoring effort.",
        limitation:
          "No formal human-labeled sentiment F1 or LDA topic-coherence (C_v) benchmark is currently published — adding a labeled audit set is the top evaluation gap.",
      },
    ],
    architecture: [
      { label: "Twitter / Reddit API" },
      { label: "Tweepy / PRAW Ingest" },
      { label: "VADER & TextBlob", accent: true },
      { label: "10-Theme LDA", accent: true },
      { label: "Node.js REST API", accent: true },
      { label: "4-Module Dashboard" },
    ],
    metrics: [
      { value: "10,000+", label: "Posts / Query Run" },
      { value: "70%", label: "Manual Effort Cut" },
      { value: "10", label: "LDA Themes" },
      { value: "Top 5", label: "Risk Alerts / Cycle" },
    ],
    technologies: [
      "Python",
      "VADER",
      "TextBlob",
      "LDA",
      "Tweepy",
      "PRAW",
      "Node.js",
      "React.js",
      "Streamlit",
    ],
    domains: ["nlp", "data", "devops", "genai"],
    github: "https://github.com/Utsabsinha19",
    demo: "#",
    gradient: "linear-gradient(135deg, #FBBF24 0%, #EA580C 100%)",
    accent: "#FBBF24",
    category: "NLP · SOCIAL MEDIA MINING",
    verificationNote:
      "Repository link currently points to profile root. Formal precision/recall benchmark against human labels not recorded in repo.",
  },
  {
    id: "genauth-ai",
    number: "03",
    year: "2026",
    title: "GENAUTH AI – REAL-TIME FACE RECOGNITION",
    shortTitle: "GenAuth AI",
    subtitle:
      "Sub-100ms CNN biometric authentication pipeline tested across 500+ live frames with 4 data augmentations (+11% OOD accuracy).",
    overview:
      "An ongoing deep learning computer vision project focused on low-latency facial verification under real-world lighting, angle, and occlusion shifts.",
    description:
      "PyTorch CNN biometric authentication pipeline achieving sub-100ms inference latency across 500+ live webcam test frames, improving out-of-distribution accuracy by 11% through targeted augmentation.",
    longDescription:
      "Developing a CNN-based biometric authentication pipeline achieving sub-100ms inference latency across 500+ test frames from live webcam feeds. Applied 4 data augmentation techniques (rotation, brightness shift, occlusion simulation, horizontal flip) to improve out-of-distribution accuracy by 11%.",
    problem:
      "Real-time biometric authentication suffers from latency bottlenecks and sharp accuracy drops when lighting changes, faces tilt, or partial occlusions appear.",
    objective:
      "Maintain sub-100ms per-frame webcam verification latency while improving robustness against out-of-distribution visual perturbations.",
    solution:
      "OpenCV preprocessing feeding a PyTorch CNN verification network trained with 4 targeted data augmentations.",
    dataset:
      "500+ live webcam test frames collected for real-time latency and OOD robustness evaluation (per resume record).",
    preprocessing:
      "OpenCV frame capture, face detection/cropping, normalization, and 4 augmentations: rotation, brightness shift, occlusion simulation, and horizontal flip.",
    algorithms:
      "Convolutional Neural Network (CNN) feature extraction & matching implemented in PyTorch.",
    implementation:
      "Python + OpenCV webcam ingestion connected to a PyTorch CNN inference loop engineered for interactive latency budgets.",
    evaluation:
      "Benchmarked inference latency across 500+ test frames (<100ms) and compared baseline vs. augmented out-of-distribution accuracy (+11% gain per resume record).",
    results:
      "Sub-100ms inference latency and +11% OOD accuracy improvement over non-augmented baseline.",
    deployment:
      "Active local/development webcam pipeline (no public live demo URL currently published).",
    limitations:
      "Status is actively in development ('Developing...'); requires anti-spoofing/liveness detection, formal FAR/FRR ROC reporting, and larger diverse evaluation cohorts before production security use.",
    improvements:
      "Add presentation-attack/liveness detection, ONNX Runtime quantization, and standardized threshold calibration (FAR/FRR).",
    engineeringDecisions: [
      {
        question: "Why select a CNN architecture (PyTorch) for real-time face recognition?",
        decision:
          "Convolutional layers exploit spatial translation equivariance and local facial features efficiently with far lower compute cost than Vision Transformers, making sub-100ms inference on live webcam frames practical in PyTorch.",
        alternatives:
          "Classical eigenfaces/LBPH (fast, but brittle under pose, lighting, and occlusion shifts) and Vision Transformers (strong accuracy, but heavier per-frame latency without dedicated GPU optimization).",
        limitation:
          "Project is actively in development and still requires explicit embedding-loss benchmarking (e.g., Triplet/ArcFace) plus formal FAR/FRR curves.",
      },
      {
        question: "Why those exact 4 data augmentations?",
        decision:
          "Rotation simulates natural head tilt; brightness shift mimics indoor/backlit lighting; occlusion simulation reflects glasses/masks/hands; horizontal flip exploits facial symmetry. Together they directly drove the +11% OOD accuracy gain reported on resume.",
        alternatives:
          "Training only on clean centered frames (overfits to lab conditions) or aggressive color/warp noise (distorts identity geometry).",
        limitation:
          "Synthetic occlusion masks don't cover every real-world extreme angle, heavy motion blur, or low-resolution sensor noise.",
      },
      {
        question: "Why optimize for sub-100ms latency as a first-class metric?",
        decision:
          "Authentication feels instantaneous below ~100ms per inference check; slower pipelines degrade user trust and make interactive webcam verification unusable.",
        alternatives:
          "Optimizing accuracy alone with oversized backbones (creates perceptible lag during live verification).",
        limitation:
          "Latency alone cannot certify biometric security — presentation-attack / liveness detection (photo/screen replay protection) is mandatory before production use.",
      },
    ],
    architecture: [
      { label: "Webcam Feed" },
      { label: "OpenCV Preprocess" },
      { label: "4× Augmentations", accent: true },
      { label: "PyTorch CNN", accent: true },
      { label: "<100ms Match", accent: true },
      { label: "Auth Decision" },
    ],
    metrics: [
      { value: "<100ms", label: "Inference Latency" },
      { value: "500+", label: "Test Frames" },
      { value: "+11%", label: "OOD Accuracy Gain" },
      { value: "4", label: "Augmentations" },
    ],
    technologies: ["Python", "OpenCV", "PyTorch", "CNN", "Deep Learning", "Data Augmentation"],
    domains: ["cv"],
    github: "https://github.com/Utsabsinha19",
    demo: "#",
    gradient: "linear-gradient(135deg, #F97316 0%, #B45309 100%)",
    accent: "#F97316",
    category: "COMPUTER VISION · DEEP LEARNING",
    verificationNote:
      "Status marked 'Developing' in both resumes. Repo URL points to profile root.",
  },
  {
    id: "booking-prediction",
    number: "04",
    year: "2025",
    title: "CONSUMER BOOKING BEHAVIOR PREDICTION",
    shortTitle: "Booking Prediction",
    subtitle:
      "End-to-end ML pipeline on 50,000 airline records achieving 0.88 cross-validated ROC-AUC (+12% vs baseline) via SMOTE & GridSearchCV.",
    overview:
      "A supervised classification and feature-importance project predicting consumer airline booking completion under severe 4:1 class imbalance.",
    description:
      "Engineered 15+ features across 50,000 records, balanced a 4:1 skew using SMOTE, tuned 8 hyperparameters via GridSearchCV across 3 classifiers, and ranked the top 7 purchase-intent drivers.",
    longDescription:
      "Built an end-to-end ML pipeline on a 50,000-record airline dataset, engineering 15+ features and benchmarking 3 classifiers to achieve a cross-validated ROC-AUC of 0.88 (12% above baseline). Corrected a 4:1 class imbalance with SMOTE and tuned 8 hyperparameters via GridSearchCV, producing a feature-importance report ranking the top 7 purchase-intent drivers.",
    problem:
      "A 4:1 class imbalance causes naive classifiers to skew heavily toward the majority non-booking class, masking actionable conversion signals.",
    objective:
      "Build a rigorously validated binary classifier maximizing ranking quality (ROC-AUC) and producing interpretable purchase-intent drivers.",
    solution:
      "Domain feature engineering (15+ features), SMOTE resampling, 3-classifier benchmarking (including Random Forest / Gradient Boosting workflows), and 8-parameter GridSearchCV tuning.",
    dataset: "50,000-record airline consumer booking dataset exhibiting a 4:1 class imbalance.",
    preprocessing:
      "Exploratory analysis, missing/categorical handling, 15+ engineered features, and SMOTE resampling applied for minority-class balance.",
    algorithms:
      "Benchmarked 3 scikit-learn classifiers with cross-validation and GridSearchCV across 8 hyperparameters; feature-importance ranking.",
    implementation:
      "Reproducible Python notebook/script pipeline using scikit-learn, pandas, NumPy, and SMOTE.",
    evaluation:
      "Cross-validated ROC-AUC of 0.88 (12% above baseline). Note: unverified precision/recall/F1 numbers from the previous UI have been removed pending direct artifact check.",
    results:
      "0.88 cross-validated ROC-AUC (+12% vs baseline) and ranked report of the top 7 purchase-intent drivers.",
    deployment:
      "Offline analytical pipeline and feature-importance report (no live REST inference deployment published).",
    limitations:
      "SMOTE must be strictly fit inside each CV fold to avoid leakage; single-dataset offline evaluation without online A/B revenue calibration.",
    improvements:
      "Verify fold-isolated imblearn Pipeline, add PR-AUC + calibration curves, and expose SHAP explanations via FastAPI.",
    engineeringDecisions: [
      {
        question: "Why use SMOTE instead of ignoring the 4:1 imbalance or undersampling?",
        decision:
          "Naive training favors the majority non-booking class and misses real buyers; aggressive random undersampling discards thousands of informative majority rows from the 50,000-record dataset. SMOTE synthesizes minority-class examples in feature space to preserve majority signal.",
        alternatives:
          "Random undersampling (loses data diversity), class-weighted loss (strong alternative to compare directly), or naive oversampling (duplicates exact rows and risks overfitting).",
        limitation:
          "SMOTE must be strictly applied inside each CV training fold to prevent data leakage, and synthetic points can blur borderline noisy regions.",
      },
      {
        question: "Why benchmark 3 tabular classifiers + GridSearchCV instead of a deep neural net?",
        decision:
          "On structured tabular data (~50K rows, 15+ engineered features), tree-based ensembles (Random Forest, Gradient Boosting) typically outperform small neural nets with stronger interpretability and faster tuning across 8 hyperparameters.",
        alternatives:
          "Jumping directly to a PyTorch MLP (harder to explain top 7 purchase-intent drivers and slower to tune without clear tabular gains).",
        limitation:
          "Exhaustive GridSearchCV scales poorly as parameter grids grow; RandomizedSearchCV or Optuna Bayesian search scales better.",
      },
      {
        question: "Why select cross-validated ROC-AUC (0.88) instead of accuracy?",
        decision:
          "With a 4:1 class imbalance, predicting the majority class everywhere already looks ~80% 'accurate' while identifying zero real bookings. ROC-AUC evaluates ranking separation across all decision thresholds and enabled a clear +12% lift comparison vs baseline.",
        alternatives:
          "Raw accuracy (misleading under skew) and single-threshold F1 alone (hides probability calibration across business thresholds).",
        limitation:
          "On imbalanced tasks, pairing ROC-AUC with PR-AUC (Average Precision) and probability calibration curves gives an even stricter picture of false-positive cost.",
      },
    ],
    architecture: [
      { label: "50,000 Records" },
      { label: "15+ Feature Eng" },
      { label: "SMOTE (4:1 Fix)", accent: true },
      { label: "GridSearchCV (8p)", accent: true },
      { label: "3-Model Benchmark", accent: true },
      { label: "0.88 ROC-AUC" },
    ],
    metrics: [
      { value: "0.88", label: "ROC-AUC (CV)" },
      { value: "+12%", label: "Above Baseline" },
      { value: "50,000", label: "Airline Records" },
      { value: "4:1", label: "SMOTE Fix" },
    ],
    technologies: [
      "Python",
      "scikit-learn",
      "pandas",
      "NumPy",
      "SMOTE",
      "GridSearchCV",
      "Random Forest",
    ],
    domains: ["ml", "data"],
    github: "https://github.com/Utsabsinha19",
    demo: "#",
    gradient: "linear-gradient(135deg, #EA580C 0%, #F59E0B 100%)",
    accent: "#EA580C",
    category: "PREDICTIVE ML · DATA SCIENCE",
    verificationNote:
      "Verified 0.88 ROC-AUC, +12% lift, 50K records, 4:1 imbalance, 15+ features, 3 classifiers, 8 tuned hyperparameters, and top 7 drivers against both resumes. Removed unverified Precision/Recall/F1 values.",
  },
  {
    id: "address-intelligence",
    number: "05",
    year: "2025",
    title: "INDIAN ADDRESS INTELLIGENCE",
    shortTitle: "Address Intelligence",
    subtitle:
      "Hierarchical location data engineering and REST search API modeling 512K+ Indian village records.",
    overview:
      "A relational data engineering and FastAPI service structuring multi-level Indian administrative geography for fast hierarchical search and autocomplete.",
    description:
      "Models 512K+ location records across State → District → Subdistrict → Village hierarchies backed by PostgreSQL and exposed through FastAPI REST endpoints.",
    longDescription:
      "A data engineering and API project modeling 512K+ location records across Indian states (existing repo lists 29) with hierarchical search and autocomplete, exposed via a fast REST API built with PostgreSQL and FastAPI.",
    problem:
      "Indian village-level location datasets are fragmented and inconsistent, making clean hierarchical dropdowns and address validation difficult.",
    objective:
      "Normalize location hierarchy data into a fast relational schema accessible via structured REST search endpoints.",
    solution:
      "Relational modeling in PostgreSQL (State → District → Subdistrict → Village) paired with FastAPI autocomplete endpoints.",
    dataset:
      "512K+ Indian village/administrative location records (existing repository notes 29 states — flagged for verification against current 28 states + 8 UTs).",
    preprocessing:
      "Tabular ingestion and hierarchical parent-child relational normalization with pandas and SQL.",
    algorithms:
      "Hierarchical relational indexing and prefix/structured autocomplete search querying.",
    implementation: "Python, pandas, PostgreSQL schema design, SQL, and FastAPI REST service.",
    evaluation:
      "No formal p95 latency or accuracy benchmark recorded in the repository.",
    results:
      "Structured 512K+ record hierarchy searchable across 4 administrative levels via REST API.",
    deployment:
      "API architecture project (no public live demo URL currently published).",
    limitations:
      "Not currently listed on either PDF resume; state count ('29') requires verification; no fuzzy/spelling-tolerant geocoding or published p95 benchmark.",
    improvements:
      "Verify state/UT census count (28 states + 8 UTs), add pg_trgm trigram fuzzy search, publish repository link, and benchmark p95 query latency.",
    engineeringDecisions: [
      {
        question: "Why choose PostgreSQL instead of MongoDB or flat JSON files?",
        decision:
          "Indian administrative geography (State → District → Subdistrict → Village across 512K+ records) is naturally hierarchical and relational. PostgreSQL enforces foreign-key referential integrity, eliminates duplicated parent strings, and supports efficient B-tree and trigram indexing.",
        alternatives:
          "MongoDB document store (flexible, but duplicates parent names or complicates relational joins) and flat in-memory JSON (poor query ergonomics and memory overhead as datasets grow).",
        limitation:
          "Exact prefix indexes struggle with spelling variations common in Indian place names unless PostgreSQL `pg_trgm` fuzzy matching is enabled.",
      },
      {
        question: "Why expose the dataset through FastAPI?",
        decision:
          "FastAPI gives automatic Pydantic schema validation, clean OpenAPI/Swagger documentation, and async I/O performance with Python — matching the pandas/SQL ETL ecosystem directly.",
        alternatives:
          "Flask (manual request validation and OpenAPI setup) or Node.js/Express (would split the Python data-engineering stack across two languages).",
        limitation:
          "No published p95/p99 latency load-test benchmark yet, and autocomplete caching (e.g., Redis) would help under heavy concurrent traffic.",
      },
      {
        question: "Why model 4 strict administrative levels — and what caveat applies?",
        decision:
          "Cascading State → District → Subdistrict → Village lookups prevent ambiguous name collisions (identical village names exist across different districts) and power deterministic autocomplete.",
        alternatives:
          "Single flat village text search (ambiguous results and noisy UX without parent context).",
        limitation:
          "Dataset completeness and the legacy '29 states' reference need verification against the current 28 Indian states + 8 Union Territories before production release.",
      },
    ],
    architecture: [
      { label: "State Level" },
      { label: "District Level" },
      { label: "Subdistrict Level", accent: true },
      { label: "Village (512K+)", accent: true },
      { label: "PostgreSQL" },
      { label: "FastAPI Search" },
    ],
    metrics: [
      { value: "512K+", label: "Village Records" },
      { value: "4 Levels", label: "Hierarchy Depth" },
      { value: "FastAPI", label: "REST Server" },
      { value: "SQL", label: "PostgreSQL" },
    ],
    technologies: ["Python", "PostgreSQL", "FastAPI", "Pandas", "SQL"],
    domains: ["data", "devops"],
    github: "https://github.com/Utsabsinha19",
    demo: "#",
    gradient: "linear-gradient(135deg, #10B981 0%, #D97706 100%)",
    accent: "#10B981",
    category: "DATA ENGINEERING · API",
    verificationNote:
      "Project is present in existing src/lib/data.ts but absent from both PDF resumes. Verify record count and '29 states' figure (India currently has 28 states & 8 UTs).",
  },
];

export type LabExperiment = {
  id: string;
  cliName: "stylize" | "sentiment" | "face-scan" | "embeddings" | "booking";
  title: string;
  shortTitle: string;
  description: string;
  type: "text" | "image" | "chat" | "number";
  executionMode: "real-algorithm" | "lexical-heuristic" | "simulator";
  executionLabel: string;
  problem: string;
  inputDesc: string;
  method: string;
  outputDesc: string;
  evaluation: string;
  limitations: string;
  sampleInput?: string;
  sampleOutput?: string;
  tech: string[];
};

export const labExperiments: LabExperiment[] = [
  {
    id: "gibli-sketch",
    cliName: "stylize",
    title: "Image Stylization Engine (Sobel & Cel Tone)",
    shortTitle: "Image Stylizer",
    description:
      "Real-time HTML5 Canvas convolution pipeline applying a 3×3 Sobel gradient edge detector or RGB tone quantization directly in memory.",
    type: "image",
    executionMode: "real-algorithm",
    executionLabel: "REAL IN-BROWSER ALGORITHM",
    problem:
      "Demonstrate deterministic pixel-level computer vision filtering and edge detection without uploading user photos to an external server.",
    inputDesc: "Default profile portrait or any locally uploaded image (stays strictly in browser memory).",
    method:
      "Grayscale luminance conversion + 3×3 Sobel Gx/Gy gradient magnitude with threshold/intensity controls (Sketch), or warm channel boost + configurable RGB step quantization (Cel Tone).",
    outputDesc: "Processed canvas output, optional Sobel gradient heatmap view, before/after split slider, and PNG download.",
    evaluation: "Real measured browser execution time (ms) and processed resolution displayed per run.",
    limitations:
      "Uses classical Sobel/quantization kernels rather than neural style transfer or diffusion models.",
    tech: ["HTML5 Canvas", "Sobel 3×3", "Tone Quantization", "Client-Side CV"],
  },
  {
    id: "sentiment",
    cliName: "sentiment",
    title: "Sentiment Polarity Inspector",
    shortTitle: "Sentiment Lab",
    description:
      "Client-side lexical sentiment analyzer with negation handling, intensifier weighting, and per-token contribution breakdown.",
    type: "text",
    executionMode: "lexical-heuristic",
    executionLabel: "LEXICAL HEURISTIC (NOT FULL VADER/LLM)",
    problem:
      "Quickly surface positive, neutral, or negative consumer signals and explain which tokens drove the polarity score.",
    inputDesc: "Any free-text review, tweet, or feedback message (with preset samples).",
    method:
      "Rule-based lexicon lookup (~90 weighted terms) with simple negation flip (e.g., 'not good') and intensifier scaling (e.g., 'very'), inspired by VADER's design.",
    outputDesc: "Compound score [-1, +1], pos/neu/neg shares, risk tier, and highlighted token contributions.",
    evaluation: "Deterministic rule scoring with full token auditability — transparent, zero-latency baseline.",
    limitations:
      "Lightweight browser lexicon (NOT the full Python VADER/TextBlob libraries or a transformer); misses complex sarcasm, idioms, and domain jargon.",
    sampleInput: "The brand campaign launch exceeded expectations, though customer support was slow.",
    sampleOutput: "Mixed / Neutral-to-Positive lexical polarity with token breakdown.",
    tech: ["Lexicon Scoring", "Negation Rules", "Token Attribution", "NLP"],
  },
  {
    id: "classifier",
    cliName: "face-scan",
    title: "Biometric Recognition Pipeline Simulator",
    shortTitle: "Face Pipeline Sim",
    description:
      "Interactive walkthrough of the GenAuth AI preprocessing, 4× augmentation, and latency-budget pipeline.",
    type: "image",
    executionMode: "simulator",
    executionLabel: "PIPELINE SIMULATOR (NO LIVE MODEL)",
    problem:
      "Illustrate how data augmentations and latency constraints interact in a real-time CNN biometric verification loop.",
    inputDesc: "Toggleable augmentation stages (rotation ±15°, brightness shift, occlusion mask, horizontal flip).",
    method:
      "Deterministic stage-by-stage timing simulation anchored to GenAuth AI's reported <100ms budget and +11% OOD augmentation context.",
    outputDesc: "Pipeline latency budget breakdown across capture, preprocessing, augmentation, CNN forward pass, and decision stages.",
    evaluation: "Reflects GenAuth AI resume benchmark context (<100ms across 500+ frames, +11% OOD gain).",
    limitations:
      "SIMULATOR ONLY — does not run PyTorch CNN inference on a webcam feed in the browser or generate real biometric confidence scores.",
    sampleOutput: "Simulated stage latency budget & OOD context view.",
    tech: ["Pipeline Viz", "PyTorch Context", "OpenCV Stages", "Augmentations"],
  },
  {
    id: "rag",
    cliName: "embeddings",
    title: "Semantic Retrieval & Intent Explorer",
    shortTitle: "Embedding Lab",
    description:
      "Interactive front-end to UTSAB.OS's Tier 1 BM25/TF-IDF retrieval engine and optional Tier 2 Transformers.js neural worker.",
    type: "chat",
    executionMode: "real-algorithm",
    executionLabel: "TIER 1 BM25/TF-IDF · OPTIONAL TIER 2 ONNX",
    problem:
      "Match natural-language visitor queries to the most relevant portfolio projects, skills, internships, and labs with explainable scores.",
    inputDesc: "Natural-language query (e.g., 'computer vision', 'customer sentiment analysis', 'FastAPI').",
    method:
      "Tier 1: Offline token normalization + domain synonym expansion + weighted BM25/TF-IDF cosine scoring. Optional Tier 2: Lazy-loaded Web Worker ONNX embeddings (`Xenova/all-MiniLM-L6-v2`) when explicitly requested.",
    outputDesc: "Ranked nearest-neighbor entities, similarity scores, matched terms, intent category, and live 3D graph highlight.",
    evaluation: "Discloses active backend (`TIER 1 LEXICAL` vs `TIER 2 NEURAL` vs `FALLBACK`).",
    limitations:
      "Tier 1 is lexical/synonym-based rather than dense neural vectors; Tier 2 requires downloading an ONNX model (~23 MB) from CDN/cache and depends on network/WASM support.",
    sampleInput: "customer sentiment analysis",
    sampleOutput: "Ranked matches: AI Brand Intelligence, NLP & Text Mining, Sentiment Lab.",
    tech: ["BM25 / TF-IDF", "Cosine Sim", "Web Worker", "ONNX (Optional)"],
  },
  {
    id: "prediction",
    cliName: "booking",
    title: "Booking Behavior Sensitivity Simulator",
    shortTitle: "Booking Sim",
    description:
      "Interactive linear-logit sensitivity toy illustrating feature trade-offs inspired by the airline booking dataset.",
    type: "number",
    executionMode: "simulator",
    executionLabel: "ILLUSTRATIVE SIMULATOR (NOT TRAINED MODEL)",
    problem:
      "Let visitors intuitively explore how booking lead time, price sensitivity, flight duration, and extra baggage shift purchase intent.",
    inputDesc: "Sliders for Lead Time (1–120d), Price Sensitivity (1–10), Flight Duration (1–16h), and Extra Baggage toggle.",
    method:
      "Illustrative hand-weighted logistic scoring formula paired with a Recharts sensitivity curve — NOT exported Random Forest/Gradient Boosting weights.",
    outputDesc: "Simulated relative intent score (%), feature contribution chart, and verified project CV ROC-AUC context (0.88).",
    evaluation: "Project evaluation context: 0.88 cross-validated ROC-AUC (+12% vs baseline) on 50,000 records (Precision/Recall/F1 omitted as unverified).",
    limitations:
      "SIMULATOR ONLY — weights are illustrative heuristics for visualization, not serialized scikit-learn model coefficients.",
    sampleOutput: "Illustrative sensitivity curve + verified 0.88 ROC-AUC context.",
    tech: ["Logistic Demo", "Recharts", "Sensitivity Curve", "SMOTE Context"],
  },
];

export const processSteps = [
  { id: "01", title: "UNDERSTAND", desc: "Frame business & ML problem" },
  { id: "02", title: "COLLECT", desc: "Ingest & clean social/market data" },
  { id: "03", title: "ENGINEER", desc: "Feature selection & SMOTE balancing" },
  { id: "04", title: "TRAIN", desc: "CNN / Classifier hyperparameter tuning" },
  { id: "05", title: "EVALUATE", desc: "ROC-AUC & latency validation" },
  { id: "06", title: "DEPLOY", desc: "Ship FastAPI & React/Streamlit apps" },
  { id: "07", title: "MONITOR", desc: "Track model outputs & OOD drift" },
];

export type ExperienceItem = {
  id: string;
  title: string;
  org: string;
  period: string;
  year: string;
  description: string;
  accent: string;
  skills: string[];
  badge?: string;
  verifiedSource: string;
  verificationNote?: string;
};

export const experience: ExperienceItem[] = [
  {
    id: "flyrank",
    title: "AI / ML Intern",
    org: "FlyRank AI (Remote)",
    period: "July 2026 – Present",
    year: "2026",
    description:
      "Working on the ML layer of the product — embeddings, clustering, and intent classification — to power search and recommendation features beyond API-level integration. Collaborating with the product team to translate model outputs into user-facing insights and iterate on model performance.",
    accent: "#F59E0B",
    skills: ["Embeddings", "Clustering", "Intent Classification", "Recommendations"],
    verifiedSource: "Both PDF resumes",
  },
  {
    id: "techfest-iitb",
    title: "College Ambassador",
    org: "Techfest — Indian Institute of Technology (IIT), Bombay",
    period: "Issued May 2026",
    year: "2026",
    description:
      "Recognized as College Ambassador for Techfest, IIT Bombay. Spearheaded campus student outreach, technical event promotion, digital branding, web design, and graphic design initiatives, securing a Certificate of Appreciation with a rank under 1500.",
    accent: "#F97316",
    skills: ["Web Design", "Graphic Design", "Brand Outreach", "Event Coordination"],
    badge: "Rank < 1500 · Certificate of Appreciation",
    verifiedSource: "Existing portfolio data.ts",
    verificationNote:
      "Not currently listed on either PDF resume — verify certificate details before final publication.",
  },
  {
    id: "twidix",
    title: "AI / ML & Business Intelligence Intern",
    org: "Twidix (Remote)",
    period: "April 2026 – July 2026",
    year: "2026",
    description:
      "Built and shipped full-stack AI/ML features for a live production platform, including 8+ consumer-analytics dashboards, predictive insight tools, and workflow automation modules used by 150+ end users. Implemented production data pipelines using REST APIs and Git, lifting key engagement metrics by 15%.",
    accent: "#FBBF24",
    skills: ["Full-Stack AI/ML", "Analytics Dashboards", "REST APIs", "Workflow Automation"],
    verifiedSource: "resume/utsab_sinha.pdf (2-page)",
    verificationNote:
      "Metrics (8+, 150+, 15%) come from newer 2-page resume (older 1-page PDF had placeholders). Confirm exact counts prior to release.",
  },
  {
    id: "bluestock",
    title: "Data Analyst Intern",
    org: "Bluestock Fintech (Remote)",
    period: "April 2026 – May 2026",
    year: "2026",
    description:
      "Analyzed 5+ financial and market datasets to support data-driven decision-making, cutting manual data-cleaning time by 25% through structured exploration and reporting workflows.",
    accent: "#D97706",
    skills: ["Data Analysis", "EDA", "Reporting Workflows", "Financial Datasets"],
    verifiedSource: "Both PDF resumes",
  },
  {
    id: "acehack",
    title: "Event Coordinator — AceHack 4.0 National Hackathon",
    org: "UEM Jaipur",
    period: "2024 – 2025",
    year: "2024–2025",
    description:
      "Led operations for a 500+ participant national hackathon across 12 colleges with a 20-person volunteer team, redesigning logistics workflows to cut wait times by 25%.",
    accent: "#FB923C",
    skills: ["Operations", "Team Leadership", "Logistics Optimization"],
    verifiedSource: "Both PDF resumes",
  },
  {
    id: "pradyog",
    title: "Marketing Executive & Software Developer",
    org: "Pradyog Club — UEM Jaipur",
    period: "2024 – 2025",
    year: "2024–2025",
    description:
      "Organized and promoted 15+ club events and campaigns driving turnout through campus outreach and social media. Built and maintained an event registration and management tool handling 200+ student registrations per event and streamlining check-in.",
    accent: "#10B981",
    skills: ["Event Software", "Web Development", "Outreach", "Operations"],
    verifiedSource: "resume/utsab_sinha.pdf (2-page)",
    verificationNote:
      "Updated from newer 2-page resume (older data.ts listed 'Software Department Member, 2023–2024' for robotics telemetry). Confirm preferred title/dates.",
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "University of Engineering and Management (UEM), Jaipur",
    location: "Jaipur, Rajasthan",
    period: "July 2023 – May 2027",
    score: "CGPA: 8.29 / 10 · SGPA: 8.17 / 10.0",
  },
  {
    degree: "WBCHSE (Class XII)",
    institution: "New Andul H.C. School",
    location: "Howrah, West Bengal",
    period: "2021",
    score: "82.40%",
  },
  {
    degree: "WBBSE (Class X)",
    institution: "New Andul H.C. School",
    location: "Howrah, West Bengal",
    period: "2019",
    score: "77.57%",
  },
];

export type CertificationItem = {
  name: string;
  issuer: string;
  year: string;
  category: "AI, ML & Data" | "Systems, Cloud & Security" | "Software Dev" | "Professional Practice" | "Honors & Virtual Internships";
  verificationNote?: string;
};

export const certifications: CertificationItem[] = [
  {
    name: "Generative AI Fundamentals Specialization",
    issuer: "IBM",
    year: "Verified (Resume)",
    category: "AI, ML & Data",
  },
  {
    name: "Natural Language Processing with Probabilistic Models",
    issuer: "DeepLearning.AI",
    year: "Verified (Resume)",
    category: "AI, ML & Data",
  },
  {
    name: "Introduction to Data Analytics",
    issuer: "IBM",
    year: "Verified (Resume)",
    category: "AI, ML & Data",
  },
  {
    name: "Databases and SQL for Data Science with Python",
    issuer: "IBM",
    year: "Verified (Resume)",
    category: "Systems, Cloud & Security",
  },
  {
    name: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    year: "Verified (Resume)",
    category: "Systems, Cloud & Security",
  },
  {
    name: "Cloud Computing Fundamentals",
    issuer: "University of Pittsburgh",
    year: "Verified (Resume)",
    category: "Systems, Cloud & Security",
  },
  {
    name: "Intro to Operating Systems 2: Memory Management",
    issuer: "Codio",
    year: "Verified (Resume)",
    category: "Systems, Cloud & Security",
  },
  {
    name: "Cyber Security Fundamentals",
    issuer: "University of London",
    year: "Verified (Resume)",
    category: "Systems, Cloud & Security",
  },
  {
    name: "Introduction to Software Engineering",
    issuer: "IBM",
    year: "Verified (Resume)",
    category: "Software Dev",
  },
  {
    name: "Introduction to Object-Oriented Programming with Java",
    issuer: "LearnQuest",
    year: "Verified (Resume)",
    category: "Software Dev",
  },
  {
    name: "Introduction to Java",
    issuer: "LearnQuest",
    year: "Verified (Resume)",
    category: "Software Dev",
  },
  {
    name: "Trees and Graphs: Basics",
    issuer: "University of Colorado Boulder",
    year: "Verified (Resume)",
    category: "Software Dev",
  },
  {
    name: "Agile Project Management",
    issuer: "University of Colorado Boulder",
    year: "Verified (Resume)",
    category: "Professional Practice",
  },
  {
    name: "Certificate of Appreciation — Techfest Ambassador (Rank < 1500)",
    issuer: "Indian Institute of Technology (IIT), Bombay",
    year: "2026",
    category: "Honors & Virtual Internships",
    verificationNote: "Listed in existing portfolio data.ts; not on PDF resumes.",
  },
  {
    name: "Data Analytics Virtual Internship",
    issuer: "Deloitte",
    year: "2024",
    category: "Honors & Virtual Internships",
  },
  {
    name: "Data Science Virtual Internship",
    issuer: "British Airways",
    year: "2024",
    category: "Honors & Virtual Internships",
  },
  {
    name: "Quantitative Research Virtual Internship",
    issuer: "J.P. Morgan",
    year: "2024",
    category: "Honors & Virtual Internships",
  },
  {
    name: "App Development Certification",
    issuer: "EduSkills Foundation",
    year: "2023",
    category: "Honors & Virtual Internships",
  },
];

export const capabilities = [
  {
    category: "NLP & AI",
    items: [
      "VADER",
      "TextBlob",
      "LDA Topic Modelling",
      "Generative AI Fundamentals",
      "Social Media Mining",
    ],
  },
  {
    category: "Machine Learning",
    items: [
      "scikit-learn",
      "PyTorch",
      "OpenCV",
      "SMOTE",
      "GridSearchCV",
      "Random Forest",
      "Gradient Boosting",
    ],
  },
  {
    category: "Data & BI",
    items: ["Pandas", "NumPy", "Tableau", "Streamlit", "Jupyter Notebook", "EDA"],
  },
  {
    category: "Web & Databases",
    items: ["React.js", "Node.js", "TypeScript", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Core CS & Tools",
    items: ["Python", "Java", "C++", "SQL", "DSA", "OS & Networking", "Git", "Docker"],
  },
];
