#!/usr/bin/env node
/**
 * 台灣高中全科互動學習網（108 課綱全 10 科 v2）統一自動化驗證腳本
 *
 * 用法：
 *   node scripts/verify.mjs                  # 全 10 科資料、產生器、SVG、路徑、CDN、授權頁尾驗證（CI 預設）
 *   node scripts/verify.mjs --browser        # 額外啟動本機無頭 Edge/Chrome 執行 390px RWD 與控制台 0 錯誤檢查
 *   node scripts/verify.mjs --browser=math,index,mistakes  # 指定瀏覽器檢查頁面
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const SUBJECTS = [
  { id: 'chinese', globalPrefix: 'CHINESE', name: '國文' },
  { id: 'english', globalPrefix: 'ENGLISH', name: '英文' },
  { id: 'math', globalPrefix: 'MATH', name: '數學' },
  { id: 'physics', globalPrefix: 'PHYSICS', name: '物理' },
  { id: 'chem', globalPrefix: 'CHEM', name: '化學' },
  { id: 'bio', globalPrefix: 'BIO', name: '生物' },
  { id: 'earth', globalPrefix: 'EARTH', name: '地科' },
  { id: 'history', globalPrefix: 'HISTORY', name: '歷史' },
  { id: 'geo', globalPrefix: 'GEO', name: '地理' },
  { id: 'civics', globalPrefix: 'CIVICS', name: '公民與社會' },
];

const JUNIOR_SUBJECTS = [
  { id: 'chinese', dir: 'junior/chinese', globalPrefix: 'JH_CHINESE', name: '國中國文', grades: [7, 8, 9] },
  { id: 'english', dir: 'junior/english', globalPrefix: 'JH_ENGLISH', name: '國中英文', grades: [7, 8, 9] },
  { id: 'math', dir: 'junior/math', globalPrefix: 'JH_MATH', name: '國中數學', grades: [7, 8, 9] },
  { id: 'science', dir: 'junior/science', globalPrefix: 'JH_SCIENCE', name: '國中理化', grades: [8, 9] },
  { id: 'social', dir: 'junior/social', globalPrefix: 'JH_SOCIAL', name: '國中社會', grades: [7, 8, 9] },
  { id: 'bio-earth', dir: 'junior/bio-earth', globalPrefix: 'JH_BIO_EARTH', name: '國中生物地科', grades: [7, 9] },
];

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function readText(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    fail(`[MISSING] 找不到檔案：${relPath}`);
    return null;
  }
  return fs.readFileSync(full, 'utf8');
}

function walkFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'scripts') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

const SHARED_STEM_SVG_CODE = fs.existsSync(path.join(ROOT, 'shared/stem-diagram.js'))
  ? fs.readFileSync(path.join(ROOT, 'shared/stem-diagram.js'), 'utf8')
  : '';

const UNSAFE_DATA_PATTERNS = [
  { re: /\b__proto__\b/, label: '__proto__ 原型存取' },
  { re: /(?:\.|\[['"`])constructor\b/, label: '.constructor 原型鏈逃逸' },
  { re: /\b(?:eval|Function)\s*\(/, label: '動態 eval/Function 執行' },
  { re: /\brequire\s*\(/, label: 'require() 呼叫' },
  { re: /\bchild_process\b/, label: 'child_process 呼叫' },
  { re: /\bprocess\s*\.\s*(?:mainModule|env|exit|binding|dlopen)\b/, label: 'Node process 存取' },
];

function checkSvgSecurity(svgText, sourceLabel) {
  if (/<script\b|<foreignObject\b/i.test(svgText)) {
    fail(`[SEC-SVG] ${sourceLabel} 含禁止標籤（<script> 或 <foreignObject>）`);
  }
  if (/\bon[a-z]+\s*=/i.test(svgText)) {
    fail(`[SEC-SVG] ${sourceLabel} 含行內事件處理器（on*=）`);
  }
  if (/javascript:|xlink:href\s*=\s*["']\s*https?:/i.test(svgText)) {
    fail(`[SEC-SVG] ${sourceLabel} 含禁止協定或外部 xlink:href`);
  }
}

function loadGlobalScript(relPath, globalName) {
  const code = readText(relPath);
  if (code == null) return null;
  for (const pat of UNSAFE_DATA_PATTERNS) {
    if (pat.re.test(code)) {
      fail(`[SEC-DATA] ${relPath} 偵測到高危程式碼模式（${pat.label}），已拒絕執行`);
      return null;
    }
  }
  const win = Object.create(null);
  const sandbox = Object.create(null);
  Object.assign(sandbox, {
    window: win,
    globalThis: win,
    Math,
    Date,
    JSON,
    Number,
    String,
    Array,
    Object,
    Boolean,
    RegExp,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
  });
  const ctx = vm.createContext(sandbox, {
    codeGeneration: { strings: false, wasm: false },
  });
  try {
    if (SHARED_STEM_SVG_CODE) {
      vm.runInContext(SHARED_STEM_SVG_CODE, ctx, { filename: 'shared/stem-diagram.js', timeout: 5000 });
    }
    vm.runInContext(code, ctx, { filename: relPath, timeout: 5000 });
  } catch (err) {
    fail(`[SYNTAX] ${relPath} 載入失敗：${err.message}`);
    return null;
  }
  const data = win[globalName];
  if (!data) {
    fail(`[GLOBAL] ${relPath} 未掛載 window.${globalName}`);
    return null;
  }
  return data;
}

function extractUnits(dataObj) {
  if (!dataObj || typeof dataObj !== 'object') return [];
  if (Array.isArray(dataObj.units)) return dataObj.units;
  if (Array.isArray(dataObj.semesters)) {
    return dataObj.semesters.flatMap((sem) => (sem && Array.isArray(sem.units) ? sem.units : []));
  }
  if (Array.isArray(dataObj)) return dataObj;
  const collected = [];
  for (const val of Object.values(dataObj)) {
    if (Array.isArray(val) && val.length && typeof val[0] === 'object' && (val[0].id || val[0].title)) {
      collected.push(...val);
    } else if (val && typeof val === 'object' && Array.isArray(val.units)) {
      collected.push(...val.units);
    }
  }
  return collected;
}

function collectQuestions(obj) {
  const out = [];
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) {
      if (item && typeof item === 'object' && Array.isArray(item.options) && (item.question || item.stem || item.prompt)) {
        out.push(item);
      } else {
        out.push(...collectQuestions(item));
      }
    }
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (k === 'generators' || k === 'questionGenerators' || k === 'extraGenerators') continue;
    if (Array.isArray(v) || (v && typeof v === 'object')) {
      out.push(...collectQuestions(v));
    }
  }
  return out;
}

function collectGenerators(obj) {
  const out = [];
  if (!obj || typeof obj !== 'object') return out;
  if (Array.isArray(obj)) {
    for (const item of obj) {
      if (item && typeof item === 'object' && (typeof item.generate === 'function' || typeof item.build === 'function' || typeof item.fn === 'function')) {
        out.push(item);
      } else if (typeof item === 'function') {
        out.push({ generate: item });
      }
    }
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (Array.isArray(v)) {
      if (/gen/i.test(k)) {
        out.push(...collectGenerators(v));
      } else {
        for (const item of v) {
          if (item && typeof item === 'object' && (typeof item.generate === 'function' || typeof item.build === 'function')) {
            out.push(item);
          }
        }
      }
    } else if (v && typeof v === 'object') {
      out.push(...collectGenerators(v));
    }
  }
  return out;
}

function collectSvgStrings(obj, out = []) {
  if (!obj) return out;
  if (typeof obj === 'string') {
    if (obj.includes('<svg')) out.push(obj);
    return out;
  }
  if (Array.isArray(obj)) {
    for (const v of obj) collectSvgStrings(v, out);
    return out;
  }
  if (typeof obj === 'object') {
    for (const v of Object.values(obj)) collectSvgStrings(v, out);
  }
  return out;
}

function hasBadToken(str) {
  if (typeof str !== 'string') return false;
  return /\bNaN\b|\bundefined\b/.test(str);
}

function normalizeOpt(opt) {
  if (typeof opt === 'string') return opt.trim();
  if (opt && typeof opt === 'object') return String(opt.text ?? opt.label ?? opt.value ?? '').trim();
  return String(opt ?? '').trim();
}

function validateQuestion(q, ctxLabel) {
  const stem = String(q.question ?? q.stem ?? q.prompt ?? '');
  if (!stem.trim()) {
    fail(`[Q] ${ctxLabel} 題幹為空`);
    return;
  }
  if (hasBadToken(stem)) fail(`[Q] ${ctxLabel} 題幹含 NaN/undefined`);

  if (!Array.isArray(q.options) || q.options.length < 2) {
    fail(`[Q] ${ctxLabel} 選項不足`);
    return;
  }
  const opts = q.options.map(normalizeOpt);
  if (opts.some((o) => !o || hasBadToken(o))) {
    fail(`[Q] ${ctxLabel} 選項為空或含 NaN/undefined`);
  }
  const unique = new Set(opts);
  if (unique.size !== opts.length) {
    fail(`[Q] ${ctxLabel} 出現重複選項：${JSON.stringify(opts)}`);
  }

  let ansIdx = -1;
  if (typeof q.answerIndex === 'number') {
    ansIdx = q.answerIndex;
  } else if (typeof q.answer === 'number') {
    ansIdx = q.answer;
  } else if (typeof q.answer === 'string') {
    const letter = q.answer.trim().toUpperCase().replace(/[^A-Z]/g, '');
    if (letter.length === 1) ansIdx = letter.charCodeAt(0) - 65;
  }
  if (ansIdx < 0 || ansIdx >= opts.length) {
    fail(`[Q] ${ctxLabel} 正解無效：${JSON.stringify(q.answer ?? q.answerIndex)}`);
  }

  const expText = typeof q.explanation === 'string'
    ? q.explanation
    : q.explanation && typeof q.explanation === 'object'
      ? JSON.stringify(q.explanation)
      : '';
  if (hasBadToken(expText)) {
    fail(`[Q] ${ctxLabel} 詳解含 NaN/undefined`);
  }
  if (typeof q.svgDiagram === 'string' && q.svgDiagram.includes('<svg')) {
    if (!/viewBox\s*=\s*["'][^"']+["']/i.test(q.svgDiagram)) {
      fail(`[Q-SVG] ${ctxLabel} 動態實驗圖缺少 viewBox`);
    }
    if (hasBadToken(q.svgDiagram)) {
      fail(`[Q-SVG] ${ctxLabel} 動態實驗圖含 NaN/undefined`);
    }
  }
}

function verifySharedEngines() {
  console.log('\n=== 1C. 驗證共用 SRS 推題引擎與多變因實驗圖表引擎 ===');
  const srs = loadGlobalScript('shared/srs-engine.js', 'TW_SRS');
  if (srs) {
    const t0 = Date.UTC(2026, 0, 1);
    const r1 = srs.recordAnswer(null, true, t0);
    const r2 = srs.recordAnswer(r1, true, t0 + srs.DAY_MS);
    const r3 = srs.recordAnswer(r2, true, t0 + 4 * srs.DAY_MS);
    const rWrong = srs.recordAnswer(r3, false, t0 + 10 * srs.DAY_MS);
    if (r1.intervalDays !== 1 || r2.intervalDays !== 3 || r3.intervalDays !== 6 || rWrong.intervalDays !== 0 || rWrong.reps !== 0) {
      fail(`[SRS] SM-2 間隔推算異常：${JSON.stringify({ r1: r1.intervalDays, r2: r2.intervalDays, r3: r3.intervalDays, rWrong: rWrong.intervalDays })}`);
    }
    /* 驗證同模板防連抽（3 種模板各 4 題，抽 10 題不可相鄰重複 templateId） */
    const mockPool = [];
    for (let t = 0; t < 3; t++) {
      for (let k = 0; k < 4; k++) {
        mockPool.push({ id: `t${t}-v${k}`, templateId: `tpl-${t}` });
      }
    }
    const picked = srs.selectSmartRound(mockPool, {}, { limit: 10, rng: () => 0.42, nowMs: t0 });
    for (let i = 1; i < picked.length; i++) {
      if (picked[i].templateId === picked[i - 1].templateId) {
        fail(`[SRS] 防同模板連抽失效：第 ${i} 與 ${i + 1} 題皆為 ${picked[i].templateId}`);
        break;
      }
    }
    console.log('  [OK] shared/srs-engine.js (SM-2 記憶曲線 1→3→6 天 & 防同模板連抽驗證通過)');
  }

  const stemSvg = loadGlobalScript('shared/stem-diagram.js', 'TW_STEM_SVG');
  if (stemSvg) {
    const lc = stemSvg.lineChart({ title: 'Test', xLabel: 't', yLabel: 'v', xMin: 0, xMax: 10, yMin: 0, yMax: 20, series: [{ name: 'A', points: [[0, 0], [5, 10], [10, 10]] }] });
    const bc = stemSvg.barChart({ title: 'TestBar', yLabel: 'a', bars: [{ label: '組1', value: 2 }, { label: '組2', value: 4 }] });
    if (!lc.includes('viewBox="0 0 480 240"') || hasBadToken(lc) || !bc.includes('viewBox="0 0 480 240"') || hasBadToken(bc)) {
      fail('[STEM-SVG] 動態圖表輸出異常或含 NaN');
    } else {
      console.log('  [OK] shared/stem-diagram.js (lineChart & barChart 輸出驗證通過)');
    }
  }
}

function verifyStaticAndData() {
  console.log('=== 1. 驗證全 10 科資料檔、題庫與參數產生器 ===');
  let totalUnits = 0;
  let totalStaticQ = 0;
  let totalGenVariants = 0;
  let totalSvgs = 0;

  for (const subj of SUBJECTS) {
    const seenDefsIds = new Map();
    let subjUnits = 0;
    let subjStaticQ = 0;
    let subjGenCount = 0;
    let subjSvgs = 0;

    for (let g = 1; g <= 3; g++) {
      const gradePath = `${subj.id}/data/grade${g}.js`;
      const gradeData = loadGlobalScript(gradePath, `${subj.globalPrefix}_DATA_G${g}`);
      if (gradeData) {
        const units = extractUnits(gradeData);
        subjUnits += units.length;
        const qs = collectQuestions(gradeData);
        subjStaticQ += qs.length;
        qs.forEach((q, i) => validateQuestion(q, `${gradePath}#${q.id || i}`));

        const svgs = collectSvgStrings(gradeData);
        subjSvgs += svgs.length;
        svgs.forEach((svg, idx) => {
          checkSvgSecurity(svg, `${gradePath}#svg${idx + 1}`);
          if (!/viewBox\s*=\s*["'][^"']+["']/i.test(svg)) {
            fail(`[SVG] ${gradePath} 第 ${idx + 1} 張 SVG 缺少 viewBox`);
          }
          const defsMatch = svg.match(/<defs[\s\S]*?<\/defs>/gi) || [];
          for (const block of defsMatch) {
            const idMatches = block.matchAll(/\bid\s*=\s*["']([^"']+)["']/g);
            for (const m of idMatches) {
              const id = m[1];
              if (id === 'arrow' || id === 'arrowhead') {
                fail(`[SVG] ${gradePath} 禁用泛用 defs id="${id}"`);
              }
              if (seenDefsIds.has(id)) {
                fail(`[SVG] ${subj.id} 重複 defs id="${id}"（${seenDefsIds.get(id)} 與 ${gradePath}）`);
              } else {
                seenDefsIds.set(id, gradePath);
              }
            }
          }
        });
      }

      const qbankPath = `${subj.id}/data/qbank_g${g}.js`;
      const qbankData = loadGlobalScript(qbankPath, `${subj.globalPrefix}_EXTRA_G${g}`);
      if (qbankData) {
        const qs = collectQuestions(qbankData);
        subjStaticQ += qs.length;
        qs.forEach((q, i) => validateQuestion(q, `${qbankPath}#${q.id || i}`));

        const gens = collectGenerators(qbankData);
        subjGenCount += gens.length;
        gens.forEach((gen, gi) => {
          const fn = gen.generate || gen.build || gen.fn;
          for (let v = 0; v < 20; v++) {
            try {
              const built = fn.call(gen, v);
              if (!built || typeof built !== 'object') {
                fail(`[GEN] ${qbankPath} generator#${gen.id || gi}(v=${v}) 未回傳物件`);
                break;
              }
              validateQuestion(built, `${qbankPath}:gen#${gen.id || gi}(v=${v})`);
              totalGenVariants++;
            } catch (err) {
              fail(`[GEN] ${qbankPath} generator#${gen.id || gi}(v=${v}) 拋錯：${err.message}`);
              break;
            }
          }
        });
      }
    }

    totalUnits += subjUnits;
    totalStaticQ += subjStaticQ;
    totalSvgs += subjSvgs;
    console.log(`  [OK] ${subj.id.padEnd(8)} (${subj.name}): units=${subjUnits}, staticQ=${subjStaticQ}, generators=${subjGenCount}, svgs=${subjSvgs}`);
  }

  console.log(`  合計（高中 10 科）：units=${totalUnits}, staticQ=${totalStaticQ}, generatorVariantsChecked=${totalGenVariants}, svgs=${totalSvgs}`);

  console.log('\n=== 1B. 驗證國中部資料檔、題庫與參數產生器 ===');
  let jhTotalUnits = 0;
  let jhTotalStaticQ = 0;
  let jhTotalGenVariants = 0;
  let jhTotalSvgs = 0;

  for (const subj of JUNIOR_SUBJECTS) {
    const seenDefsIds = new Map();
    let subjUnits = 0;
    let subjStaticQ = 0;
    let subjGenCount = 0;
    let subjSvgs = 0;

    for (const g of subj.grades) {
      const gradePath = `${subj.dir}/data/grade${g}.js`;
      const gradeData = loadGlobalScript(gradePath, `${subj.globalPrefix}_DATA_G${g}`);
      if (gradeData) {
        const units = extractUnits(gradeData);
        subjUnits += units.length;
        const qs = collectQuestions(gradeData);
        subjStaticQ += qs.length;
        qs.forEach((q, i) => validateQuestion(q, `${gradePath}#${q.id || i}`));

        const svgs = collectSvgStrings(gradeData);
        subjSvgs += svgs.length;
        svgs.forEach((svg, idx) => {
          checkSvgSecurity(svg, `${gradePath}#svg${idx + 1}`);
          if (!/viewBox\s*=\s*["'][^"']+["']/i.test(svg)) {
            fail(`[SVG] ${gradePath} 第 ${idx + 1} 張 SVG 缺少 viewBox`);
          }
          const defsMatch = svg.match(/<defs[\s\S]*?<\/defs>/gi) || [];
          for (const block of defsMatch) {
            const idMatches = block.matchAll(/\bid\s*=\s*["']([^"']+)["']/g);
            for (const m of idMatches) {
              const id = m[1];
              if (id === 'arrow' || id === 'arrowhead') {
                fail(`[SVG] ${gradePath} 禁用泛用 defs id="${id}"`);
              }
              if (seenDefsIds.has(id)) {
                fail(`[SVG] ${subj.dir} 重複 defs id="${id}"（${seenDefsIds.get(id)} 與 ${gradePath}）`);
              } else {
                seenDefsIds.set(id, gradePath);
              }
            }
          }
        });
      }

      const qbankPath = `${subj.dir}/data/qbank_g${g}.js`;
      const qbankData = loadGlobalScript(qbankPath, `${subj.globalPrefix}_EXTRA_G${g}`);
      if (qbankData) {
        const qs = collectQuestions(qbankData);
        subjStaticQ += qs.length;
        qs.forEach((q, i) => validateQuestion(q, `${qbankPath}#${q.id || i}`));

        const gens = collectGenerators(qbankData);
        subjGenCount += gens.length;
        gens.forEach((gen, gi) => {
          const fn = gen.generate || gen.build || gen.fn;
          for (let v = 0; v < 20; v++) {
            try {
              const built = fn.call(gen, v);
              if (!built || typeof built !== 'object') {
                fail(`[GEN] ${qbankPath} generator#${gen.id || gi}(v=${v}) 未回傳物件`);
                break;
              }
              validateQuestion(built, `${qbankPath}:gen#${gen.id || gi}(v=${v})`);
              jhTotalGenVariants++;
            } catch (err) {
              fail(`[GEN] ${qbankPath} generator#${gen.id || gi}(v=${v}) 拋錯：${err.message}`);
              break;
            }
          }
        });
      }
    }

    jhTotalUnits += subjUnits;
    jhTotalStaticQ += subjStaticQ;
    jhTotalSvgs += subjSvgs;
    console.log(`  [OK] ${subj.dir.padEnd(15)} (${subj.name}): units=${subjUnits}, staticQ=${subjStaticQ}, generators=${subjGenCount}, svgs=${subjSvgs}`);
  }

  console.log(`  合計（國中部）：units=${jhTotalUnits}, staticQ=${jhTotalStaticQ}, generatorVariantsChecked=${jhTotalGenVariants}, svgs=${jhTotalSvgs}`);

  verifySharedEngines();

  console.log('\n=== 2. 掃描離線安全（零外部 CDN、零本機路徑洩漏、零斷鏈、雙軌非商頁尾） ===');
  const allCodeFiles = walkFiles(ROOT, ['.html', '.js', '.css']);
  const externalCdnRe = /(?:<script[^>]+src|<link[^>]+href)\s*=\s*["']https?:\/\//i;
  const cdnHostRe = /fonts\.googleapis\.com|cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com/i;
  const localPathRe = /(?:[A-Za-z]:\\(?:Users|我的雲端硬碟|Windows|Program Files)|file:\/\/\/[A-Za-z]:)/i;

  for (const full of allCodeFiles) {
    const rel = path.relative(ROOT, full).replace(/\\/g, '/');
    const txt = fs.readFileSync(full, 'utf8');
    if (externalCdnRe.test(txt) || cdnHostRe.test(txt)) {
      fail(`[OFFLINE] ${rel} 含外部 CDN 或網路資源參照`);
    }
    if (localPathRe.test(txt)) {
      fail(`[PATH-LEAK] ${rel} 含本機絕對路徑`);
    }
  }

  // 檢查頁尾雙軌非商授權聲明
  const footerPages = [
    'index.html',
    'mistakes/index.html',
    'junior/index.html',
    ...SUBJECTS.map((s) => `${s.id}/index.html`),
    ...JUNIOR_SUBJECTS.map((s) => `${s.dir}/index.html`),
  ];
  for (const page of footerPages) {
    const html = readText(page);
    if (!html) continue;
    if (!html.includes('PolyForm Noncommercial 1.0.0') || !html.includes('CC BY-NC-SA 4.0')) {
      fail(`[LICENSE-FOOTER] ${page} 缺少雙軌非商業授權聲明（PolyForm Noncommercial 1.0.0 + CC BY-NC-SA 4.0）`);
    }
    if (page !== 'index.html' && page !== 'junior/index.html' && !html.includes('shared/srs-engine.js')) {
      fail(`[SRS-WIRE] ${page} 尚未載入共用 shared/srs-engine.js`);
    }
  }

  // 檢查首頁、錯題本與國中部頁面的相對連結存在性
  const linkCheckPages = [
    'index.html',
    'mistakes/index.html',
    'junior/index.html',
    ...JUNIOR_SUBJECTS.map((s) => `${s.dir}/index.html`),
  ];
  for (const page of linkCheckPages) {
    const html = readText(page);
    if (!html) continue;
    const baseDir = path.dirname(path.join(ROOT, page));
    const hrefMatches = html.matchAll(/href\s*=\s*["'](\.\.?\/[^"'?#]+)["']/g);
    for (const m of hrefMatches) {
      const target = path.resolve(baseDir, m[1]);
      if (!fs.existsSync(target)) {
        fail(`[BROKEN-LINK] ${page} 連結不存在：${m[1]}`);
      }
    }
  }

  // 確認舊版 geo-civics 不復存在
  if (fs.existsSync(path.join(ROOT, 'geo-civics'))) {
    fail('[CLEANUP] 舊版遺留資料夾 geo-civics/ 尚未移除');
  }

  // 確認開源必備檔案存在
  for (const reqFile of ['README.md', 'README.zh-CN.md', 'LICENSE', 'LICENSE-CONTENT.md', 'CONTRIBUTING.md', '.gitignore', '.nojekyll']) {
    if (!fs.existsSync(path.join(ROOT, reqFile))) {
      fail(`[OSS] 缺少開源必要檔案：${reqFile}`);
    }
  }

  console.log(`  已掃描 ${allCodeFiles.length} 個程式碼檔案與 ${footerPages.length} 個頁面頁尾。`);
}

function findBrowserExecutable() {
  const candidates = process.platform === 'win32'
    ? [
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      ]
    : ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', (c) => (body += c));
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function waitForCdp(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const list = await fetchJson(`http://127.0.0.1:${port}/json/list`);
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page;
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('CDP 連線逾時');
}

async function verifyInBrowser(targetList) {
  console.log('\n=== 3. 無頭瀏覽器 E2E 稽核（Console 0 錯、0 外部請求、390px 零溢位） ===');
  const exe = findBrowserExecutable();
  if (!exe) {
    warn('[BROWSER] 找不到 Edge/Chrome，略過瀏覽器檢查');
    return;
  }
  if (typeof WebSocket === 'undefined') {
    warn('[BROWSER] 當前 Node 版本不支援內建 WebSocket（需 Node 22+），略過瀏覽器檢查');
    return;
  }

  const port = 9333 + Math.floor(Math.random() * 400);
  const userDataDir = path.join(process.env.TEMP || '/tmp', `tw_hs_verify_${Date.now()}`);
  const proc = spawn(exe, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ], { stdio: 'ignore' });

  let ws;
  try {
    const pageTarget = await waitForCdp(port);
    ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true });
      ws.addEventListener('error', reject, { once: true });
    });

    let seq = 1;
    const pending = new Map();
    const consoleErrors = [];
    const externalReqs = [];

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        consoleErrors.push(msg.params?.exceptionDetails?.text || 'Runtime exception');
      } else if (msg.method === 'Log.entryAdded' && msg.params?.entry?.level === 'error') {
        consoleErrors.push(msg.params.entry.text);
      } else if (msg.method === 'Network.requestWillBeSent') {
        const u = msg.params?.request?.url || '';
        if (/^https?:\/\//i.test(u)) externalReqs.push(u);
      }
    });

    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = seq++;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Network.enable');

    const pages = targetList.length
      ? targetList.map((t) => {
          const clean = t.replace(/\/+$/, '');
          if (clean === 'index' || clean === 'index.html') return 'index.html';
          if (clean.endsWith('.html')) return clean;
          return `${clean}/index.html`;
        })
      : [
          'index.html',
          'mistakes/index.html',
          'junior/index.html',
          ...SUBJECTS.map((s) => `${s.id}/index.html`),
          ...JUNIOR_SUBJECTS.map((s) => `${s.dir}/index.html`),
        ];

    for (const relPage of pages) {
      consoleErrors.length = 0;
      externalReqs.length = 0;

      await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true,
      });

      const fileUrl = pathToFileURL(path.join(ROOT, relPage)).href;
      await send('Page.navigate', { url: fileUrl });
      await new Promise((r) => setTimeout(r, 900));

      const evalRes = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const docW = document.documentElement.clientWidth;
          const scrollW = document.documentElement.scrollWidth;
          const overflowEls = [];
          for (const el of document.querySelectorAll('body *')) {
            const st = getComputedStyle(el);
            if (st.display === 'none' || st.visibility === 'hidden') continue;
            const r = el.getBoundingClientRect();
            if (r.width > 0 && r.height > 0 && r.right > docW + 2) {
              // 忽略位於可捲動表格容器內的寬元素
              let p = el.parentElement;
              let insideScroll = false;
              while (p && p !== document.body) {
                const pst = getComputedStyle(p);
                if (/(auto|scroll)/.test(pst.overflowX) && p.getBoundingClientRect().right <= docW + 2) {
                  insideScroll = true;
                  break;
                }
                p = p.parentElement;
              }
              if (!insideScroll) {
                overflowEls.push(el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\\s+/).slice(0,2).join('.') : '') + '(' + Math.round(r.right) + ')');
              }
            }
          }
          return { docW, scrollW, overflowCount: overflowEls.length, sample: overflowEls.slice(0, 5) };
        })()`,
      });

      const info = evalRes?.result?.value || {};
      if (consoleErrors.length > 0) {
        fail(`[BROWSER-ERR] ${relPage} Console 錯誤：${consoleErrors.join(' | ')}`);
      }
      if (externalReqs.length > 0) {
        fail(`[BROWSER-NET] ${relPage} 發出外部請求：${externalReqs.join(', ')}`);
      }
      if (info.scrollW > info.docW + 2 || info.overflowCount > 0) {
        fail(`[BROWSER-RWD] ${relPage} 390px 手機版水平溢位：scrollW=${info.scrollW}, docW=${info.docW}, overflow=${info.overflowCount} (${(info.sample || []).join(', ')})`);
      } else {
        console.log(`  [PASS] ${relPage.padEnd(22)} 390px scrollW=${info.scrollW}/${info.docW}, consoleErr=0, extReq=0`);
      }
    }
  } finally {
    try { ws?.close(); } catch (_) {}
    try { proc.kill(); } catch (_) {}
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

async function main() {
  verifyStaticAndData();

  const browserArg = process.argv.find((a) => a === '--browser' || a.startsWith('--browser='));
  if (browserArg) {
    const list = browserArg.includes('=')
      ? browserArg.split('=')[1].split(',').map((s) => s.trim()).filter(Boolean)
      : [];
    await verifyInBrowser(list);
  }

  console.log('\n=== 驗證總結 ===');
  if (warnings.length) {
    console.log(`警告（${warnings.length}）：`);
    warnings.forEach((w) => console.log('  !', w));
  }
  if (errors.length) {
    console.error(`失敗（${errors.length}）：`);
    errors.forEach((e) => console.error('  ✗', e));
    process.exit(1);
  }
  console.log('ALL CHECKS PASSED (0 FAIL)');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
