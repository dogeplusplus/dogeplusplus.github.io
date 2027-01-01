export interface CareerRole {
  company: string;
  role: string;
  duration: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  credential: string;
  duration: string;
}

export interface Publication {
  title: string;
  venue: string;
  year: string;
}

export interface UpstreamContribution {
  repo: string;
  repoUrl: string;
  prCount: number;
  summary: string;
  highlights: string[];
}

export interface FocusArea {
  title: string;
  detail: string;
}

export const profile = {
  name: "Albert Chung",
  handle: "dogeplusplus",
  role: "ML Research Engineer",
  location: "London",
  email: "albertswchung@gmail.com",
  github: "https://github.com/dogeplusplus",
  linkedin: "https://www.linkedin.com/in/albert-chung-a9b549104",
  headline: "ML Research Engineering & GPU Systems",
  bio: "I am Albert, a production-minded ML research engineer. My background combines applied modelling with strong MLOps and infrastructure experience, mostly in the life sciences. I am interested in hard technical problems across the wider technology sector.",
  proofStrip: [
    "NeurIPS MSB '23/'24",
    "MLflow & JAX OSS",
    "100+ GitHub Stars",
  ],
} as const;

export const systemsFocus: FocusArea[] = [
  {
    title: "Distributed Training & Inference",
    detail: "Multi-GPU training and serving pipelines built for throughput and numerical reproducibility.",
  },
  {
    title: "Interruptible Training Pipelines",
    detail: "Fault-tolerant checkpointing and automated recovery across preemptible GPU compute.",
  },
  {
    title: "BioML Foundation Model Optimization",
    detail: "Profiling and performance optimization across pre-training and inference for biological foundation models.",
  },
  {
    title: "GPU Failure & XID Debugging",
    detail: "Root-cause diagnosis of hardware, driver, and collective communication failures, including NVIDIA XID errors.",
  },
];

export const careerRoles: CareerRole[] = [
  {
    company: "Relation Therapeutics",
    role: "Machine Learning Research Engineer",
    duration: "Oct 2026 - Present",
    bullets: [
      "Built distributed training and inference workflows with fault-tolerant, interruptible training pipelines for bioML foundation models.",
      "Optimized pre-training and inference performance for biological foundation models and debugged GPU hardware and driver failures, including NVIDIA XIDs.",
    ],
  },
  {
    company: "AbbVie",
    role: "Machine Learning Engineer",
    duration: "Oct 2024 - Sep 2026",
    bullets: [
      "Architected an internal MLOps platform supporting 2,000+ model training experiments with hyperparameter tracking.",
      "Deployed 50+ prescription forecasting models, owning ETL optimization, drift monitoring, and retraining.",
      "Built an agentic LLM system with tool use for marketing analytics, KPI extraction, and data-question answering.",
      "Cut production issue detection time by one week through scheduled builds and monitoring alerts.",
    ],
  },
  {
    company: "Peptone",
    role: "Machine Learning Research Engineer",
    duration: "Nov 2023 - Sep 2024",
    bullets: [
      "Screened 20M ligands for drug hits with protein language models and GNNs distributed across 40 GPUs on Docker and Kubernetes.",
      "Fine-tuned protein transformers for semantic search over antibody libraries against antigen targets.",
      "Improved biological LLM-chatbot accuracy by 10% with Retrieval-Augmented Generation.",
    ],
  },
  {
    company: "Perspectum",
    role: "Senior Data Scientist",
    duration: "Oct 2021 - Oct 2023",
    bullets: [
      "Scaled organizational MLOps to 100+ models using AWS Batch, ECS, and MLflow.",
      "Automated ML inference infrastructure for over £5m in pharma contracts using AWS Step Functions and Terraform.",
      "Reduced inference time by 50% by running PyTorch model ensembles concurrently with multiprocessing.",
      "Trained large 3D vision models on a single GPU using DeepSpeed, Accelerate, and gradient checkpointing.",
    ],
  },
  {
    company: "ONI (Oxford Nanoimaging)",
    role: "Deep Learning Engineer",
    duration: "Jun 2018 - Jul 2021",
    bullets: [
      "Reduced new-task retraining data by 80% by applying transfer learning to microscopy models.",
      "Decreased microscopy laser power requirements by 20% with self-supervised PyTorch image-denoising models.",
      "Built Python and OpenCV video labelling tools supporting a patent for a biomarker detection assay.",
    ],
  },
  {
    company: "MasonBreese",
    role: "Consultant Data Analyst",
    duration: "Oct 2015 - May 2018",
    bullets: [
      "Built SQL ETL pipelines for 60,000 customers and over £1bn in retail bank assets.",
      "Delivered anti-money-laundering analytics in PowerBI, reducing exposure to millions in potential fines.",
      "Cut mailing costs by 10% through SQL entity matching, duplicate detection, and data cleaning.",
    ],
  },
];

export const publications: Publication[] = [
  {
    title:
      "Improving Inverse Folding models at Protein Stability Prediction without additional Training or Data",
    venue: "NeurIPS MLSB Workshop · ProteinMPNN-DDG (+11%) and ESM-IF-DDG (+5%) zero-shot stability",
    year: "2024",
  },
  {
    title: "Optimizing protein language models with Sentence Transformers",
    venue: "NeurIPS MLSB Workshop · Siamese & triplet fine-tuning for residue and sequence tasks",
    year: "2023",
  },
];

export const upstreamContributions: UpstreamContribution[] = [
  {
    repo: "mlflow/mlflow",
    repoUrl: "https://github.com/mlflow/mlflow/pulls?q=is%3Apr+author%3Adogeplusplus+is%3Amerged",
    prCount: 3,
    summary: "Three merged pull requests across SageMaker deployment, large ONNX serialization, and tracking UI.",
    highlights: [
      "Added AWS SageMaker serverless inference deployment support.",
      "Added external data serialization for ONNX models exceeding 2GB.",
      "Added run description support in experiment tracking.",
    ],
  },
  {
    repo: "jax-ml/jax",
    repoUrl: "https://github.com/jax-ml/jax/pulls?q=is%3Apr+author%3Adogeplusplus+is%3Amerged",
    prCount: 1,
    summary: "Merged pull request adding a core neural network utility to jax.nn.",
    highlights: [
      "Implemented jax.nn.standardize with full axis, mean, variance, and epsilon support.",
    ],
  },
  {
    repo: "WTreyde/virtual_labs (LabForge)",
    repoUrl: "https://github.com/WTreyde/virtual_labs/pulls?q=is%3Apr+author%3Adogeplusplus+is%3Amerged",
    prCount: 24,
    summary: "Collaborative autonomous laboratory digital twin and Monte Carlo verifier with a hosted browser replay demo.",
    highlights: [
      "Contributed 24 merged PRs across XChem replay verification, staffing what-ifs, throughput gates, and benchmark calibration (81% vs 66% LabDesignBench).",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "University of Warwick",
    credential: "MMath, Master of Mathematics (First Class Honours)",
    duration: "Oct 2011 - Jun 2015",
  },
  {
    institution: "Google Cloud Certified",
    credential: "Professional Data Engineer",
    duration: "Jan 2021",
  },
  {
    institution: "Amazon Web Services",
    credential: "Certified Solutions Architect Associate",
    duration: "Mar 2022",
  },
];
