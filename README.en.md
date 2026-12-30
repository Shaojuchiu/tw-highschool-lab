<div align="center">

# Taiwan Junior & Senior High School Interactive Learning Lab (Grades 7–12)

**A Free, Zero-Dependency, 100% Offline, Smartphone-Friendly, Ad-Free Interactive STEM, Humanities & Language Learning Platform**

<p>
  <a href="./README.md">繁體中文</a> ｜ <a href="./README.zh-CN.md">简体中文</a> ｜ <strong>English (Global OER &amp; Localization Blueprint)</strong> ｜ <a href="https://shaojuchiu.github.io/tw-highschool-lab/">Live Demo (GitHub Pages)</a>
</p>

<p>
  <code>Grades 7–12 All 16 Subjects</code> · <code>100% Offline (file://)</code> · <code>Smartphone-Ready (390px)</code> · <code>Zero External CDN</code> · <code>276 Units</code> · <code>3,822 Static Q + 828 Generators</code> · <code>1,709 Interactive SVGs</code> · <code>60+ Canvas Labs</code> · <code>UN SDG 4 &amp; SDG 10</code>
</p>

<p>
  Sister Project (Grades 1–6 Elementary &amp; Early Literacy): <a href="https://shaojuchiu.github.io/tw-elementary-lab/"><strong>Live Demo</strong></a> · <a href="https://github.com/Shaojuchiu/tw-elementary-lab"><strong>GitHub Repo (tw-elementary-lab)</strong></a> (Together forming a free, offline-first K–12 OER ecosystem)
</p>

</div>

---

> 🌍 **For International Educators, Developers & Contributors**: Although the current curriculum is authored for Taiwan's 108 Curriculum (Grades 7–12, with Mainland China Zhongkao/Gaokao mapping), the entire **architecture, interactive engine, SVG self-quiz system, Canvas labs, SM-2 spaced repetition (SRS), and automated verification CI** are 100% language-agnostic and **open for noncommercial localization**.
>
> **Take this blueprint and adapt it for students in your own country and language!** Everything runs completely offline on low-end laptops and **390px smartphones** with zero backend, zero server cost, and zero internet required. See [Adapt This Blueprint for Your Country](#adapt-this-blueprint-for-your-country--language), [AGENTS.en.md](./AGENTS.en.md), and [SKILL.en.md](./SKILL.en.md).

---

## Table of Contents

- [UN Sustainable Development Goals (SDG 4 & SDG 10)](#un-sustainable-development-goals-sdg-4--sdg-10)
- [Works 100% Offline & on Any Smartphone](#works-100-offline--on-any-smartphone)
- [Core Features & Dual-Division Architecture](#core-features--dual-division-architecture)
- [Curriculum Overview (Grades 7–12)](#curriculum-overview-grades-712)
- [Quick Start (Zero Install — Double-Click & Learn)](#quick-start-zero-install--double-click--learn)
- [Adapt This Blueprint for Your Country & Language](#adapt-this-blueprint-for-your-country--language)
- [Architecture & Repository Layout](#architecture--repository-layout)
- [Copyright Hygiene & Originality Standards](#copyright-hygiene--originality-standards)
- [Dual Noncommercial License (Not MIT)](#dual-noncommercial-license-not-mit)
- [Contributing](#contributing)

---

## UN Sustainable Development Goals (SDG 4 & SDG 10)

This project is an Open Educational Resource (OER) purpose-built to advance **UN SDG 4 (Quality Education)** and **UN SDG 10 (Reduced Inequalities)**:

| UN SDG | Targets Addressed | Concrete Implementation |
| :--- | :--- | :--- |
| **SDG 4: Quality Education** | **Target 4.1 & 4.5** (Free, equitable quality secondary education; closing rural-urban learning gaps) | Delivers **16 complete subjects (Grades 7–12), 276 structured units, 1,709 interactive diagrams, 60+ interactive Canvas labs, and 3,822 curated questions + 828 deterministic parametric generators (16,560 verified variants)** with SM-2 spaced repetition. Runs **100% offline via `file://` and on 390px mobile phones** with zero ads, zero login, and zero CDN dependencies. |
| **SDG 10: Reduced Inequalities** | **Target 10.2 & 10.3** (Eliminating socioeconomic barriers to equal opportunity) | Reduces dependence on expensive private tutoring and commercial test-prep books. Provides free cross-device JSON progress backup and a personal mistake notebook. Protected under a **Dual Noncommercial License** (`PolyForm Noncommercial 1.0.0` + `CC BY-NC-SA 4.0`) so commercial companies cannot enclose free community work. |

---

## Works 100% Offline & on Any Smartphone

In many underserved communities worldwide, students do not have stable broadband internet—or they only have a budget Android smartphone rather than a laptop. Every engineering decision in this repository is built around that reality:

- **100% Offline (`file://` Ready)**: Download the compact offline ZIP once from GitHub Releases (or distribute it via USB drive, SD card, or school LAN), unzip, and double-click `index.html` in any browser. Zero external fonts, zero external icon libraries, zero KaTeX/MathJax CDNs, zero API keys, and zero ES Module CORS failures under `file://`.
- **Smartphone-Friendly (390px Verified)**: Every single page—portals, lessons, interactive SVGs, Canvas labs, dual-text reading passages, and mistake notebooks—is automatically verified in headless Chromium/Edge at **390×844px mobile viewport with 0 horizontal overflow** and touch-friendly controls.
- **Zero Backend, Total Privacy**: Learning progress, mistake history, and spaced-repetition schedules stay 100% local in the browser's `localStorage`, with one-click JSON export/import for transferring records between phone and computer.

---

## Core Features & Dual-Division Architecture

1. **Seamless Grades 7–12 Dual-Division Switching + Junior A++ Senior-High Bridge**
   - One-click top navigation switches between **Senior High ([`index.html`](./index.html), Grades 10–12)** and **Junior High ([`junior/index.html`](./junior/index.html), Grades 7–9)** while keeping separate progress namespaces (`tw_hs_*` vs. `tw_jh_*`).
   - **Junior A++ (`advanced`) Senior-High Preview Bridge**: Every Junior High unit includes a `seniorBridge` card that connects high-achieving middle-schoolers straight into Senior High foundational topics (`?level=basic`), building a seamless 6-year learning pathway.
2. **4-Tier Global Difficulty Switcher**
   - `Basic`: Foundational concepts & remedial scaffolding (Junior `C → B`).
   - `Standard` (default): Core exam literacy, cross-topic synthesis & common traps (Junior `B+ → A`).
   - `Advanced`: High-level derivations, `[Extended]` enrichment & Junior `A++` Senior-High bridge.
   - `Random`: Mixed-difficulty blind review across units.
3. **Visual-First Learning (Zero Walls of Text)**
   - **1,709 Inline `<svg>` Teaching Diagrams**: Every diagram supports one-click **hide-labels self-testing (`.svg-anno`)** and a zoomable **Lightbox** (with unique `<defs>` ID prefixing), verified via browser `getBBox()` for zero text overlap and zero clipping.
   - **Native HTML5 MathML (`<math>`)**: Complex equations, fractions, integrals, matrices, and vectors render offline with zero external math CDN.
   - **60+ Interactive Canvas Labs**: Drag sliders to manipulate physics waves, chemical titrations, action potentials, H-R diagrams, economic deadweight loss (DWL), English syntax trees, and classical poetry prosody.
4. **5× Hybrid Question Bank + SM-2 Spaced Repetition (SRS) + Multi-Variable Experiment Charts**
   - Combines curated original literacy/reading questions with **deterministic parametric generators** (`0 NaN`, 4 strictly distinct options, balanced A/B/C/D).
   - **[`shared/srs-engine.js`](./shared/srs-engine.js)**: Built-in **SM-2 Spaced Repetition** (`1 → 3 → 6 → round(interval × ease)` days) plus **Round-Robin Template De-clustering** so consecutive questions never repeat the same generator template.
   - **[`shared/stem-diagram.js`](./shared/stem-diagram.js)**: Dynamic parametric `<svg>` line/bar chart generator enabling real multi-variable control-group STEM experiment questions.
   - Round-based practice (10/20/30 Q), paginated browse-all, automatic option shuffling (remapping answer keys & per-option wrong-answer analysis), and a cross-subject **Personal Mistake Notebook ([`mistakes/`](./mistakes/index.html))**.

---

## Curriculum Overview (Grades 7–12)

### Senior High Division (Grades 10–12 — All 10 Subjects Complete)
| Domain | Subject | Path | Highlights & Scale (18 Units Each) |
| :---: | :--- | :--- | :--- |
| Languages | **Chinese** | [`chinese/`](./chinese/index.html) | 15 Core Classical Texts + 186 original/public-domain reading passages, 108 SVGs, 4 Canvas labs, 684 Q |
| Languages | **English** | [`english/`](./english/index.html) | 186 original long & Text A/B dual-text passages, 108 syntax SVGs, 4 Canvas labs (12-Tense, Syntax Tree, Conditionals, Discourse), 684 Q |
| STEM | **Mathematics** | [`math/`](./math/index.html) | Math A/B & Elective Calculus/Vectors, native MathML, 90 SVGs, 3 Math labs, 900 Q |
| STEM | **Physics** | [`physics/`](./physics/index.html) | Required + Elective I–V, 108 SVGs + MathML, 4 Canvas labs, SM-2 SRS + dynamic multi-variable experiment charts, 684 Q |
| STEM | **Chemistry** | [`chem/`](./chem/index.html) | Required + Elective I–V, 179 SVGs, confusion tables, interactive labs, 762 Q |
| STEM | **Biology** | [`bio/`](./bio/index.html) | Required + Elective I–IV, 108 SVGs + MathML, 4 labs (Hardy-Weinberg, Action Potential, Michaelis-Menten, Logistic Growth), 684 Q |
| Science | **Earth Science** | [`earth/`](./earth/index.html) | Astronomy, Geology, Atmosphere & Ocean, 108 SVGs, 4 labs (H-R Diagram, 3-Station Epicenter, Foehn Sounding, Isotope Dating/Tsunami), 684 Q |
| Humanities | **History** | [`history/`](./history/index.html) | Taiwan, East Asia & World History, 108 SVGs, 4 labs (Sync Timeline, Silver Trade, Institution Radar, Anachronism Detector), 684 Q |
| Humanities | **Geography** | [`geo/`](./geo/index.html) | Physical, Human & GIS Spatial Analysis, 108 SVGs, 4 GIS/Climate labs, 720 Q |
| Humanities | **Civics & Society** | [`civics/`](./civics/index.html) | Law, Politics & Economics, 108 SVGs + MathML, 4 labs (Supply/Demand DWL, Election Seats, Inheritance, Lorenz/Comparative Advantage), 684 Q |
| Hub | **Mistake Notebook** | [`mistakes/`](./mistakes/index.html) | Auto-syncs wrong answers across all 10 subjects with SM-2 SRS due badges + drag/paste image cards |

### Junior High Division (Grades 7–9 — All 6 Subjects Complete · Exam Prep & A++ Senior-High Bridge)
Entry portal: **[`junior/index.html`](./junior/index.html)**
- ✅ **Junior Chinese** ([`junior/chinese/`](./junior/chinese/index.html)): Grades 7–9, 18 units, 108 SVGs, 4 interactive labs, 252 static Q (185+ reading passages) + 54 generators, **25-Question Blind CAP Mock Exam**, SM-2 SRS, and A++ Senior-High bridge.
- ✅ **Junior English** ([`junior/english/`](./junior/english/index.html)): Grades 7–9, 18 units, 108 syntax SVGs, 4 interactive Canvas labs (12-Tense Timeline, Clause Builder, Active↔Passive & Emotion Participles, Dual-Text/Chart 30s Skimming), 216 static Q (**182 original English reading passages** + Text A/B dual-texts) + 54 deterministic grammar generators, **25-Question Blind CAP Mock Exam**, SM-2 SRS, and A++ Senior-High English bridge.
- ✅ **Junior Mathematics** ([`junior/math/`](./junior/math/index.html)): Grades 7–9, 18 units, 108 SVGs + native MathML, 4 interactive geometry/function/statistics Canvas labs, 216 static Q + 54 deterministic parametric generators (incl. 18 dynamic `TW_STEM_SVG` chart-reading templates), **25-Question Blind CAP Mock Exam**, SM-2 SRS, and A++ Senior-High Math bridge.
- ✅ **Junior Physics & Chemistry** ([`junior/science/`](./junior/science/index.html)): Grades 8–9, 12 units, 72 SVGs + native MathML, 4 interactive labs (Convex Lens Optics, Archimedes Buoyancy, Series/Parallel Ohm's Law Circuits, Acid-Base Titration pH Curve), 144 static Q + 36 generators (incl. 23 dynamic `TW_STEM_SVG` experiment charts), **25-Question Blind CAP Mock Exam**, SM-2 SRS, and dual A++ bridges to Senior Physics & Chemistry.
- ✅ **Junior Social Studies** ([`junior/social/`](./junior/social/index.html)): Grades 7–9, 18 units (6 History + 6 Geography + 6 Civics with domain quick-filter), 108 SVGs, 4 interactive labs (Global Timezones, Climate Climograph, Supply/Demand Price Controls, Sync Timeline), 216 static Q + 54 generators (incl. 26 dynamic `TW_STEM_SVG` charts), **25-Question Blind CAP Mock Exam**, SM-2 SRS, and tri-directional A++ bridges to Senior History, Geography & Civics.
- ✅ **Junior Biology & Earth Science** ([`junior/bio-earth/`](./junior/bio-earth/index.html)): Grade 7 Biology + Grade 9 Earth Science (12 units with domain filter), 72 SVGs + native MathML, 4 interactive labs (Punnett/ABO Genetics, Enzyme/Blood-Glucose Homeostasis, Moon Phases/Eclipses/Tides, Pressure Winds & Seasons), 144 static Q + 36 generators (incl. 23 dynamic `TW_STEM_SVG` charts), **25-Question Blind CAP Mock Exam**, SM-2 SRS, and dual A++ bridges to Senior Biology & Earth Science.

---

## Quick Start (Zero Install — Double-Click & Learn)

### Option 1: Online (GitHub Pages — Mobile & Desktop)
Open directly in any browser (no login, no ads):
👉 **[https://shaojuchiu.github.io/tw-highschool-lab/](https://shaojuchiu.github.io/tw-highschool-lab/)**

### Option 2: 100% Offline Bundle (Ideal for Rural Schools, Offline Phones & USB Sharing)
1. Download the pre-packaged offline ZIP from **[GitHub Releases](https://github.com/Shaojuchiu/tw-highschool-lab/releases)** (or clone via `git clone https://github.com/Shaojuchiu/tw-highschool-lab.git`).
2. Extract anywhere and open [`index.html`](./index.html) directly in Chrome, Edge, Firefox, or Safari.
3. Optional local dev server:
   ```bash
   python -m http.server 8080
   # or
   npx serve .
   ```

---

## Adapt This Blueprint for Your Country & Language

We warmly encourage teachers, students, NGOs, and open-source builders in **any country** to fork this noncommercial architecture and adapt it for your local curriculum (e.g., CBSE, IGCSE, GCSE, AP/SAT, IB, Gaokao, CSAT, EJU, ENEM, WAEC):

1. **Reuse the Zero-Dependency Engine Directly**: Keep `shared/design-system.css`, `shared/srs-engine.js`, `shared/stem-diagram.js`, the subject UI templates (`<subj>/index.html`), and the CI verification script (`scripts/verify.mjs`).
2. **Swap Only the Data Modules**: Replace `data/grade*.js` and `data/qbank_g*.js` with original lessons, SVG diagrams, and parametric question generators in your language and curriculum.
3. **Follow the AI-Ready Engineering Specs**: Read **[AGENTS.en.md](./AGENTS.en.md)** and **[SKILL.en.md](./SKILL.en.md)**—they contain complete schemas, copyright safety boundaries, SVG `getBBox()` rules, and mobile 390px constraints so both human teams and AI coding agents can build high-quality localized editions reliably.
4. **Verify Automatically Before Publishing**: Run `node scripts/verify.mjs --browser` to validate syntax, generator variants, SVG IDs, offline safety, and 390px mobile layout in seconds.

---

## Architecture & Repository Layout

```text
.
├── index.html                  # Senior High portal (Grades 10–12), division switcher & JSON backup
├── junior/                     # Junior High division (Grades 7–9 · All 6 Subjects + A++ Bridge)
│   ├── index.html              # Junior High portal & progress dashboard
│   ├── chinese/                # Junior Chinese (18 units, 108 SVGs, 4 labs, Mock CAP 25Q, SRS)
│   ├── english/                # Junior English (18 units, 108 SVGs, 4 labs, 182 reading Qs, SRS)
│   ├── math/                   # Junior Math (18 units, 108 SVGs, 4 Canvas labs, Mock CAP 25Q, SRS)
│   ├── science/                # Junior Physics & Chem (12 units, 72 SVGs, 4 labs, 23 chart gens, SRS)
│   ├── social/                 # Junior Social Studies (18 units H/G/C, 108 SVGs, 4 labs, 26 chart gens, SRS)
│   └── bio-earth/              # Junior Bio & Earth Sci (12 units, 72 SVGs, 4 labs, 23 chart gens, SRS)
├── shared/
│   ├── design-system.css       # Shared design tokens, typography & accessible RWD styles
│   ├── srs-engine.js           # Shared SM-2 spaced repetition + anti-template-streak round selector
│   └── stem-diagram.js         # Shared dynamic multi-variable STEM experiment SVG chart builder
├── mistakes/
│   └── index.html              # Cross-16-subject (10 Senior + 6 Junior) personal mistake notebook with SRS tracking
├── chinese/ english/ math/ physics/ chem/ bio/ earth/ history/ geo/ civics/
│   ├── index.html & <subj>.css # Zero-build subject UI, Canvas labs & quiz engine
│   └── data/                   # grade1~3.js & qbank_g1~3.js (loaded via <script> for file:// safety)
├── scripts/verify.mjs          # Zero-dependency Node + headless browser E2E verifier
├── .github/workflows/          # Automated CI verify, GitHub Pages deploy & offline ZIP release
├── AGENTS.md / AGENTS.en.md    # Governance, multi-agent QA & curriculum rules
├── SKILL.md / SKILL.en.md      # Technical schema, SVG/MathML & SRS/STEM diagram handbook
├── CONTRIBUTING.md / .en.md    # Contribution & international localization guide
├── LICENSE / LICENSE-CONTENT.md / LICENSE-CONTENT.en.md
└── README.md / README.zh-CN.md / README.en.md
```

---

## Copyright Hygiene & Originality Standards

- **100% Original Lessons, Passages, Explanations & SVGs**: All modern reading texts, English long/dual-text passages, step-by-step explanations, confusion tables, and SVG diagrams are original. Classical texts use public-domain works only.
- **Zero Third-Party Copyrighted Material**: Never copy copyrighted news/journal articles, modern literary excerpts still under copyright, commercial prep-book explanations, or textbook illustrations.

---

## Security & Privacy

- **Zero Backend, Zero Tracking & Full-Site CSP**: All 19 HTML pages enforce a zero-exfiltration `Content-Security-Policy` (`connect-src 'none'`); progress and mistake history (`tw_hs_*` / `tw_jh_*`) stay 100% local in the browser, with a 1 MB / key-whitelist / prototype-pollution-guarded JSON backup importer and anti-iframe clickjacking notice.
- **Supply-Chain Hardening**: `scripts/verify.mjs` sandboxes data scripts in `node:vm` (`codeGeneration: { strings: false, wasm: false }`) and scans all SVGs for XSS tags/handlers; GitHub Actions CI runs with least-privilege `contents: read`. See **[SECURITY.md](./SECURITY.md)** for full details and private vulnerability reporting.

---

## Dual Noncommercial License (Not MIT)

To protect this open educational resource from unauthorized commercial exploitation while maximizing free public benefit:

- **Source Code (HTML / CSS / JS / Verification Scripts)**: **[PolyForm Noncommercial License 1.0.0](./LICENSE)** (`PolyForm-Noncommercial-1.0.0`).
- **Educational Content (Lessons, Question Banks, Passages, Explanations, SVG Diagrams)**: **[CC BY-NC-SA 4.0](./LICENSE-CONTENT.en.md)** (`CC-BY-NC-SA-4.0`).

- **Freely Permitted (No Prior Approval Needed)**: Personal self-study, public/non-profit school teaching, homeschooling, study groups, and noncommercial community forks/localizations (with attribution and ShareAlike).
- **Commercial Use Strictly Requires Prior Written Consent**: For-profit tutoring centers/cram schools, paid online courses, ad-monetized websites/apps, commercial publishing, or integration into paid products require prior written permission from the author (`Shaojuchiu`) via [GitHub Issues](https://github.com/Shaojuchiu/tw-highschool-lab/issues).

---

## Contributing

We welcome educators, students, translators, and developers worldwide! Please read **[CONTRIBUTING.en.md](./CONTRIBUTING.en.md)**, **[AGENTS.en.md](./AGENTS.en.md)**, and **[SKILL.en.md](./SKILL.en.md)**, then run `node scripts/verify.mjs` before opening a Pull Request.
