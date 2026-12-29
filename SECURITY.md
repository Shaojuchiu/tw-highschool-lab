# Security Policy（安全性與隱私保護政策）

## 官方正版網址
- **國高中互動（Grades 7–12・108 課綱完全中學）**：https://shaojuchiu.github.io/tw-highschool-lab/
- **姊妹專案・國小互動（Grades 1–6＋小一注音先修）**：https://shaojuchiu.github.io/tw-elementary-lab/
- 本站為 **100% 純前端離線專案**，免費、無廣告、免註冊、零追蹤器；任何要求付費、登入帳號或夾帶廣告之站點皆非官方版本。

## 內建資安與供應鏈防線
1. **零後端、零個資收集與全站防外傳 CSP**：全站 19 個正式 HTML 頁面均已宣告 `<meta http-equiv="Content-Security-Policy">`（`default-src 'none'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'`），無後端伺服器、無第三方追蹤腳本與外部 CDN；作答進度與錯題履歷（`tw_hs_*`、`tw_jh_*`）僅存於使用者本機瀏覽器 `localStorage`。
2. **備份匯入加固與防第三方 iframe 盜框**：高中部與國中部首頁 `importAllSiteBackup()` 實施選檔前 1 MB 上限、鍵名正則白名單（僅限 `tw_hs_*`／`tw_jh_*`）、鍵數與單鍵大小限制，並於 `JSON.parse` 剔除 `__proto__`/`constructor`/`prototype`；同時內建 `window.top !== window.self` 偵測橫幅防範外部網站以 iframe 盜嵌夾帶廣告。
2. **PR 審查與驗證腳本沙箱加固**：
   - `scripts/verify.mjs` 載入各科 `data/*.js` 前先靜態攔截原型逃逸與危險執行模式（`__proto__`、`.constructor`、`eval`/`Function`、`require`/`child_process`/`process.*`），並以 `Object.create(null)` 根物件、V8 `codeGeneration: { strings: false, wasm: false }` 與 5 秒執行逾時強化 `node:vm` 隔離，降低本機與 CI 審查外部 PR 時之逃逸風險。
   - 全站內嵌 `<svg>` 教學圖解皆強制掃描禁止 `<script>`、`<foreignObject>`、`on*=` 行內事件與 `javascript:`／外部 `xlink:href`，杜絕供應鏈型 XSS。
3. **GitHub Actions CI 最小權限**：`.github/workflows/verify.yml` 強制宣告 `permissions: contents: read` 與 `persist-credentials: false`。
4. **同源風險提醒**：`tw-highschool-lab` 與 `tw-elementary-lab` 同駐 `shaojuchiu.github.io` 網域下共享瀏覽器 Origin；兩專案維持嚴格命名空間隔離（`tw_hs_*`／`tw_jh_*` vs `tw_el_*`），未來正式對外規模化營運時建議以獨立子網域分離 Origin，並為全站 HTML 頁面補齊嚴格 CSP（`script-src 'self'; connect-src 'none'`）。

## 漏洞通報方式
若發現任何 XSS、SVG 注入、驗證腳本逃逸或隱私風險，**請勿直接於公開 Issue 揭露攻擊細節**：
- 請透過 GitHub 倉庫 **Security → Advisories → Report a vulnerability**（Private Vulnerability Reporting）私密通報；若尚未啟用，請先開立不含 PoC 的聯繫 Issue 通知維護者（`Shaojuchiu`）。
- 收到通報後將優先於 7 日內確認並發布修補。
