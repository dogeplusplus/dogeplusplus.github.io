# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: frontier AI and ML systems hiring teams (staff engineers, research leads, and technical hiring managers at frontier AI labs and AI-for-science organizations) evaluating Albert Chung's research engineering depth, systems rigor, and shipping craft to decide whether to reach out for roles.

Secondary audience: technical peers and open-source collaborators inspecting repositories, benchmarks, and technical writing.

## Product Purpose

Present Albert Chung's strongest ML systems, GPU/inference research, and scientific AI engineering work with verifiable artifacts directly on the site so a hiring lead can assess technical depth in under two minutes and contact him for roles.

Success means a technical hiring manager immediately sees concrete proof of systems engineering (measured benchmark results, custom CUDA/Metal kernel work, live replay demos, interactive evaluation reports, and NeurIPS workshop publications) rather than generic project descriptions.

## Positioning

A production-minded ML research engineer in London who bridges low-level inference/systems work (CUDA quantized attention kernels, KV-cache compression, Apple Silicon MLX/VLM computer use, deployment-aware ML evaluation suites) and scientific AI (autonomous lab digital twins, computational biology, protein language models, 20M-ligand distributed screening across 40 GPUs).

## Operating Context

Static Astro 6.4.2 website deployed via GitHub Actions to GitHub Pages at `https://dogeplusplus.github.io`. Visitors arrive from GitHub, LinkedIn, job applications, or technical posts, typically on desktop laptops during candidate review or on mobile from LinkedIn/email links.

## Capabilities and Constraints

- Existing stack: Astro 6.4.2 (`@astrojs/sitemap`), static output (`npm run build`), zero backend runtime required.
- Routes to preserve and upgrade: `/` (homepage with flagship projects and proof), `/resume/` (experience, education, publications, upstream OSS contributions), `/writing/` and `/writing/[...slug]/` (technical articles).
- New capability: dedicated project case study views or rich interactive/visual proof embedded directly on the site (screenshots, benchmark plots, sanitized standalone interactive HTML report from `research-engineer-bench`, live replay link to LabForge).
- Private repository boundary: `research-engineer-bench` was scrubbed of personal Tailscale hostnames and published cleanly as a public repository at `https://github.com/dogeplusplus/research-engineer-bench` alongside its embedded interactive HTML report at `/benchmarks/rebench/`.
- Top-four homepage lead lineup (confirmed by Albert): `research-engineer-bench`, `rice-paddy` (now public v0.1.0 Apache 2.0 release), `duo-laguna-adapter`, and `cat-alan`. Supporting flagship systems: `FlashCUA Local` (local Apple Silicon fork), `ThriftAttention` (SM80 CUDA kernel fork), and `logd-predictor`. `LabForge` sits under collaborative open-source contributions; `Gradient Atlas` is excluded.
- Do not include `cantonese-live-translate`, `personal-finance-dashboard`, `dnagents`, `bio-hack`, or `gradient-atlas` on the public site.
- No fabricated metrics, testimonials, or unverified benchmark numbers.

## Brand Commitments

- Name: Albert Chung (`dogeplusplus`).
- Location: London.
- Contact: `albertswchung@gmail.com`, GitHub (`https://github.com/dogeplusplus`), LinkedIn (`https://www.linkedin.com/in/albert-chung-a9b549104`).
- Visual world: user explicitly requested a full visual redesign replacing the incumbent cream/Lora/terracotta look with a light, scientific, futuristic visual direction (no dark mode, no retro or nostalgic styling).

## Evidence on Hand

- **LabForge (`WTreyde/virtual_labs`, public):** 24 merged PRs by Albert (Oct 2026); digital twin + Monte Carlo verifier for autonomous chemistry/biology labs; hosted replay demo at `https://wtreyde.github.io/virtual_labs/`; verified benchmarks (81% vs 66% on LabDesignBench, Brier 0.048 vs 0.192, 4/4 published lab bottlenecks matched, 9/12 blind out-of-sample cost band); screenshots in repo (`docs/img/xchem-replay.png`, `docs/img/case-studies.png`, `docs/img/how-it-works.png`).
- **research-engineer-bench (`rebench`, private, approved for site):** 66 commits, 264 offline unit tests, deployment-aware ML systems & Apple Silicon Metal GPU kernel evaluation suite; standalone offline HTML reports with interactive leaderboards, Pareto frontiers, and zoomable SVG flamegraphs in `/Users/albert/github/research-engineer-bench/.rebench/reports/`.
- **FlashCUA (`dogeplusplus/FlashCUA`, public fork of `Pranjal2041/flashcua`):** 33 commits ahead (`+3,150 / -164` lines) porting real-time VLM computer use to 100% local macOS/Apple Silicon (`FlashCUA.app`, Swift + Parakeet MLX `~60 ms` ASR, coordinate calibration `7.2px` to `1.1px`, Background mode + mouse yield, immutable KV-cache prefix); screenshots at `/Users/albert/github/FlashCUA/docs/local/flashcua-local-overview.png` and `flashcua-thinking-drawer.png`.
- **ThriftAttention (`dogeplusplus/ThriftAttention`, public fork of `joesharratt1229/ThriftAttention`):** SM80 quantized CUDA attention kernels (`shfl_down_sync` reduce, auto-arch build, uneven length tests) for selective mixed-precision FP4 long-context attention (`arxiv.org/abs/2605.23081`, 97.6% recovery at Top-k 10% across 131k context).
- **duo-laguna-adapter (public, Hugging Face + `dogeplusplus/duo-attention`):** Poolside Laguna Research Hackathon submission adapting DuoAttention to Laguna's gated attention for mixed-precision KV-cache policy reducing cache size by up to 53%.
- **gradient-atlas (`dogeplusplus/gradient-atlas`, public):** MIT-licensed generative scientific art mapping SGD/Momentum/NAG/AdaGrad/RMSProp/Adam trajectories onto real Digital Elevation Models; high-res renders at `/Users/albert/github/gradient-atlas/docs/gradient-atlas-ngorongoro.png`, `docs/gradient-atlas-web-ui.png`, `output/sculpted-ngorongoro.png`, `output/sculpted-ngorongoro.svg`.
- **Supporting public proof:** `bio-agents-mcp` (12 stars), `sam-at-home` (65 stars), `cat-alan` (24 stars), `logd-predictor` (ChEMBL logD pH 7.4 with conformal uncertainty), `chad-medai` (offline KG/Playwright agent).
- **Upstream open-source contributions:** 3 merged PRs to `mlflow/mlflow` (SageMaker serverless inference, ONNX >2GB external data, run descriptions) and 1 merged PR to `jax-ml/jax` (`jax.nn.standardize`).
- **Publications:** 2 NeurIPS Machine Learning Structural Biology Workshop papers (2023, 2024).
- **Career history:** Relation Therapeutics (ML Research Engineer, Oct 2026–Present), AbbVie (ML Engineer, Oct 2024–Sep 2026), Peptone (ML Research Engineer, Nov 2023–Sep 2024), Perspectum (Senior Data Scientist, Oct 2021–Oct 2023), ONI (Deep Learning Engineer, Jun 2018–Jul 2021), MasonBreese (Consultant Data Analyst, Oct 2015–May 2018); MMath 1st, University of Warwick.
- **Technical writing:** 1 existing article (`src/content/blog/equivariance-properties-in-machine-learning.md`).

## Product Principles

1. Lead with verifiable engineering artifacts (live demos, benchmark curves, interactive reports, real screenshots) over self-descriptions.
2. Curate ruthlessly for 2025–2026 frontier ML systems and scientific AI signal; move older learning projects out of the primary fold.
3. Preserve factual precision: every metric, commit count, and attribution reflects verified code or papers.
4. Keep the static Astro architecture fast, accessible, and easy for Albert to maintain with future projects and writing.
