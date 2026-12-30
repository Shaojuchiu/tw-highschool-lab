---
name: tw-hs-interactive-v2-en
description: >-
  Turnkey engineering skill and localization blueprint for building zero-dependency,
  100% offline (file://), smartphone-friendly (390px) interactive secondary-school
  learning platforms (Grades 7–12) with inline SVG self-quiz diagrams, native MathML,
  Canvas labs, SM-2 spaced repetition (SRS), multi-variable STEM experiment charts,
  and automated CI verification.
---

# Junior & Senior High Interactive Learning Lab — v2 Open-Source Engineering Skill

> **Languages**: [繁體中文（原版）](./SKILL.md) ｜ **English (Global Engineering Blueprint)**
>
> *Designed for both human educators/developers and AI coding agents. Fork this blueprint to build free, offline, smartphone-ready interactive learning platforms for students in any country or language under UN SDG 4 & SDG 10.*

---

## 1. License & Copyright Red Lines (Mandatory)
- **Dual Noncommercial License**:
  - Code (HTML / CSS / JS / scripts): `PolyForm Noncommercial 1.0.0`
  - Educational Content (lessons, question banks, passages, explanations, SVGs): `CC BY-NC-SA 4.0`
  - **Any commercial use requires prior written authorization from the original author.** Never relicense under permissive commercial licenses (e.g., MIT) without explicit permission.
- **Copyright Cleanliness**:
  - **Allowed**: 100% original lessons, reading passages, questions, explanations, SVGs, Canvas labs, parametric generators, and public-domain historical/classical texts.
  - **Prohibited**: Copyrighted modern literature, news/journal articles, commercial study-guide explanations, copyrighted photos/illustrations, hardcoded local paths (`C:\...`, `G:\...`), secrets, or API keys.

---

## 2. Dual-Division Modular Architecture & File Contract
The platform serves **Senior High** (root `index.html` + `<subj>/`) and **Junior High** (`junior/index.html` + `junior/<subj>/`) via isolated directories sharing `shared/`:

```text
Senior High: <subj>/                  Junior High: junior/<subj>/
├── index.html                        ├── index.html             # 4-tier UI + 4 Canvas labs + SRS quiz engine
├── <subj>.css                        ├── <subj>.css             # Extends ../../shared/design-system.css
└── data/                             └── data/
    ├── grade1.js ~ grade3.js             ├── grade7.js ~ grade9.js   # window.JH_<SUBJ>_DATA_G7~G9
    └── qbank_g1.js ~ qbank_g3.js         └── qbank_g7.js ~ qbank_g9.js # window.JH_<SUBJ>_EXTRA_G7~G9
```

### Data Schemas
- **`window.<SUBJ>_DATA_G{1..3}`** (or `window.JH_<SUBJ>_DATA_G{7..9}`):
  - `{ gradeId, gradeLabel, semesters: [{ semesterId, semesterLabel, bookTitle, units: [...] }] }`
  - **Single Source of Truth**: `unit.code` stores `"Ch1"`..`"Ch6"` only (never repeat `semesterLabel`).
  - `lessons: { basic, standard, advanced }` → `{ focus, keyPoints: [{ heading, content, formula, svgCaption, svgDiagram }], quickCheck }`.
  - `confusions`: ≥ 2 per unit `{ title, compareTable: { headers, rows }, trapAlert }`.
  - `questions`: 8 per unit (2 basic + 4 standard + 2 advanced), balanced A/B/C/D (2 each).
  - **Junior High A++ Bridge**: Every Junior High unit includes `seniorBridge: { title, desc, href }` pointing to `../../<subj>/index.html?level=basic` so high-achieving middle-schoolers smoothly preview Senior High core concepts.
- **`window.<SUBJ>_EXTRA_G{1..3}`** (or `window.JH_<SUBJ>_EXTRA_G{7..9}`):
  - `{ gradeId, staticByUnit: { [unitId]: [...] }, generators: [...] }`
  - **Reading Passage Schema** (for language/humanities subjects):
    - `passage: { title, meta, blocks: [{ label, body }] }` (1 block for single text; 2 blocks for Text A/B dual-text comparisons). UI renders a responsive reader box with font-size `A+/A-`, collapse toggle, and "Reading Only" filter.
  - **Parametric Generators**: 3 per unit (18 per grade, 54 per subject), each `{ templateId, unitId, difficulty, isExtended, title, defaultCount: 8, build(variantIndex) }`.
  - **`build(variantIndex)` Return Contract**: `id`, `templateId`, `unitId`, `questionType: "parametric"`, `difficulty`, `isExtended`, `sourceTag`, `stem`, optional `svgDiagram`, `options: [{ label, text } × 4]`, `answer` (`"A".."D"`), `explanation: { steps, conceptBasis, optionAnalysis: { A, B, C, D } }`.

---

## 3. Shared Cross-Page State & Offline Backup Contract
- **Difficulty Sync**: `localStorage['tw_hs_difficulty']` (`basic | standard | advanced | random`); `?level=` URL query overrides storage; invalid values default to `standard`.
- **Progress Keys**: `tw_hs_progress_<subj>` (Senior) / `tw_jh_progress_<subj>` (Junior) store `{ score, total, correct, answered, updatedAt, level }` (`score` = correct count, never percentage).
- **Question History & SRS Keys**: `tw_hs_<subj>_qhist` / `tw_jh_<subj>_qhist` store `{ [qId]: { status, correctCount, wrongCount, updatedAt, reps, ease, intervalDays, nextDueAt } }` and sync automatically into the cross-16-subject mistake notebook (`mistakes/index.html`).
- **Cross-Device JSON Backup & Security Guardrails (see `SECURITY.md`)**: Both `index.html` and `junior/index.html` export/import all `tw_hs_*` and `tw_jh_*` keys with a 1 MB pre-read cap, strict key regex whitelist, prototype-pollution filtering, and anti-iframe framing notice; all 19 HTML pages declare a zero-exfiltration CSP (`connect-src 'none'`).

---

## 4. Offline-First, Smartphone-First, SVG, MathML & Shared Engine Standards
- **100% Offline (`file://`) & Zero External CDN**:
  - Load all data and shared helpers via relative `<script src="...">` tags (`../shared/srs-engine.js`, `../shared/stem-diagram.js`). Zero remote fonts, icon libraries, or JS CDNs.
- **Smartphone-Friendly (390px Verified)**:
  - Always enforce `html, body { overflow-x: clip; }`, `[hidden] { display: none !important; }`, CSS Grid tracks using `minmax(0, 1fr)` with `min-width: 0` on cards, wrapping pill buttons, and scrollable table wrappers so every screen achieves **0 horizontal overflow at 390px width**.
- **Native MathML**: Render complex formulas with `<math xmlns="http://www.w3.org/1998/Math/MathML">...</math>` + clean Unicode.
- **Interactive SVG Rules**:
  - Standard `viewBox="0 0 480 260"`, 1-decimal precision coordinates, safe text zone `x: 12..468`, `y: 16..248`.
  - Put self-test labels inside `<g class="svg-anno">` with `.is-hide-anno .svg-anno { opacity: 0 !important; visibility: hidden !important; }`.
  - Prefix every `<defs>` `id` uniquely per unit; when cloning into a Lightbox, rewrite all `id`, `url(#...)`, and `href="#..."` references with a Lightbox prefix and clear Lightbox DOM on close.
- **Shared SRS & Anti-Template-Streak Engine (`shared/srs-engine.js` → `window.TW_SRS`)**:
  - Call `TW_SRS.recordAnswer(prev, isCorrect)` to update SM-2 intervals (`1 → 3 → 6 → round(interval × ease)` days; wrong resets to immediate review).
  - Call `TW_SRS.selectSmartRound(pool, hist, { limit, prioritizeSrs, rng })` to prioritize overdue/wrong items while round-robin de-clustering `templateId` so consecutive questions never expose a repetitive generator pattern.
- **Multi-Variable STEM Experiment Chart Builder (`shared/stem-diagram.js` → `window.TW_STEM_SVG`)**:
  - Use `TW_STEM_SVG.lineChart(...)` and `TW_STEM_SVG.barChart(...)` inside STEM generators to emit live, parameter-matched `<svg viewBox="0 0 480 240">` experimental vs. control-group graphs into `q.svgDiagram`.

---

## 5. Automated CI & Browser Verification Checklist
Run before every commit or Pull Request:
```bash
# Full static, generator (20 variants each), SVG ID, SRS unit test, offline & license check
node scripts/verify.mjs

# Plus headless Edge/Chrome E2E at 390px smartphone viewport (0 console errors, 0 external reqs, 0 overflow)
node scripts/verify.mjs --browser
```
Every subject must also pass real-browser `getBBox()` SVG validation (`overlaps = 0`, `clips = 0`), option-shuffle mapping verification (`mismatch = 0`), and DOM duplicate-word collision checks.
