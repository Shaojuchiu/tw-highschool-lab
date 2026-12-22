# Contributing & Global Localization Guide

> **Languages**: [繁體中文](./CONTRIBUTING.md) ｜ **English**

Thank you for helping expand free, **100% offline**, **smartphone-friendly** interactive secondary education aligned with **UN SDG 4 (Quality Education)** and **UN SDG 10 (Reduced Inequalities)**!

---

## 1. Report Errors, Typos, or Curriculum Updates (No Coding Required)

Open a **GitHub Issue** with:
- **Division & Subject**: e.g., `Senior Physics / Grade 1 Ch2` or `Junior Chinese / qbank_g8`
- **Unit / Question ID or Keyword**: helps locate the exact entry in `data/grade*.js` or `data/qbank_*.js`
- **Issue & Evidence**: formula typo, ambiguous option, outdated law/fact, or SVG label overlap on mobile

---

## 2. Localize / Fork This Idea for Your Own Country & Language

You are warmly encouraged to take this architecture and build a localized noncommercial edition for students in your own country (e.g., India, Southeast Asia, Africa, Latin America, Europe):
1. **Zero-Cost Infrastructure**: Pure HTML/CSS/Vanilla JS hosts for free on GitHub Pages and works **100% offline via `file://`** (can be distributed on USB drives, school LANs, or downloaded directly onto budget smartphones).
2. **Start from Our Engineering Handbook**: Read [AGENTS.en.md](./AGENTS.en.md) and [SKILL.en.md](./SKILL.en.md) for the complete data schema, `shared/srs-engine.js` (SM-2 spaced repetition + anti-template-streak), `shared/stem-diagram.js` (dynamic experiment SVGs), and mobile 390px guidelines.
3. **Keep Attribution & Noncommercial Terms**: Preserve attribution to this project and release your localized derivative under `PolyForm Noncommercial 1.0.0` (code) and `CC BY-NC-SA 4.0` (educational content). Feel free to open a GitHub Issue to share your localized edition so we can list it!

---

## 3. Submitting Code or Question-Bank Pull Requests

Before opening a PR, please ensure all mandatory standards are met:
1. **100% Original & Copyright-Clean**:
   - Never copy copyrighted news/journal articles, copyrighted modern literature, commercial prep-book explanations, or textbook illustrations.
   - All modern reading passages, explanations, and SVG diagrams must be original (classical texts must be public domain).
2. **100% Offline & Smartphone-Ready (390px)**:
   - Zero external CDNs (no remote fonts, icon libraries, or KaTeX/MathJax).
   - Relative paths only; zero hardcoded local paths (`C:\...`, `G:\...`).
   - Verify zero horizontal overflow at `390px` smartphone width.
3. **File Isolation & License Agreement**:
   - Keep subject changes scoped to that subject's folder.
   - By submitting a PR, you agree that contributed code is licensed under `PolyForm Noncommercial 1.0.0` and educational content under `CC BY-NC-SA 4.0`.

---

## 4. Run Automated Verification Before Pushing

```bash
# Full static, parametric generator (20 variants each), SRS, SVG, offline & license check
node scripts/verify.mjs

# Optional: Headless Edge/Chrome 390px smartphone E2E check
node scripts/verify.mjs --browser
```

Ensure the command exits with code `0` (`ALL CHECKS PASSED (0 FAIL)`) before creating your Pull Request.
