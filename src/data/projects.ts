export type ArtifactVisual =
  | { kind: "image"; src: string; alt: string; objectPosition?: string }
  | { kind: "chart-calibration" }
  | { kind: "chart-recovery" }
  | { kind: "chart-rebench" }
  | { kind: "chart-kv" };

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
    slug: "labforge",
    index: "01",
    name: "LabForge",
    domain: "Autonomous lab digital twin",
    bayMeta: "24 PRs · Live Replay",
    summary:
      "Digital twin and Monte Carlo verifier for autonomous chemistry and biology labs. Plans equipment layouts, validates throughput under realistic resource contention, and replays full execution traces in the browser.",
    overview:
      "LabForge models automated experimental workflows before hardware is purchased. Albert contributed 24 merged pull requests across the simulation kernel, verification runner, and interactive replay viewer. Designs are evaluated against published laboratory bottlenecks and out-of-sample capital cost bands before entering physical buildout.",
    highlights: [
      "24 merged pull requests covering simulation throughput modeling, verification scoring, and replay inspection.",
      "Matches 4 of 4 published laboratory bottlenecks and lands inside 9 of 12 blind out-of-sample cost bands.",
      "Prioritisation scheduling cuts makespan from 49.8h to 43.9h across 30 of 30 Monte Carlo runs.",
      "Public browser-based replay demo at wtreyde.github.io/virtual_labs/ lets reviewers inspect live lab runs directly.",
    ],
    tags: ["Python", "Digital Twin", "Monte Carlo", "Autonomous Labs", "Simulation"],
    visual: {
      kind: "image",
      src: "/images/projects/labforge-architecture.png",
      alt: "LabForge digital twin architecture linking planner, layout engine, Monte Carlo simulator, and verifier",
      objectPosition: "50% 42%",
    },
    galleryImages: [
      {
        src: "/images/projects/labforge-replay.png",
        alt: "LabForge XChem replay viewport with equipment floorplan and live throughput panel",
        caption: "Live replay of an XChem fragment-screening lab run with 410.7 crystals/day planned median throughput and bottleneck telemetry.",
        aspect: "wide",
      },
      {
        src: "/images/projects/labforge-architecture.png",
        alt: "LabForge architecture diagram linking planner, digital twin verifier, and case studies",
        caption: "System architecture pairing autonomous lab planning with Monte Carlo verification and blind cost validation.",
        aspect: "standard",
      },
    ],
    benchmarks: [
      {
        metric: "LabDesignBench pass rate",
        value: "81%",
        baseline: "66%",
        note: "Verified planner + digital twin vs unverified baseline",
      },
      {
        metric: "Calibration Brier score",
        value: "0.048",
        baseline: "0.192",
        note: "Lower is better; 4x reduction in calibration error",
      },
      {
        metric: "Published bottleneck match",
        value: "4 / 4",
        baseline: "Published ground truth",
        note: "Exact match against real autonomous lab case studies",
      },
      {
        metric: "Blind out-of-sample cost band",
        value: "9 / 12",
        baseline: "Blind equipment quotes",
        note: "Capital cost estimates validated without fitting",
      },
      {
        metric: "Prioritisation makespan",
        value: "43.9h",
        baseline: "49.8h",
        note: "Wins in 30 / 30 Monte Carlo runs",
      },
      {
        metric: "Albert's merged PRs",
        value: "24 PRs",
        baseline: "WTreyde/virtual_labs",
        note: "Merged into public upstream repository",
      },
    ],
    liveUrl: "https://wtreyde.github.io/virtual_labs/",
    repoUrl: "https://github.com/WTreyde/virtual_labs",
    links: [
      {
        label: "Launch LabForge Replay",
        href: "https://wtreyde.github.io/virtual_labs/",
        external: true,
        primary: true,
      },
      {
        label: "View Repository",
        href: "https://github.com/WTreyde/virtual_labs",
        external: true,
      },
    ],
  },
  {
    slug: "flashcua",
    index: "02",
    name: "FlashCUA Local",
    domain: "Apple Silicon VLM computer use",
    bayMeta: "7.2px to 1.1px · 60ms Parakeet MLX",
    summary:
      "Full local macOS and Apple Silicon port of real-time VLM computer use. Eliminates cloud GPU and Modal dependencies with native SwiftUI, Parakeet MLX voice ASR, calibrated pointer targeting, and Background mode.",
    overview:
      "Built as a 33-commit fork (+3,150 / -164 lines) of Pranjal2041/flashcua, FlashCUA Local runs real-time vision-language desktop automation completely on Apple Silicon. It pairs a native macOS app (SwiftUI + ScreenCaptureKit) with a local Python server, Parakeet MLX speech recognition at ~60ms latency, immutable KV-cache prefix compaction for fast multi-turn loops, and non-disruptive Background mode.",
    highlights: [
      "33 commits ahead of upstream (+3,150 / -164 lines) with zero Modal or CUDA dependencies.",
      "Coordinate calibration cuts pointer targeting error from 7.2px to 1.1px across native Retina displays.",
      "Local Parakeet MLX speech-to-text delivers ~60ms transcription latency with smart pause endpointing.",
      "Background mode uses macOS AXPress and cursor snap-back with instant mouse yield when the user moves the pointer.",
      "Immutable KV-cache prefix compaction keeps multi-turn VLM inference latency low on local oMLX / OpenAI-compatible backends.",
    ],
    tags: ["Apple Silicon", "MLX", "SwiftUI", "VLM Agents", "macOS Accessibility"],
    visual: { kind: "chart-calibration" },
    galleryImages: [
      {
        src: "/images/projects/flashcua-overview.png",
        alt: "FlashCUA.app local macOS interface showing floating pill, menu bar controls, local architecture, and server log",
        caption: "FlashCUA.app running 100% locally on Apple Silicon with Parakeet MLX ASR and oMLX VLM backend.",
        aspect: "wide",
      },
      {
        src: "/images/projects/flashcua-drawer.png",
        alt: "FlashCUA thinking drawer showing live action trace, latency per turn, and reasoning output",
        caption: "Live reasoning drawer inspecting per-turn TTFT, action execution, and step telemetry.",
        aspect: "wide",
      },
    ],
    benchmarks: [
      {
        metric: "Coordinate calibration error",
        value: "1.1 px",
        baseline: "7.2 px",
        note: "Measured Retina display click accuracy after calibration",
      },
      {
        metric: "Local voice ASR latency",
        value: "~60 ms",
        baseline: "Cloud ASR round-trip",
        note: "On-device Parakeet MLX with smart clause endpointing",
      },
      {
        metric: "Fork engineering delta",
        value: "33 commits",
        baseline: "+3,150 / -164 lines",
        note: "Ahead of Pranjal2041/flashcua upstream",
      },
      {
        metric: "Cloud runtime dependencies",
        value: "0",
        baseline: "Modal + CUDA GPU",
        note: "Runs locally via oMLX, LM Studio, Ollama, or llama.cpp",
      },
      {
        metric: "User control latency",
        value: "Instant yield",
        baseline: "Cursor hijack",
        note: "Background mode uses AXPress + cursor snap-back",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/FlashCUA",
    upstreamUrl: "https://github.com/Pranjal2041/flashcua",
    links: [
      {
        label: "View FlashCUA Fork",
        href: "https://github.com/dogeplusplus/FlashCUA",
        external: true,
        primary: true,
      },
      {
        label: "Upstream Repository",
        href: "https://github.com/Pranjal2041/flashcua",
        external: true,
      },
    ],
  },
  {
    slug: "thriftattention",
    index: "03",
    name: "ThriftAttention",
    domain: "SM80 quantized CUDA kernels",
    bayMeta: "97.6% Recovery · SM80 CUDA",
    summary:
      "SM80 quantized CUDA attention kernels for selective mixed-precision FP4 long-context inference. Recovers 97.6% of the FP16 quality gap at Top-k 10% across 131k token benchmarks.",
    overview:
      "Forked from joesharratt1229/ThriftAttention, this work implements SM80 CUDA quantized attention kernels with warp-level shfl_down_sync reductions, automatic GPU architecture detection in the build pipeline, and uneven sequence length verification tests. Selective mixed-precision routing preserves long-context retrieval accuracy while retaining FP4 throughput gains.",
    highlights: [
      "Authored SM80 quantized CUDA attention kernels using warp-level shfl_down_sync reductions.",
      "Added auto-arch CUDA build configuration and uneven-length sequence correctness tests.",
      "Evaluated across 131k context length on Helmet, Ruler, and LongBench-V1 benchmarks (arXiv:2605.23081).",
      "Recovers 97.6% of the FP16 quality gap at Top-k 10% budget (0.458 vs 0.469 FP16 and 0.247 FP4).",
    ],
    tags: ["CUDA", "SM80", "FP4 Quantization", "Long Context", "PyTorch"],
    visual: { kind: "chart-recovery" },
    galleryImages: [
      {
        src: "/images/projects/thriftattention-pareto.png",
        alt: "ThriftAttention Pareto frontier plotting FP16 quality gap recovered against end-to-end speedup over FlashAttention-2",
        caption: "Quality-speedup Pareto curve from FP4 (SageAttention3) through ThriftAttention Top-k budgets to FlashAttention-2 FP16.",
        aspect: "standard",
      },
    ],
    benchmarks: [
      {
        metric: "FP4 baseline (Table 1)",
        value: "0.247",
        baseline: "0.0% recovery",
        note: "131k context avg across Helmet, Ruler, LongBench-V1",
      },
      {
        metric: "Top-k 5% budget",
        value: "0.452",
        baseline: "94.2% recovery",
        note: "Selective mixed-precision routing on top 5% tokens",
      },
      {
        metric: "Top-k 10% budget",
        value: "0.458",
        baseline: "97.6% recovery",
        note: "Operating sweet spot for quality vs E2E speedup",
      },
      {
        metric: "Top-k 25% budget",
        value: "0.459",
        baseline: "96.5% recovery",
        note: "Near-FP16 fidelity across long-context suites",
      },
      {
        metric: "FP16 reference (FlashAttention-2)",
        value: "0.469",
        baseline: "100.0% reference",
        note: "Full precision benchmark ceiling",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/ThriftAttention",
    paperUrl: "https://arxiv.org/abs/2605.23081",
    links: [
      {
        label: "View CUDA Kernels",
        href: "https://github.com/dogeplusplus/ThriftAttention",
        external: true,
        primary: true,
      },
      {
        label: "Read Paper (arXiv:2605.23081)",
        href: "https://arxiv.org/abs/2605.23081",
        external: true,
      },
    ],
  },
  {
    slug: "gradient-atlas",
    index: "04",
    name: "Gradient Atlas",
    domain: "DEM optimizer cartography",
    bayMeta: "Topographic DEM · 6 Optimizers",
    summary:
      "MIT-licensed scientific visualization engine that runs six numerical optimizers over real-world AWS Terrarium Digital Elevation Model tiles and renders print-grade topographic descent plates.",
    overview:
      "Gradient Atlas turns real Earth topography into a laboratory for optimization dynamics. Built with a zero-dependency Python core and an interactive local web studio across 34 commits, it simulates SGD, Momentum, Nesterov Accelerated Gradient, AdaGrad, RMSProp, and Adam over 20 featured global terrains including Ngorongoro Crater.",
    highlights: [
      "Zero-dependency Python core paired with an interactive local web studio for parameter exploration.",
      "Integrates six optimizers: SGD, Momentum, NAG, AdaGrad, RMSProp, and Adam on normalized DEM gradients.",
      "Fetches real elevation geometry from AWS Terrarium DEM tiles across 20 curated global terrains.",
      "Exports vector SVG and high-resolution raster cartographic plates under an MIT license (34 commits).",
    ],
    tags: ["Python", "Optimization", "DEM Cartography", "Scientific Visualization", "MIT"],
    visual: {
      kind: "image",
      src: "/images/projects/gradient-atlas-ngorongoro.png",
      alt: "Gradient Atlas sculpted topographic contour rendering of Ngorongoro Crater showing six optimizer trajectories",
      objectPosition: "50% 35%",
    },
    galleryImages: [
      {
        src: "/images/projects/gradient-atlas-ngorongoro.png",
        alt: "Ngorongoro Crater 28-step optimizer descent plate comparing SGD, Momentum, NAG, AdaGrad, RMSProp, and Adam",
        caption: "Ngorongoro Crater descent plate comparing 6 optimizer update trajectories over real DEM elevation geometry.",
        aspect: "tall",
      },
      {
        src: "/images/projects/gradient-atlas-ui.png",
        alt: "Gradient Atlas local web studio interface showing terrain selection and live optimizer parameters",
        caption: "Local web studio for tuning learning rates, momentum schedules, camera projection, and contour styling.",
        aspect: "wide",
      },
    ],
    benchmarks: [
      {
        metric: "Implemented optimizers",
        value: "6",
        baseline: "SGD, Momentum, NAG, AdaGrad, RMSProp, Adam",
        note: "Shared normalized DEM gradient field",
      },
      {
        metric: "Featured global terrains",
        value: "20",
        baseline: "AWS Terrarium DEM tiles",
        note: "Real-world craters, canyons, and volcanic calderas",
      },
      {
        metric: "Core runtime dependencies",
        value: "0",
        baseline: "Pure Python stdlib core",
        note: "Reproducible renders without heavy build stacks",
      },
      {
        metric: "Repository history",
        value: "34 commits",
        baseline: "MIT License",
        note: "Open-source core + local web studio",
      },
    ],
    repoUrl: "https://github.com/dogeplusplus/gradient-atlas",
    links: [
      {
        label: "View Repository",
        href: "https://github.com/dogeplusplus/gradient-atlas",
        external: true,
        primary: true,
      },
    ],
  },
  {
    slug: "rebench",
    index: "05",
    name: "research-engineer-bench",
    domain: "ML systems and Metal GPU evals",
    bayMeta: "264 Offline Tests · Interactive Report",
    summary:
      "Deployment-aware ML systems and Apple Silicon Metal GPU kernel evaluation suite. Tracks accuracy, latency, token budgets, and per-stage execution flamegraphs across local and frontier models.",
    overview:
      "research-engineer-bench (rebench) evaluates LLM coding agents on realistic ML engineering tasks rather than synthetic puzzles. Across 66 commits and 264 offline unit tests, it spans ai-perf-eng (12 performance engineering tasks), mlx-metal (15 Apple Silicon MSL GPU kernel tasks), re-horizon, and lab-systems-20. Every run emits a self-contained offline HTML report with leaderboards, Pareto frontiers, and zoomable SVG execution flamegraphs.",
    highlights: [
      "66 commits and 264 offline unit tests verifying graders, sandboxes, and telemetry capture without network calls.",
      "Includes ai-perf-eng (12 tasks) and mlx-metal (15 Apple Silicon Metal Shading Language GPU kernel tasks).",
      "Generates standalone offline HTML evaluation reports with interactive leaderboards, Pareto charts, and SVG flamegraphs.",
      "Live sanitized 3-model lab-systems-20 report embedded directly on this site at /benchmarks/rebench/.",
    ],
    tags: ["ML Evals", "Metal / MLX", "CUDA Perf", "Flamegraphs", "Python"],
    visual: { kind: "chart-rebench" },
    galleryImages: [],
    benchmarks: [
      {
        metric: "Offline unit test suite",
        value: "264 tests",
        baseline: "100% offline",
        note: "Deterministic grader and runner verification across 66 commits",
      },
      {
        metric: "mlx-metal GPU kernel suite",
        value: "15 tasks",
        baseline: "Apple Silicon MSL",
        note: "Custom Metal Shading Language kernel authoring and verification",
      },
      {
        metric: "ai-perf-eng systems suite",
        value: "12 tasks",
        baseline: "ML performance engineering",
        note: "Deployment-aware throughput, memory, and latency diagnostics",
      },
      {
        metric: "lab-systems-20 (Qwen2.5-Coder-1.5B-4bit)",
        value: "22.5% score",
        baseline: "1.46s mean latency",
        note: "Pareto-optimal local run in the live embedded report",
      },
      {
        metric: "lab-systems-20 (Qwen2.5-Coder-3B-4bit)",
        value: "15.0% score",
        baseline: "2.86s mean latency",
        note: "Slower and lower score than 1.5B in local 4-bit evaluation",
      },
      {
        metric: "lab-systems-20 (Qwen2.5-Coder-0.5B-4bit)",
        value: "7.5% score",
        baseline: "1.34s mean latency",
        note: "Fastest local baseline across 20 lab systems tasks",
      },
    ],
    liveUrl: "/benchmarks/rebench/",
    privateRepoNote:
      "The research-engineer-bench source repository is currently private. A sanitized, self-contained interactive evaluation report from a real 3-model lab-systems-20 run is published live on this site.",
    links: [
      {
        label: "Open Interactive Report",
        href: "/benchmarks/rebench/",
        primary: true,
      },
      {
        label: "Open Standalone HTML",
        href: "/artifacts/rebench-report.html",
        external: true,
      },
    ],
  },
  {
    slug: "duo-laguna",
    index: "06",
    name: "duo-laguna-adapter",
    domain: "Mixed-precision KV-cache policy",
    bayMeta: "53% KV Cache Reduction · Poolside Hackathon",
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
];

export const supportingProjects: SupportingProject[] = [
  {
    name: "sam-at-home",
    domain: "Computer vision",
    description:
      "Local Segment Anything (SAM) desktop workflow for fast interactive mask generation without cloud dependencies.",
    stars: 65,
    tags: ["PyTorch", "SAM", "Vision"],
    repoUrl: "https://github.com/dogeplusplus/sam-at-home",
  },
  {
    name: "cat-alan",
    domain: "Audio ML",
    description:
      "Raw-waveform audio classification of domestic cat vocalizations across 10 behavioral intents using a PyTorch M5 architecture.",
    stars: 24,
    tags: ["PyTorch", "Audio", "M5 CNN"],
    repoUrl: "https://github.com/dogeplusplus/cat-alan",
  },
  {
    name: "bio-agents-mcp",
    domain: "Life science tooling",
    description:
      "MCP servers exposing PDB protein structures and ChEMBL small-molecule data to AI agents with local Ollama testing.",
    stars: 12,
    tags: ["Python", "MCP", "PDB", "ChEMBL"],
    repoUrl: "https://github.com/dogeplusplus/bio-agents-mcp",
  },
  {
    name: "logd-predictor",
    domain: "Cheminformatics",
    description:
      "ChEMBL logD (pH 7.4) lipophilicity predictor pairing MC Dropout and conformal prediction for calibrated uncertainty intervals.",
    tags: ["RDKit", "PyTorch", "Conformal Prediction"],
    repoUrl: "https://github.com/dogeplusplus/logd-predictor",
  },
  {
    name: "chad-medai",
    domain: "Local agents",
    description:
      "Offline UK residential ISP network diagnostics and repair agent built on Cognee, Kuzu graph storage, local oMLX, and Playwright.",
    tags: ["Cognee", "Kuzu", "oMLX", "Playwright"],
    repoUrl: "https://github.com/dogeplusplus/chad-medai",
  },
  {
    name: "group-unet",
    domain: "Equivariant vision",
    description:
      "Rotation-equivariant Group Convolution U-Net study on butterfly segmentation with tracked W&B comparisons and technical write-up.",
    tags: ["PyTorch", "Group Theory", "W&B"],
    repoUrl: "https://github.com/dogeplusplus/group-unet",
    articleUrl: "/writing/equivariance-properties-in-machine-learning/",
  },
];

export const heroBayProjects = flagshipProjects.slice(0, 4);
