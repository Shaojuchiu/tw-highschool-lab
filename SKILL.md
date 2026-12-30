---
name: tw-hs-interactive-v2
description: >-
  台灣國高中全科互動學習網（7–12 年級完全中學・108 課綱・開源非商業專案）之標準開發、擴充與驗收技能。
  適用於新增／升級高中部與國中部 v2 學科模組、撰寫講義與 SVG 教學圖、擴充 5 倍混合題庫產生器、
  實作國中 A++ 高中先修銜接、維護雙學部狀態互通與 GitHub Pages 發布前稽核。
---

# 台灣國高中全科互動學習網（7–12 年級雙學部 v2 開源標準開發技能）

> **語言切換**：**繁體中文** ｜ [English (SKILL.en.md)](./SKILL.en.md)

本專案為實踐 **UN SDG 4（優質教育）** 與 **UN SDG 10（減少不平等）** 之免費開放教育資源（OER），於 **GitHub + GitHub Pages 公開開源**，採「**高中部（10–12 年級・學測／分科）**＋**國中部（7–9 年級・會考與 A++ 高中先修）**」同倉雙學部架構。所有新增內容皆須同時滿足「教學品質」、「離線零依賴」、「自動化零錯誤驗收」與「非商業版權清潔」四大底線。

## 1. 授權與版權紅線（必守）
- **雙軌非商業授權**：
  - 程式碼（HTML / CSS / JS）：`PolyForm Noncommercial 1.0.0`
  - 教材內容（講義、題庫、詳解、SVG 圖解）：`CC BY-NC-SA 4.0`
  - **商業使用必須事先取得原作者書面同意**（包含營利補習班、付費課程、商業網站轉載或收費軟體內嵌）。不得擅自改為允許無條件商用的 MIT 授權。
- **版權清潔與大考試題精準分級（依台灣《著作權法》第 9 條第 1 項第 5 款、第 54 條）**：
  - **綠燈（可收）**：(1) 100% 原創與參數化生成之講義、題目、詳解、SVG 與 Canvas 實驗室（主軸）；(2) 不含第三方受保護引文／圖片之純大考數理／觀念／公版古文史料題幹，或改編考點仿作題，且**詳解與配圖必為 100% 原創撰寫／重繪**。
  - **紅燈（嚴禁，防侵權與 GitHub DMCA）**：(1) 大考試題中引用之第三方受保護現代文選、英文外電／期刊長文、新聞報導、攝影照片與教科書／論文原圖（長文閱讀一律原創撰寫，或外連大考中心官方歷屆試題 PDF）；(2) 任何坊間參考書、出版社或補習班之詳解與插圖（第 9 條不含詳解）。
  - 嚴禁在 repo 檔案中寫入本機絕對路徑（`C:\...`、`G:\...`）、個人資料、API Key 或暫存檔。

## 2. 雙學部標準 v2 學科目錄與資料契約
全站以獨立分頁管理雙學部：**高中部**（根目錄 `index.html` 與 `<subj>/` 10 科）與 **國中部**（`junior/index.html` 與 `junior/<subj>/`），共用 `shared/design-system.css` 且嚴格隔離資料檔與儲存鍵：

```text
高中部：<subj>/                   國中部：junior/<subj>/
├── index.html                   ├── index.html          # 會考四難度＋A++ 高中先修銜接＋4 大互動實驗室
├── <subj>.css                   ├── <subj>.css          # 擴展自 ../../shared/design-system.css
└── data/                        └── data/
    ├── grade1.js ~ grade3.js        ├── grade7.js ~ grade9.js   # window.JH_<SUBJ>_DATA_G7~G9（6 冊 18 單元）
    └── qbank_g1.js ~ qbank_g3.js    └── qbank_g7.js ~ qbank_g9.js # window.JH_<SUBJ>_EXTRA_G7~G9
```

### 國中部專屬設計規範（會考導向 × A++ 高中先修銜接）
- **會考友善四難度**：沿用 `basic | standard | advanced | random` 鍵值，介面呈現為 `基礎打底（C→B）`、`會考精熟（B+→A，預設）`、`拔尖銜接（A++・高中先修）`、`隨機抽測`。
- **A++ 模式深度引入高中先修與銜接**：國中部每個單元須具 `seniorBridge: { title, desc, href }`，於 `advanced`（A++）模式強調高中先修觀念與 `[超綱延伸]`，並自動以 `../../<subj>/index.html?level=basic` 引導國中生平順切入高中部對應科目的基礎觀念頁。
- **儲存鍵隔離與全站備份互通**：難度偏好共用 `tw_hs_difficulty`；國中部成績與刷題履歷統一使用 `tw_jh_progress_<subj>` 與 `tw_jh_<subj>_qhist`，由 `index.html` 與 `junior/index.html` 的 JSON 備份功能同步涵蓋 `tw_hs_*` 與 `tw_jh_*`。

### 全域資料 Schema
- `window.<SUBJ>_DATA_G{1..3}`：
  - `{ gradeId, gradeLabel, semesters: [{ semesterId, semesterLabel, bookTitle, units: [...] }] }`
  - 單一事實來源（防拼接撞詞）：`unit.code` **僅存 `"Ch1"`～`"Ch6"`**，禁止內含 `"一上"` 等學期前綴；UI 顯示 `bookLabel` 與 `track` 徽章時須去重防重複字樣。
  - `lessons: { basic, standard, advanced }`：各難度含 `{ focus, keyPoints: [{ heading, content, formula, svgCaption, svgDiagram }], quickCheck }`；`advanced` 必含明確標註 `[超綱延伸]` 之內容。
  - `confusions`：每單元至少 2 組 `{ title, compareTable: { headers, rows }, trapAlert }`。
  - `questions`：每單元 8 題（2 basic + 4 standard + 2 advanced），每單元正解 A/B/C/D 精準各 2 題。
- `window.<SUBJ>_EXTRA_G{1..3}`：
  - `{ gradeId, staticByUnit: { [unitId]: [...] }, generators: [...] }`
  - `staticByUnit`：每單元 6～8 題原創素養題（`questionType: "literacy"` 或語文科 `"reading"`），每冊 A/B/C/D 均勻分布。
  - **語文科（國文／英文）高密度閱讀測驗 `passage` 契約**：
    - `grade1~3.js` 每單元至少 4 題、`qbank_g1~3.js` `staticByUnit` 100%（全科 ≥ 180 題）須附帶 `passage: { title, meta, blocks: [{ label, body }] }`（單文本 1 block；甲乙雙文本／Text A & B 2 blocks）；前端介面須提供書卷／閱讀文本框（桌機雙欄並排、390px 手機單欄 0 溢位、A+/A- 字級切換、摺疊展開與一鍵「僅看閱讀測驗題」篩選）。
    - 嚴守版權分級：國文採公版古文＋100% 原創現代長文（禁貼逝世未滿 50 年作家原文）；英文長文一律 100% 原創撰寫（禁貼外電期刊原文）。
  - `generators`：每單元 3 組（每冊 18 組，全科 54 組），每組 `{ templateId, unitId, difficulty, isExtended, title, defaultCount: 8, build(variantIndex) }`。
  - **`build(variantIndex)` 回傳必填欄位**：`id`（`<templateId>-v${variantIndex + 1}`）、`templateId`、`unitId`、`questionType: "parametric"`、`difficulty`、`isExtended`、`sourceTag`、`stem`、`options: [{ label, text } × 4]`、`answer`、`explanation: { steps, conceptBasis, optionAnalysis: { A, B, C, D } }`。

## 3. 全站狀態互通契約
- **4 難度同步**：`localStorage['tw_hs_difficulty']` 支援 `basic | standard | advanced | random`，優先讀取 `?level=` 並對無效值回退 `standard`；跨頁導覽自動附帶 `?level=<currentLevel>`。
- **單科進度鍵**（供首頁儀表板讀取）：`tw_hs_progress_<subj>` 必寫入 `{ score: correct, total: answered, correct, answered, updatedAt, level }`（`score` 為答對題數、`total` 為已作答題數，禁止將百分比寫入 `score`）。
- **刷題履歷鍵**（供跨 16 科錯題本 `mistakes/index.html` 同步）：高中部使用 `tw_hs_<subj>_qhist`、國中部使用 `tw_jh_<subj>_qhist`，結構為 `{ [qId]: { status, correctCount, wrongCount, updatedAt } }`；批次批改（`submit-all`）對未作答或已批改題目禁止重複累加計數。

## 4. 視覺、SVG、MathML 與前端防呆清單
- **100% 離線與相對路徑**：零外部 CDN（含字型、圖示、KaTeX/MathJax），所有 UI 圖示用內嵌 `<svg>`，所有資源用相對路徑（同時支援 `file://` 與 GitHub Pages 子路徑）。
- **原生 MathML**：複雜分式、根號、積分、上下標與向量採 `<math xmlns="http://www.w3.org/1998/Math/MathML">...</math>` 搭配乾淨 Unicode。
- **SVG 品質底線**：
  - 統一 `viewBox="0 0 480 260"`，座標最多小數 1 位，文字置於 `x: 12..468`、`y: 16..248` 安全區內。
  - 可隱藏標註置於 `<g class="svg-anno">`，CSS 必設 `.is-hide-anno .svg-anno { opacity: 0 !important; visibility: hidden !important; }`。
  - 所有 `<defs>` 內 `id` 必加單元前綴全域唯一（如 `<subj>-<unitId>-arr1`）。
  - Lightbox 開啟時必須對複製進燈箱的 `<defs>` `id` 與 `url(#...)` / `href="#..."` 做唯一前綴重寫去重，關閉時清空容器 DOM。
- **刷題、SRS 間隔重複與多變因圖表題防呆**：
  - 採回合制（10/20/30 題）＋分頁瀏覽全部（15/頁），禁止一次塞數百題進 DOM。
  - **共用 SRS 記憶曲線與防同模板連抽（`shared/srs-engine.js`）**：新科與升級頁面統一引入 `TW_SRS`（`recordAnswer` 維護 SM-2 間隔 1→3→6 天、`selectSmartRound` 依「曾錯 > 到期複習 > 未做 > 已排程」排序並強制分散相同 `templateId`，根治同產生器連刷顯露句式規律）。
  - **多變因數理實驗圖表題（`shared/stem-diagram.js`）**：數理化生地科產生器優先引入 `TW_STEM_SVG.lineChart` / `barChart` 依當下參數動態輸出實驗組 vs 對照組 `<svg>` 圖表至 `q.svgDiagram`，提升大考素養判圖真實度。
  - 預設選項隨機洗牌，同步重映 `answer`、`optionAnalysis` 鍵名與詳解內文字母引用（`remapOptionRefs`）；出題時詳解內文應直接寫觀念與數值，避免字面「選項 A」。
  - 產生器 `variantIndex = 0..29` 必保 0 `NaN`、陣列索引 `% arr.length` 防越界、四選項天生嚴格互異（禁止「誤算 1」類露餡後綴）。
  - `[hidden] { display: none !important; }`；390px 手機版 `.ds-diff-switcher` 改 2×2 Grid、卡片網格採 `minmax(0, 1fr)` 與 `min-width: 0`，達成 0 水平溢位。

## 5. 自動化驗收與開源收官檢查（CI 基準）
每次新增學科或合併開源 PR 前，須通過以下全量檢查（以跨模型 `@verifier` 或未來 GitHub Actions CI 執行）：
1. **Node 靜態與壓測**：所有資料檔零語法錯誤、MathML 標籤平衡、`<defs>` ID 全域唯一、全部 54 組產生器 `v = 0..29` 零例外／零 `NaN`／四選項互異／答案均勻分布。
2. **真實瀏覽器稽核（Headless Edge/Chromium）**：
   - `consoleErrors = 0`、`externalRequests = 0`、`hiddenVisible = 0`。
   - 桌機（1366px）與手機（390px）全分頁 `overflowEls = 0`。
   - 全部內嵌 SVG 真實 `getBBox()` 檢測 `overlaps = 0`、`clips = 0`。
   - `.svg-anno` 切換、Lightbox 去重與 DOM 清空、互動實驗室滑桿與 Canvas 渲染、選項洗牌 `mismatch = 0`、首頁與錯題本 `qhist` 同步全綠。
   - DOM 渲染文字重詞稽核（`/([\u4e00-\u9fffA-Za-z0-9]{2,6})\s+\1/`）確認無前綴拼接撞詞。
3. **資安與供應鏈治理基準（詳見 `SECURITY.md`）**：
   - 全站 19 個正式 HTML 頁面強制宣告防外傳 CSP（`default-src 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'`）；雙學部首頁 JSON 備份匯入實施 1 MB 上限、鍵名正則白名單（`tw_hs_*`／`tw_jh_*`）與原型污染過濾，並內建防第三方 `<iframe>` 盜框橫幅。
   - `scripts/verify.mjs` 以靜態高危語法攔截＋`node:vm`（`Object.create(null)`、`codeGeneration: { strings: false, wasm: false }`、5 秒逾時）與全站 SVG XSS 掃描防護 PR 供應鏈；`.github/workflows/verify.yml` 維持 `permissions: contents: read` 與 `persist-credentials: false`。
