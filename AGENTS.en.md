# Project Governance & Engineering Rules: Junior & Senior High Interactive Learning Lab (Grades 7–12)

> **Languages**: [繁體中文（原版）](./AGENTS.md) ｜ **English (Global Blueprint)**
>
> *This document defines the quality, architectural, copyright, and multi-agent verification standards for this repository. International contributors localizing this platform for other countries or languages should preserve Sections 2–7 while adapting Section 1 to their local national curriculum.*

---

## 1. Curriculum Scope & Language Policy
- **Scope**: Taiwan's 108 Curriculum covering Senior High (Grades 10–12, 10 subjects: Chinese, English, Math, Physics, Chemistry, Biology, Earth Science, History, Geography, Civics) and Junior High (Grades 7–9, national high-school entrance exam prep).
- **Reading-Heavy Language Subjects**:
  - **Chinese / Native Literature**: Public-domain classical texts + 100% original modern reading passages (180+ passage-backed questions per subject; strictly prohibit copying copyrighted modern authors).
  - **English**: High-density original long passages (180–350 words), Text A/B dual-text comparisons, cloze & discourse structure, paired with inline syntax SVGs (180+ passage-backed questions; strictly prohibit copying copyrighted news/journal articles).
- **Curriculum Tracks & Enrichment**: Clearly tag advanced or beyond-curriculum enrichment with `[超綱延伸]` (or `[Extended]` in localized editions).

---

## 2. Unified Site-Wide Functional Requirements (Mandatory)
1. **4-Tier Difficulty Switcher (`basic` / `standard` / `advanced` / `random`)**:
   - `Basic`: Core definitions, basic formulas/rules, intuitive visuals, remedial onboarding.
   - `Standard` (default): Exam-aligned synthesis, data/chart literacy, common traps.
   - `Advanced`: Deep derivations, complex textual/experimental analysis, `[Extended]` / Junior `A++` Senior-High bridge.
   - `Random`: Mixed-difficulty self-check across units.
2. **Multi-Dimensional Filtering & Custom Cross-Unit Review**:
   - Filter by grade, semester/volume, and unit; include a custom multi-unit review selector.
3. **Visual-First Instruction, Inline SVGs & Offline Math**:
   - **No walls of text**: Every core concept card includes an inline `<svg>` teaching diagram (`svgDiagram`); STEM subjects pair this with interactive parameter-driven Canvas labs.
   - **Interactive SVG Rules**: Wrap hideable labels inside `<g class="svg-anno">` for one-click self-testing; support zoomable Lightbox inspection (prefix/deduplicate `<defs>` IDs on open and clear Lightbox DOM on close). All `<defs>` IDs must be globally unique with unit prefixes (never use generic `id="arrow"`).
   - **100% Offline & Smartphone-Ready**: All UI icons use inline `<svg>`. Zero external CDNs (no remote fonts, icon packs, or KaTeX/MathJax CDNs). Complex math uses native **HTML5 MathML (`<math>`)** + Unicode/SVG. Every SVG requires an explicit `viewBox` with zero text overlap/clipping, and every page must pass **390px mobile viewport** checks with **zero horizontal overflow**.
4. **Misconceptions / Confusion Analysis**:
   - Dedicated per-unit comparison tables and trap callouts highlighting common student errors.
5. **Complete Step-by-Step Explanations**:
   - Show the correct answer, step-by-step derivation, key principle/formula basis, and per-option explanations for why every distractor is wrong.

---

## 3. Technical, Question Bank & Offline Architecture Standards
- **100% Pure Frontend, Zero-Build, Offline `file://` Compatible**: HTML5 / CSS3 / Vanilla JS with zero backend and zero API keys. Load modular data files via classic `<script src="data/...">` attaching globals (`window.<SUBJ>_DATA_G1~G3`, `window.<SUBJ>_EXTRA_G1~G3` for Senior; `window.JH_<SUBJ>_DATA_G7~G9`, `window.JH_<SUBJ>_EXTRA_G7~G9` for Junior) to avoid `file://` ES Module CORS blocks.
- **Shared Storage Contract (`localStorage`)**:
  - Shared difficulty key: `tw_hs_difficulty` (URL `?level=` takes precedence; invalid values fall back to `standard`).
  - Senior progress & history: `tw_hs_progress_<subj>` & `tw_hs_<subj>_qhist`.
  - Junior progress & history: `tw_jh_progress_<subj>` & `tw_jh_<subj>_qhist`.
- **Single Source of Truth (No Duplicate Prefix Collisions)**: Never duplicate parent labels inside child fields (e.g., `code` stores `"Ch1"` only, never `"Sem1 Ch1"`).
- **5× Hybrid Question Bank, SM-2 SRS & Lag-Free Mobile Practice**:
  - Combine static literacy/reading questions with deterministic parametric generators (prefer multi-variable STEM experiment charts via `shared/stem-diagram.js`).
  - Use round-based practice (10/20/30 Q) + paginated browse-all (never dump hundreds of cards into the DOM at once on mobile).
  - Use `shared/srs-engine.js` (`TW_SRS`) for SM-2 spaced repetition scheduling and round-robin template de-clustering (preventing consecutive questions from the same generator), plus automatic option shuffling that remaps `answer` and `optionAnalysis`.
- **Strict File Isolation**: Subject builders only modify files within their assigned subject directory; portal integration files are maintained centrally.

---

## 4. Subject-by-Subject Delivery & Cross-Model Adversarial Verification
- Build and verify one subject completely before moving to the next.
- **Cross-Model Verification (`@verifier`)**: Use a different reasoning model than the builder to audit:
  1. Subject-matter accuracy, math/formula checks, 4-tier difficulty switching, custom review, confusion tables, and parametric generator stress tests (`0 NaN`, 4 strictly unique options, balanced A/B/C/D).
  2. Inline SVG accuracy, globally unique `<defs>` IDs, and real-browser `getBBox()` inspection confirming **0 text overlaps and 0 clips**.
  3. Real headless browser E2E testing: `0 console errors`, `0 external network requests`, `0 horizontal overflow` at desktop and **390px smartphone viewport**, `[hidden]` visibility compliance, option-shuffle consistency, and automated DOM duplicate-word collision checks.

---

## 5. Hybrid Mode & Token Efficiency Protocol
- Assign strong reasoning models to Builders and a distinct high-tier model to `@verifier` (triggered once per completed subject rather than per micro-edit).
- Use the lightest available tier for stall monitoring.
- Report concise `PASS` or `[file:line] issue -> fix` deltas; halt and escalate after 2 failed retries on the same issue.

---

## 6. Open-Source Governance, UN SDGs & Dual Noncommercial License
- **Public-Benefit Mission (UN SDG 4 & SDG 10)**: Built as a free, offline-first, mobile-accessible Open Educational Resource (OER) advancing **UN SDG 4 (Target 4.1/4.5)** and **UN SDG 10 (Target 10.2/10.3)**—empowering students and teachers worldwide, including rural and low-income communities.
- **Dual Noncommercial License (Mandatory)**:
  - **Source Code**: `PolyForm Noncommercial 1.0.0`.
  - **Educational Content (Lessons, Question Banks, Explanations, SVGs)**: `CC BY-NC-SA 4.0`.
  - Free for personal learning, non-profit classroom teaching, and noncommercial community forks/localizations. **Any commercial use** (for-profit tutoring, paid courses, ad-monetized sites, commercial publishing, or paid apps) **strictly requires prior written consent from the original author**.
- **Copyright Hygiene Red Lines**:
  - **Green Light**: 100% original lessons, passages, questions, explanations, SVGs, Canvas labs, and public-domain classical texts.
  - **Red Light**: Never include copyrighted third-party articles, news/journal passages, copyrighted modern literature, commercial prep-book explanations, textbook images, local absolute paths (`C:\...`, `G:\...`), secrets, or temp files.
- **Portability, Security & CI (see `SECURITY.md`)**:
  - Use relative paths everywhere so the site works seamlessly on both `file://` (offline ZIP/USB/smartphone) and GitHub Pages subpaths (`https://<user>.github.io/<repo>/`).
  - Enforce zero-exfiltration CSP (`default-src 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'`) across all 19 HTML pages, 1 MB key-whitelisted JSON backup import (`tw_hs_*` + `tw_jh_*`) with prototype-pollution filtering, `node:vm` sandboxed PR verification (`codeGeneration: { strings: false, wasm: false }`) + SVG XSS scanning in `scripts/verify.mjs`, and least-privilege CI (`permissions: contents: read`, `persist-credentials: false`).

---

## 7. Junior High Dual-Division Spec (`junior/` — Grades 7–9 & A++ Senior-High Bridge)
- **Directory & Namespace Isolation**: Lives under `junior/` (`junior/index.html`, `junior/<subj>/`), sharing `../../shared/design-system.css`, `../../shared/srs-engine.js`, and `../../shared/stem-diagram.js` without altering Senior High data or progress keys.
- **A++ Senior-High Preview Bridge**: Junior `advanced` (`A++`) mode actively introduces foundational Senior High concepts and provides a per-unit `seniorBridge` direct link into the corresponding Senior High subject at `?level=basic`, creating a unified Grades 7–12 learning continuum.
- **Release Cadence**: Develop locally → cross-model `@verifier` + `node scripts/verify.mjs --browser` all-green → clean per-subject commit & push to `main` (never push broken links or half-finished subjects).
