# 參與貢獻指南（Contributing Guide）

> **語言切換**：**繁體中文** ｜ [English (Global Localization Guide)](./CONTRIBUTING.en.md)

歡迎台灣、中國大陸與全球華文師生及開發者一起改進這套免費、**100% 離線且手機友善（390px）** 的國高中全科互動學習網！也歡迎各國貢獻者閱讀英文版指南將此架構本地化以造福當地學子。

---

## 1. 回報錯題、勘誤或改進建議（免寫程式）

歡迎直接開啟 **GitHub Issue**，並盡量提供以下資訊以加快修正：
- **科目與年級分冊**：例如「物理 / 高二下 Ch4」或「英文 / qbank_g2」
- **單元或題號／題幹關鍵字**：方便快速定位到 `data/grade*.js` 或 `data/qbank_*.js`
- **問題說明與正確依據**：例如公式符號筆誤、法規更新、選項歧義或 SVG 標註文字遮擋

---

## 2. 提交程式碼或題庫 Pull Request

提交 PR 前請遵守本專案核心規範（詳見 [AGENTS.md](./AGENTS.md) 與 [SKILL.md](./SKILL.md)）：

### 必守紅線
1. **100% 原創與版權清潔**：
   - 嚴禁貼入受著作權保護之現代作家文章、英文外電新聞原文、坊間參考書／補習班詳解或教科書圖片。
   - 閱讀測驗長文一律須為原創撰寫（古文僅限公有領域原文，語譯與解析須原創）。
2. **純前端零外部依賴**：
   - 禁止引入任何外部 CDN（字型、圖示、KaTeX/MathJax、第三方 JS），確保雙擊 `index.html`（`file://`）100% 離線可用。
   - 嚴禁硬編碼任何本機絕對路徑（如 `C:\Users\...`、`G:\...`）。
3. **檔案隔離與單一事實來源**：
   - 各科修改限於該科資料夾內（如 `physics/`）；`code` 欄位不重複帶入 `semesterLabel` 前綴。
4. **授權同意**：
   - 提交 PR 即表示您同意所貢獻之程式碼以 `PolyForm Noncommercial 1.0.0`、教學內容以 `CC BY-NC-SA 4.0` 隨本專案一併發布。

---

## 3. 提交前執行自動化驗證

本倉庫內建零相依 Node.js 驗證腳本，提交 PR 前請於倉庫根目錄執行：

```bash
# 全 10 科資料結構、產生器變體、SVG ID、路徑與版權掃描（CI 自動執行）
node scripts/verify.mjs

# 本機加跑無頭瀏覽器（Edge/Chrome）SVG getBBox() 與 390px 手機版溢位稽核（選用）
node scripts/verify.mjs --browser
```

確認退出碼為 `0`（0 FAIL）後再推送分支並建立 Pull Request。
