export type ArtifactVisual =
  | { kind: "image"; src: string; alt: string; objectPosition?: string }
  | { kind: "chart-calibration" }
  | { kind: "chart-recovery" }
  | { kind: "chart-rebench" }
  | { kind: "chart-kv" }
  | { kind: "chart-conformal" };

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
}

export interface BenchmarkRow {
  metric: string;
  value: string;
  baseline: string;
  note: string;
}

export interface GalleryFigure {
  src: string;
  alt: string;
  caption: string;
  aspect?: "wide" | "tall" | "standard";
}

export interface FlagshipProject {
  slug: string;
  index: string;
  name: string;
  domain: string;
  bayMeta: string;
  summary: string;
  overview: string;
  highlights: string[];
  tags: string[];
  visual: ArtifactVisual;
  galleryImages: GalleryFigure[];
  benchmarks: BenchmarkRow[];
  liveUrl?: string;
  repoUrl?: string;
  upstreamUrl?: string;
  paperUrl?: string;
  privateRepoNote?: string;
  links: ProjectLink[];
}

export interface SupportingProject {
  name: string;
  domain: string;
  description: string;
  stars?: number;
  tags: string[];
  repoUrl: string;
  articleUrl?: string;
}

export const rebenchModelRuns = [
  {
    id: "qwen-0.5b",
    label: "Qwen2.5-Coder-0.5B-4bit",
    shortLabel: "0.5B-4bit",
    meanScorePct: 7.5,
    meanLatencyS: 1.34,
    totalLatencyS: 26.77,
    tasks: 20,
    pareto: true,
  },
  {
    id: "qwen-1.5b",
    label: "Qwen2.5-Coder-1.5B-4bit",
    shortLabel: "1.5B-4bit",
    meanScorePct: 22.5,
    meanLatencyS: 1.46,
    totalLatencyS: 29.15,
    tasks: 20,
    pareto: true,
  },
  {
    id: "qwen-3b",
    label: "Qwen2.5-Coder-3B-4bit",
    shortLabel: "3B-4bit",
    meanScorePct: 15.0,
    meanLatencyS: 2.86,
    totalLatencyS: 57.3,
    tasks: 20,
    pareto: false,
  },
] as const;

export const flagshipProjects: FlagshipProject[] = [
  {
    slug: "rebench",
    index: "01",
    name: "research-engineer-bench",
    domain: "ML systems & GPU eval suite",
    bayMeta: "264 Offline Tests · Interactive Report",
    summary:
      "Local-first, deployment-aware evaluation suite and web studio for AI research engineering assistants. Evaluates full deployed variants across offline CPU, Apple Silicon Metal GPU (MLX), long-horizon container, and NVIDIA CUDA benchmarks.",
    overview:
      "research-engineer-bench measures real ML engineering performance under concrete deployment constraints: checkpoint, quantization, inference engine, agent loop, and tool budget. Built with zero runtime dependencies in core Python and SQLite, it includes 264 offline unit tests, 15 Apple Silicon Metal GPU kernel tasks (mlx-metal), 12 deployment performance tasks (ai-perf-eng), and air-gapped Docker and Modal CUDA sandboxes, emitting standalone offline HTML reports with Pareto frontiers and zoomable SVG execution flamegraphs.",
    highlights: [
      "Zero-dependency Python core and SQLite storage backed by 264 offline unit tests across 66 commits.",
      "Includes mlx-metal (15 Apple Silicon MSL GPU kernel tasks graded on numerical accuracy and Metal speedup) and ai-perf-eng (12 deployment tasks).",
      "Generates standalone interactive HTML reports with 4-pillar ReBench Index leaderboards, latency-accuracy Pareto charts, and per-stage SVG flamegraphs.",
      "Sanitized 3-model lab-systems-20 comparison report runs directly in the browser on this site.",
    ],
    tags: ["Python", "ML Evals", "Metal / MLX", "CUDA Perf", "Flamegraphs", "SQLite"],
    visual: { kind: "chart-rebench" },
    galleryImages: [],
    benchmarks: [
      {
        metric: "Offline unit test suite",
        value: "264 tests",
        baseline: "Zero runtime core deps",
        note: "Deterministic offline verification across 66 commits",
      },
      {
        metric: "Apple Silicon Metal GPU suite",
        value: "15 MSL tasks",
        baseline: "mlx-metal track",
        note: "Graded on numerical accuracy and real Metal kernel speedup",
      },
      {
        metric: "lab-systems-20 best variant",
        value: "22.5% @ 1.46s",
        baseline: "0.5B: 7.5% · 3B: 15.0%",
        note: "Qwen2.5-Coder-1.5B-4bit Pareto optimal on 20 systems tasks",
      },
      {
        metric: "Deployment performance track",
        value: "12 tasks",
        baseline: "ai-perf-eng + re-horizon",
        note: "Covers KV-cache serving, DDP throughput, and training forensics",
      },
    ],
    liveUrl: "/benchmarks/rebench/",
    repoUrl: "https://github.com/dogeplusplus/research-engineer-bench",
    links: [
      {
        label: "Open Interactive Report",
        href: "/benchmarks/rebench/",
        primary: true,
      },
      {
        label: "View GitHub Repository",
        href: "https://github.com/dogeplusplus/research-engineer-bench",
        external: true,
      },
      {
        label: "Standalone HTML File",
        href: "/artifacts/rebench-report.html",
        external: true,
      },
    ],
  },
  {
    slug: "rice-paddy",
    index: "02",
    name: "rice-paddy",
    domain: "Autonomous agent orchestrator",
    bayMeta: "v0.1.0 Release · Worktree Pipeline",
    summary:
      "Autonomous, budget-aware, deterministically verified coding pipeline for local CLI agents. Isolates every task in an ephemeral Git worktree, gates merges with zero-LLM checks and a blind reviewer, and visualizes live progress as a 60fps Three.js rice paddy.",
    overview:
      "rice-paddy coordinates local coding CLIs (claude, codex, pi, opencode, and agy) through a six-stage pipeline: Scout proposes prioritized backlog tasks, Implementer builds inside an ephemeral git worktree under a token budget, Conflict Resolver rebases against the latest base branch, Verifier runs deterministic build and test checks with a monotonic test-count floor and protected-path guards, Blind Judge audits raw diffs in a fresh read-only session, and Merge Queue lands small safe diffs or opens GitHub pull requests. SQLite rolling-window quotas throttle spend and host RAM automatically, packaged as a macOS DMG and Linux desktop release under Apache 2.0.",
    highlights: [
      "Six-stage isolated Git worktree pipeline (Scout, Implementer, Conflict Resolver, zero-LLM Verifier, Blind Judge, Merge Queue) with optional macOS sandbox-exec write confinement.",
      "Deterministic verification blocks edits to protected paths (.github/workflows/**, .env*, .rice-paddy/**) and enforces a monotonic passing test-count floor.",
      "SQLite rolling-window token and RAM throttling shifts first attempts to an economy model at 80% quota and scales parallelism down at 85% host memory.",
      "60fps Three.js workspace mapping repositories across five procedural 3D terrains and three art styles (Sunlit Painterly, Ukiyo-e Ink & Gold, Kyoto Ceramic Diorama), shipped as Rice Paddy v0.1.0.",
    ],
    tags: ["Python", "SQLite", "Three.js", "Git Worktrees", "CLI Agents", "Apache 2.0"],
    visual: {
      kind: "image",
      src: "/images/projects/rice-paddy-hero.png",
      alt: "Rice Paddy 60fps 3D workspace displaying terraced paddies, Scout-Bot, Plant-Bot, Inspect-Bot, Owl-Judge, and live quota telemetry",
      objectPosition: "56% 45%",
    },
    galleryImages: [
      {
        src: "/images/projects/rice-paddy-hero.png",
        alt: "Rice Paddy 3D workspace with terraced paddies, live agent crew panel, and task cards",
        caption: "Live 60fps Three.js workspace rendering active worktree agents, protected test-floor status, and rolling RAM and quota gauges.",
        aspect: "wide",
      },
      {
        src: "/images/projects/rice-paddy-board.png",
        alt: "Rice Paddy Task Board showing Queued, Active, Review, Failed, and Shipped columns",
        caption: "Task Board view tracking queued, active, blind-review, and shipped worktree tasks with automatic PR routing.",
        aspect: "wide",
      },
    ],
    benchmarks: [
      {
        metric: "Verification pipeline",
        value: "6 isolated stages",
        baseline: "Unchecked agent loops",
        note: "Scout, worktree Implementer, Conflict Resolver, zero-LLM Verifier, Blind Judge, Merge Queue",
      },
      {
        metric: "Supported coding CLIs",
        value: "5 local runners",
        baseline: "Single-vendor lock-in",
        note: "claude, codex, pi, opencode, and agy behind one repo-agnostic queue",
      },
      {
        metric: "Quota and memory guardrails",
        value: "80% token · 85% RAM",
        baseline: "Unbounded loops",
        note: "Automatic economy-model fallback and worker throttling via SQLite WAL",
      },
      {
        metric: "Distribution & license",
        value: "v0.1.0 · Apache 2.0",
        baseline: "Source-only scripts",
        note: "macOS DMG desktop release and one-line Linux WebKitGTK installer",
      },
    ],
    liveUrl: "https://github.com/dogeplusplus/rice-paddy/releases/latest",
    repoUrl: "https://github.com/dogeplusplus/rice-paddy",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/dogeplusplus/rice-paddy",
        external: true,
        primary: true,
      },
      {
        label: "Download v0.1.0 Release",
        href: "https://github.com/dogeplusplus/rice-paddy/releases/latest",
        external: true,
      },
    ],
  },
  {
    slug: "duo-laguna",
    index: "03",
    name: "duo-laguna-adapter",
    domain: "Mixed-precision KV-cache policy",
    bayMeta: "53% KV Cache Reduction · Gated Attention",
    summary:
      "Poolside Laguna Research Hackathon submission with Cameron Wheeler. Adapted DuoAttention to Laguna's gated attention architecture for a learned mixed-precision KV-cache policy cutting cache memory by up to 53%.",
    overview:
      "Built during the Poolside Laguna Research Hackathon alongside Cameron Wheeler, duo-laguna-adapter separates retrieval attention heads from streaming heads inside Laguna's gated attention blocks. Learned head importance gates assign full-precision long-range KV storage only to critical retrieval heads while compressing streaming heads, cutting KV-cache memory by up to 53%.",
    highlights: [
      "Adapted DuoAttention head-importance optimization to Poolside Laguna's gated attention architecture.",
      "Learned per-head mixed-precision KV-cache policy reduces KV-cache memory footprint by up to 53%.",
      "Published adapter weights on Hugging Face alongside the open-source training and inference fork on GitHub.",
      "Co-authored with Cameron Wheeler for the Poolside Laguna Research Hackathon.",
    ],
    tags: ["PyTorch", "KV Cache", "Gated Attention", "Quantization", "LLM Inference"],
    visual: { kind: "chart-kv" },
    galleryImages: [],
    benchmarks: [
      {
        metric: "KV-cache size reduction",
        value: "Up to 53%",
        baseline: "Full dense KV cache",
        note: "Learned mixed-precision retrieval vs streaming head policy",
      },
      {
        metric: "Target architecture",
        value: "Laguna gated attention",
        baseline: "Standard MHA / GQA",
        note: "Adapted DuoAttention optimization to gated attention blocks",
      },
      {
        metric: "Published artifacts",
        value: "HF Adapter + GitHub Fork",
        baseline: "Poolside Laguna Hackathon",
        note: "Co-authored with Cameron Wheeler",
      },
    ],
    liveUrl: "https://huggingface.co/poolside-laguna-hackathon/duo-laguna-adapter",
    repoUrl: "https://github.com/dogeplusplus/duo-attention",
    links: [
      {
        label: "View Hugging Face Adapter",
        href: "https://huggingface.co/poolside-laguna-hackathon/duo-laguna-adapter",
        external: true,
        primary: true,
      },
      {
        label: "View GitHub Fork",
        href: "https://github.com/dogeplusplus/duo-attention",
        external: true,
      },
    ],
  },
  {
    slug: "cat-alan",
    index: "04",
    name: "cat-alan",
    domain: "Raw-waveform audio ML",
    bayMeta: "24 Stars · PyTorch M5 CNN",
    summary:
      "End-to-end raw-waveform audio classification of domestic cat vocalizations across 10 behavioral intents using a PyTorch implementation of the M5 convolutional architecture and Streamlit inference UI.",
    overview:
      "cat-alan trains directly on 1D raw audio waveforms rather than hand-engineered spectrograms, implementing the M5 very deep convolutional architecture in PyTorch to classify domestic cat sounds across 10 behavioral classes (Warning, Angry, Defence, Fighting, Happy, Hunting, Mating, Mother Call, Paining, Resting). Data augmentation applies time stretching, pitch shifting, and Gaussian noise, paired with DVC data versioning and a Streamlit app for live audio and video clip inference.",
    highlights: [
      "10-class raw-waveform classification using the PyTorch M5 1D CNN architecture.",
      "Audio augmentation pipeline combining time stretching, pitch shifting, and Gaussian noise.",
      "Includes reproducible DVC pipeline configuration, unit tests, and an interactive Streamlit inference interface.",
      "24 GitHub stars from the open-source ML community.",
    ],
    tags: ["PyTorch", "1D CNN", "Raw Audio", "DVC", "Streamlit"],
    visual: {
      kind: "image",
      src: "/images/projects/cat-alan-demo.png",
      alt: "cat-alan Streamlit interface displaying 10-intent probability bars alongside a classified cat audio clip",
      objectPosition: "62% 52%",
    },
    galleryImages: [
      {
        src: "/images/projects/cat-alan-demo.png",
        alt: "cat-alan Streamlit app predicting domestic cat vocalization intent probabilities",
        caption: "Interactive Streamlit inference interface displaying predicted probabilities across 10 vocalization intents from uploaded audio or video clips.",
        aspect: "wide",
      },
    ],
    benchmarks: [
      {
        metric: "Model architecture",
        value: "PyTorch M5 1D CNN",
        baseline: "Spectrogram pipelines",
        note: "Operates directly on raw 1D audio waveforms",
      },
      {
        metric: "Classification targets",
        value: "10 vocalization intents",
        baseline: "Pandeya et al. dataset",
        note: "Warning, Angry, Defence, Fighting, Happy, Hunting, Mating, Mother Call, Paining, Resting",
      },
      {
        metric: "Audio augmentations",
        value: "3 waveform transforms",
        baseline: "Unaugmented audio",
        note: "Time stretching, pitch shifting, and Gaussian noise injection",
      },
      {
        metric: "Community adoption",
        value: "24 GitHub stars",
        baseline: "Public repository",
        note: "Includes DVC configuration and interactive Streamlit app",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/cat-alan",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/dogeplusplus/cat-alan",
        external: true,
        primary: true,
      },
    ],
  },
  {
    slug: "flashcua",
    index: "05",
    name: "FlashCUA Local",
    domain: "Local Apple Silicon fork",
    bayMeta: "Fork · 7.2px to 1.1px · 60ms MLX",
    summary:
      "Local macOS and Apple Silicon fork of CMU's FlashCUA (33 commits ahead). Eliminates cloud GPU and Modal dependencies with native SwiftUI, Parakeet MLX voice ASR, calibrated pointer targeting, and Background mode.",
    overview:
      "Forked from Pranjal2041/flashcua and extended across 33 commits (+3,150 / -164 lines), FlashCUA Local removes Modal, vLLM, PyTorch, and CUDA dependencies so real-time VLM computer use runs locally on Apple Silicon. The fork adds a self-contained FlashCUA.app in SwiftUI and AppKit, an OpenAI-compatible local bridge for oMLX, LM Studio, Ollama, and llama.cpp, immutable KV-cache prefix compaction for fast local TTFT, coordinate calibration cutting pointer error from 7.2px to 1.1px, and AXPress Background mode with instant physical-mouse yield.",
    highlights: [
      "33 commits ahead of upstream (+3,150 / -164 lines across 19 files) delivering a zero-cloud Apple Silicon fork.",
      "Calibrated Qwen4 coordinate mapping reduced targeting error from 7.2px to 1.1px.",
      "Integrated Parakeet MLX local voice ASR (~60ms latency) and immutable KV-cache prefix compaction.",
      "Built multi-app Background mode (AXPress with cursor snap-back), instant mouse takeover yield, and a click-through Thinking Drawer excluded from ScreenCaptureKit.",
    ],
    tags: ["Apple Silicon", "MLX", "SwiftUI", "VLM Agents", "Fork Contribution"],
    visual: { kind: "chart-calibration" },
    galleryImages: [
      {
        src: "/images/projects/flashcua-overview.png",
        alt: "FlashCUA Local architecture and macOS desktop overlay overview",
        caption: "End-to-end local macOS architecture connecting FlashCUA.app, QUIC transport, local_server.py, and Apple Silicon oMLX inference.",
        aspect: "wide",
      },
      {
        src: "/images/projects/flashcua-drawer.png",
        alt: "FlashCUA click-through Thinking Drawer showing live step telemetry and execution state",
        caption: "Click-through Thinking Drawer excluded from ScreenCaptureKit captures while displaying real-time turn latency and KV-cache prefix status.",
        aspect: "tall",
      },
    ],
    benchmarks: [
      {
        metric: "Coordinate targeting error",
        value: "1.1px",
        baseline: "7.2px uncalibrated",
        note: "6.5x reduction in pointer placement error on macOS Retina displays",
      },
      {
        metric: "Local voice ASR latency",
        value: "~60ms",
        baseline: "Cloud speech API",
        note: "On-device Parakeet MLX speech recognition",
      },
      {
        metric: "Fork engineering delta",
        value: "33 commits",
        baseline: "+3,150 / -164 lines",
        note: "Built atop upstream Pranjal2041/flashcua across 19 files",
      },
      {
        metric: "Cloud runtime dependencies",
        value: "0 required",
        baseline: "Modal + vLLM + CUDA",
        note: "Runs locally via oMLX, LM Studio, Ollama, or llama.cpp",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/FlashCUA",
    upstreamUrl: "https://github.com/Pranjal2041/flashcua",
    links: [
      {
        label: "View Fork Repository",
        href: "https://github.com/dogeplusplus/FlashCUA",
        external: true,
        primary: true,
      },
      {
        label: "Upstream FlashCUA",
        href: "https://github.com/Pranjal2041/flashcua",
        external: true,
      },
    ],
  },
  {
    slug: "thriftattention",
    index: "06",
    name: "ThriftAttention",
    domain: "SM80 CUDA kernel fork",
    bayMeta: "Fork · 97.6% Recovery · SM80 CUDA",
    summary:
      "SM80 quantized CUDA attention kernels contributed on top of ThriftAttention (arXiv:2605.23081) for selective mixed-precision FP4 long-context inference across 131k token benchmarks.",
    overview:
      "ThriftAttention recovers nearly full FP16 long-context quality while keeping most attention computation in FP4 precision. On this public fork of joesharratt1229/ThriftAttention, Albert implemented SM80 quantized CUDA attention kernels using warp-level shfl_down_sync reductions, automatic CUDA architecture selection, and non-causal uneven-length correctness tests so the kernels build and validate cleanly on Ampere GPUs alongside SM120.",
    highlights: [
      "Implemented SM80 quantized CUDA attention kernels with warp-level shfl_down_sync reductions.",
      "Added automatic CUDA architecture selection and randomized integer correctness tests for uneven sequence lengths.",
      "Selective Top-k 10% mixed-precision policy reaches 97.6% average recovery (0.458 vs 0.469 FP16) across Helmet, Ruler, and LongBench-V1.",
    ],
    tags: ["CUDA", "SM80", "FP4 Quantization", "Long Context", "Fork Contribution"],
    visual: { kind: "chart-recovery" },
    galleryImages: [
      {
        src: "/images/projects/thriftattention-pareto.png",
        alt: "ThriftAttention Pareto frontier plot of NLL recovery versus inference efficiency at 131k context length",
        caption: "Pareto frontier of NLL recovery versus inference efficiency at 131k context length from ThriftAttention (arXiv:2605.23081).",
        aspect: "wide",
      },
    ],
    benchmarks: [
      {
        metric: "Top-k = 10% average score",
        value: "0.458 (97.6%)",
        baseline: "FP16: 0.469 (100%)",
        note: "Mean across Qwen3-8B, Ministral3-8B, Llama3-8B on Helmet, Ruler, LongBench-V1",
      },
      {
        metric: "Top-k = 5% average score",
        value: "0.452 (94.2%)",
        baseline: "Pure FP4: 0.247 (0.0%)",
        note: "High recovery while keeping 95% of attention in low precision",
      },
      {
        metric: "Top-k = 25% average score",
        value: "0.459 (96.5%)",
        baseline: "FP16: 0.469 (100%)",
        note: "Evaluated up to 131,072-token context length",
      },
      {
        metric: "SM80 kernel support",
        value: "shfl_down_sync + auto-arch",
        baseline: "SM120-only upstream",
        note: "Dense INT8 and packed INT4 CUDA extensions validated on uneven lengths",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/ThriftAttention",
    paperUrl: "https://arxiv.org/abs/2605.23081",
    links: [
      {
        label: "View CUDA Fork",
        href: "https://github.com/dogeplusplus/ThriftAttention",
        external: true,
        primary: true,
      },
      {
        label: "Read Paper (arXiv)",
        href: "https://arxiv.org/abs/2605.23081",
        external: true,
      },
    ],
  },
  {
    slug: "logd-predictor",
    index: "07",
    name: "logd-predictor",
    domain: "Molecular uncertainty ML",
    bayMeta: "ChEMBL logD · Conformal Uncertainty",
    summary:
      "End-to-end pipeline predicting aqueous lipophilicity (logD at pH 7.4) from SMILES strings with AttentiveFP and GCN models, MC Dropout epistemic uncertainty, split conformal intervals, and TDC benchmark evaluation.",
    overview:
      "logd-predictor builds scaffold-stratified training splits directly from experimental ChEMBL SQLite measurements and trains molecular graph neural networks (AttentiveFP, GCN) and tree baselines with Hydra configuration, Optuna TPE hyperparameter sweeps, MLflow tracking, and a live Textual TUI. At inference time it produces both MC Dropout epistemic standard deviations and distribution-free split conformal prediction intervals, evaluated against the TDC Lipophilicity_AstraZeneca benchmark.",
    highlights: [
      "Automated ChEMBL SQLite extraction, deduplication, and scaffold-stratified dataset splits.",
      "Pluggable AttentiveFP, GCN, and Random Forest models with MolGraphConv, circular, and RDKit featurizers.",
      "Dual uncertainty quantification pairing 100-pass MC Dropout epistemic std with guaranteed-coverage split conformal intervals.",
      "Evaluates trained checkpoints against the public TDC Lipophilicity_AstraZeneca benchmark.",
    ],
    tags: ["PyTorch", "GNN", "Conformal Prediction", "ChEMBL", "Hydra", "MLflow"],
    visual: { kind: "chart-conformal" },
    galleryImages: [],
    benchmarks: [
      {
        metric: "Model families",
        value: "AttentiveFP, GCN, RF",
        baseline: "Hydra + Optuna TPE",
        note: "20-trial hyperparameter sweeps with MLflow checkpointing",
      },
      {
        metric: "Uncertainty outputs",
        value: "MC Dropout + Split Conformal",
        baseline: "Point estimates only",
        note: "Epistemic std plus calibrated 90% coverage intervals",
      },
      {
        metric: "Data & split hygiene",
        value: "Scaffold-stratified ChEMBL",
        baseline: "Random splits",
        note: "Prevents analog leakage across train, validation, and test",
      },
      {
        metric: "External benchmark",
        value: "TDC Lipophilicity_AZ",
        baseline: "OpenADMET evaluation",
        note: "Automated TDC benchmark evaluation script",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/logd-predictor",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/dogeplusplus/logd-predictor",
        external: true,
        primary: true,
      },
    ],
  },
];

export const supportingProjects: SupportingProject[] = [
  {
    name: "sam-at-home",
    domain: "Computer vision",
    description:
      "Gradio interface for running Meta AI's Segment Anything (SAM) locally with promptable keypoint and bounding-box segmentation.",
    stars: 65,
    tags: ["PyTorch", "SAM", "Gradio"],
    repoUrl: "https://github.com/dogeplusplus/sam-at-home",
  },
  {
    name: "bio-agents-mcp",
    domain: "Life science tooling",
    description:
      "MCP servers exposing Protein Data Bank and ChEMBL databases to AI agents with a local Ollama and Chainlit testing client.",
    stars: 12,
    tags: ["Python", "MCP", "PDB", "ChEMBL"],
    repoUrl: "https://github.com/dogeplusplus/bio-agents-mcp",
  },
  {
    name: "group-unet",
    domain: "Equivariant vision",
    description:
      "Rotation-equivariant Group Convolution U-Net study on butterfly segmentation with tracked W&B comparisons and technical write-up.",
    stars: 2,
    tags: ["PyTorch", "Group Theory", "W&B"],
    repoUrl: "https://github.com/dogeplusplus/group-unet",
    articleUrl: "/writing/equivariance-properties-in-machine-learning/",
  },
  {
    name: "jax-model-train-utils",
    domain: "Training diagnostics",
    description:
      "Experimental JAX and Grain utility for detecting NaNs, Infs, and gradient spikes early to halt failing neural network training runs.",
    tags: ["JAX", "Grain", "Training Stability"],
    repoUrl: "https://github.com/dogeplusplus/jax-model-train-utils",
  },
  {
    name: "flax-u2net",
    domain: "Model implementation",
    description:
      "From-scratch JAX and Flax implementation of U2-Net for salient object detection.",
    stars: 3,
    tags: ["JAX", "Flax", "Vision"],
    repoUrl: "https://github.com/dogeplusplus/flax-u2net",
  },
  {
    name: "diffusion-mri",
    domain: "Medical imaging",
    description:
      "PyTorch diffusion model trained for synthetic MRI image generation.",
    stars: 3,
    tags: ["PyTorch", "Diffusion", "Medical Imaging"],
    repoUrl: "https://github.com/dogeplusplus/diffusion-mri",
  },
];

export const heroBayProjects = flagshipProjects.slice(0, 4);
