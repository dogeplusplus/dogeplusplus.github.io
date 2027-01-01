---
name: Albert Chung Portfolio — Cleanroom Photonic Lab
description: Daylight-white scientific and ML systems portfolio built around verifiable artifacts, hairline geometry, and frosted-silica specimen bays.
colors:
  laser-cyan: "#0274b3"
  laser-cyan-bright: "#0284c7"
  laser-cyan-deep: "#0369a1"
  photonic-indigo: "#4338ca"
  cleanroom-white: "#f8fafc"
  frosted-silica: "#eef4f7"
  specimen-panel: "#ffffff"
  obsidian-ink: "#0f172a"
  slate-body: "#39414d"
  slate-muted: "#526071"
  platinum-hairline: "#d9e2ec"
  platinum-strong: "#cbd5e1"
typography:
  display:
    fontFamily: "Wix Madefor Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(36px, 3.5vw, 47px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Wix Madefor Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Wix Madefor Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Wix Madefor Text, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.06em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.laser-cyan}"
    textColor: "{colors.specimen-panel}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.laser-cyan-deep}"
  button-secondary:
    backgroundColor: "{colors.specimen-panel}"
    textColor: "{colors.obsidian-ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "42px"
  contact-pill:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.specimen-panel}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  proof-strip:
    backgroundColor: "{colors.frosted-silica}"
    textColor: "{colors.slate-body}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
---

# Design System: Albert Chung Portfolio

## Overview

**Creative North Star: "Cleanroom Photonic Lab"**

The visual system models Albert Chung's portfolio as a daylight-lit optical metrology and autonomous laboratory instrument. Surfaces stay crisp, flat, and luminous so real engineering artifacts, measured benchmark curves, interactive HTML evaluation reports, and technical prose hold immediate authority for frontier AI hiring teams.

Warm-cream editorial tones, italic serifs, dark-mode terminal clichés, and retro hardware costumes are explicitly excluded. Precision comes from 1px platinum structural hairlines, corner registration brackets, millimeter ruler ticks, and high-contrast vector data series in laser cyan and photonic indigo.

**Key Characteristics:**
- Daylight cleanroom white ground paired with cool frosted-silica specimen bays.
- Self-hosted geometric sans display and body typography (`Wix Madefor Text`) paired with tabular monospace telemetry (`JetBrains Mono`).
- Flat structural hierarchy declared once through 1px platinum borders rather than drop shadows.
- Real project artifacts (Pareto frontiers, isometric lab plate, live ReBench report, DEM terrain renders) leading every view.

## Colors

Cool daylight neutrals keep contrast high while reserving laser cyan and photonic indigo exclusively for actions, optimal frontier curves, and measured metric readouts.

### Primary
- **Laser Cyan** (`#0274b3`): Primary action button fill (`5.27:1` contrast with white text), active links, and primary focus rings.
- **Laser Cyan Bright** (`#0284c7`): Data plot strokes, active hover border highlights, and chart curve indicators.
- **Laser Cyan Deep** (`#0369a1`): Hover state for primary buttons and inline technical action links.

### Secondary
- **Photonic Indigo** (`#4338ca`): Pareto-optimal data highlights, verified metric values in benchmark tables, and date/status telemetry accents.

### Neutral
- **Cleanroom White** (`#f8fafc`): Primary page background across all routes.
- **Frosted Silica** (`#eef4f7`): Specimen bays, proof strip, table headers, and secondary band backgrounds.
- **Specimen Panel** (`#ffffff`): Crisp inner frames for plots, embedded iframes, screenshots, and secondary buttons.
- **Obsidian Ink** (`#0f172a`): Primary display headings, high-contrast brand mark, and header Contact button fill.
- **Slate Body** (`#39414d`): Body paragraphs, case-study prose, and proof-strip copy.
- **Slate Muted** (`#526071`): Secondary metadata, table column labels, and axis captions (`5.88:1` on frosted silica).
- **Platinum Hairline** (`#d9e2ec`): Default 1px structural rules, band dividers, and specimen bay outlines.
- **Platinum Strong** (`#cbd5e1`): Interactive control borders, calibration ticks, and secondary button strokes.

### Named Rules
**The Two-Signal Rule.** Laser cyan marks interactive paths and curves; photonic indigo marks verified quantitative results. No third chromatic accent enters the interface.

## Typography

**Display Font:** `Wix Madefor Text` (self-hosted `.woff2`, weights 400, 500, 600, 700; fallback `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Body Font:** `Wix Madefor Text` (self-hosted `.woff2`)
**Label/Mono Font:** `JetBrains Mono` (self-hosted `.woff2`, weights 400, 500; fallback `ui-monospace, SFMono-Regular, Menlo, monospace`)

**Character:** Crisp contemporary neo-geometric proportions matched directly to the approved cleanroom comp, paired with tabular monospace strictly for measurements, dates, metrics, and coordinates.

### Hierarchy
- **Display** (700, `clamp(36px, 3.5vw, 47px)`, line-height `1.06`, tracking `-0.03em`): Homepage and route hero `<h1>` titles.
- **Headline** (700, `clamp(26px, 2.6vw, 34px)`, line-height `1.15`, tracking `-0.025em`): Primary section headings (`Flagship Systems`, `Publications`, `Contact`).
- **Title** (600, `17px`–`24px`, line-height `1.2`–`1.25`, tracking `-0.02em`): System names, resume group titles (`24px`), and company headers (`19px`).
- **Body** (400, `15px`–`16px`, line-height `1.6`–`1.72`): Technical prose, bios, and case-study narratives capped at `52ch`–`72ch`.
- **Label** (500, `12px`, letter-spacing `0.06em`–`0.08em`): Monospace indices, table headers, benchmark baselines, and proof-strip items with `font-variant-numeric: tabular-nums`.

### Named Rules
**The Zero-Eyebrow Rule.** Never place an uppercase kicker or eyebrow above an `<h1>`. Let the heading lead and put location or domain metadata in the bio or subtitle below it.
**The Tabular Measurement Rule.** Every benchmark score, commit count, date, and axis label uses `JetBrains Mono` at `>= 12px` (or `>= 10.5px` inside SVG viewBoxes) with `tabular-nums`.

## Layout

Content lives inside a centered shell (`max-width: 1280px`, `32px` side gutters on desktop, `24px` below `1120px`, `16px` below `768px`). Full-width 1px platinum rules separate horizontal architectural bands: Header (`72px`), Asymmetric Split Hero (`1.02fr / 1.08fr`), 4-Column Primary Systems Bay (`repeat(4, 1fr)` collapsing to 2 columns at `1120px` and 1 column at `768px`), Full 6-Row Typographic Flagship Dossier, 2-Column Frosted-Silica Credentials & Supporting Archive band, Technical Writing preview, and Contact footer.

## Elevation & Depth

This system uses zero drop shadows. Depth is communicated purely through tonal stepping (`#f8fafc` ground -> `#eef4f7` recessed frosted-silica bays -> `#ffffff` crisp specimen panels) and single-declared 1px hairline borders.

### Named Rules
**The Flat-Precision Rule.** Never combine a border with a soft box-shadow. Interactive hover shifts border color (`#d9e2ec` -> `#0274b3`), surface tint, or subtle `-1px` button translation with `cubic-bezier(0.16, 1, 0.3, 1)`.

## Shapes

Controlled precision radii keep hardware-instrument clarity without sharp brutalism or soft consumer pills:
- Specimen bays and focus rings use tight technical corners (`4px`).
- Proof strips, tags, and telemetry readouts use subtle corners (`6px`).
- Buttons, bay preview frames, and data tables use clean architectural corners (`8px`).
- Full-size artifact figure frames use slightly wider framing (`10px`).
- Corner registration brackets (`18px × 18px`, `1.5px` stroke in `#64748b`, shifting to `#0274b3` on hover) mark primary interactive specimen viewports (`HeroSpecimenBay` and ReBench iframe studio).

## Components

### Buttons
- **Shape:** Clean technical rectangle (`8px` radius, `42px` height, `0 18px` horizontal padding).
- **Primary:** Laser Cyan (`#0274b3`) fill with white text; darkens to `#0369a1` and lifts `-1px` on hover.
- **Secondary:** Specimen Panel (`#ffffff`) fill with Obsidian Ink (`#0f172a`) text and `1px` Platinum Strong (`#cbd5e1`) border; shifts to `#eef4f7` on hover.
- **Header Contact Action:** Obsidian Ink (`#0f172a`) fill, `40px` height, `8px` radius, white text with `14px` diagonal arrow icon.

### Navigation
- **Header Bar:** Sticky `72px` daylight-white bar with custom `AC` geometric SVG monogram on the left, four centered links (`Systems`, `Benchmarks`, `Writing`, `Resume`) with `2px` active laser-cyan bottom rule, Contact button on the right, and a `1px` platinum ruler with right-aligned SVG millimeter calibration ticks underneath. Collapses cleanly into a 2-row layout below `768px`.

### Specimen Bay (Signature Component)
- **Structure:** Frosted-silica (`#eef4f7`) viewport with subtle `16px` dot calibration matrix, four `18px` L-shaped corner brackets, interactive SVG ReBench Pareto frontier chart on the left (animated stroke draw on load, live hover/focus readout), seamless isometric robotic lab plate (`mix-blend-mode: multiply`) on the right, and a centered white-glass telemetry pill beneath.

### Data Tables & System Bays
- **4-Column Systems Strip:** Zero-shadow hairline-divided columns with crisp `2.35:1` white preview frames (`labforge-architecture.png`, runtime SVG plots, `gradient-atlas-ngorongoro.png`).
- **Benchmark Tables:** `1px` bordered white wrapper (`8px` radius), frosted-silica header cells (`12px` uppercase mono), tabular photonic-indigo measured values, and clean row hairlines.

## Do's and Don'ts

### Do:
- **Do** self-host `Wix Madefor Text` and `JetBrains Mono` from `/fonts/*.woff2` with zero external font network calls.
- **Do** embed provenance metadata into every shipping raster (`public/images/**`) and verify `embed-prompt --scan` returns zero missing files.
- **Do** guard all motion (`pareto-trace`, `bracket-settle`, hover transitions) with `@media (prefers-reduced-motion: reduce)` and keep content visible by default.
- **Do** use `loading="eager"` and `decoding="sync"` on above-the-fold hero and primary bay imagery.

### Don't:
- **Don't** introduce dark-mode panels, warm-cream backgrounds, italic serif display fonts, or `feTurbulence` noise overlays.
- **Don't** add kickers or eyebrows above `<h1>` headings or drop-shadow ghost cards.
- **Don't** use Unicode arrows or emojis in place of the `1.5px`-stroke `Icon.astro` SVG icon set.
- **Don't** reuse one project's chart component on another project's case study; every system ships its own truthful artifact.
