/* ==========================================================================
   台灣國高中全科互動學習網｜共用間隔重複（SRS / SM-2）與防同模板連抽引擎
   - 零外部依賴、100% 離線可用（file:// 與 GitHub Pages 通用）
   - 向下相容既有 localStorage 格式（tw_hs_*_qhist / tw_jh_*_qhist）
   ========================================================================== */
(function (global) {
  'use strict';

  var DAY_MS = 86400000;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function toMs(val) {
    if (typeof val === 'number' && isFinite(val)) return val < 1e12 ? val * 1000 : val;
    if (typeof val === 'string' && val) {
      var t = Date.parse(val);
      if (isFinite(t)) return t;
    }
    return 0;
  }

  /**
   * 讀取或從舊版 qhist 記錄無痛推導 SRS 狀態
   */
  function normalizeRecord(rec, nowMs) {
    var now = nowMs || Date.now();
    if (!rec || typeof rec !== 'object') return null;
    var updatedMs = toMs(rec.updatedAt);
    var correctCount = Number(rec.correctCount || 0);
    var wrongCount = Number(rec.wrongCount || 0);
    var status = rec.status || (wrongCount > 0 && correctCount === 0 ? 'wrong' : 'correct');

    var reps = typeof rec.reps === 'number' && isFinite(rec.reps)
      ? rec.reps
      : (status === 'correct' ? Math.max(1, correctCount) : 0);
    var ease = typeof rec.ease === 'number' && isFinite(rec.ease)
      ? clamp(rec.ease, 1.3, 3.0)
      : (status === 'wrong' ? 2.1 : 2.5);
    var intervalDays = typeof rec.intervalDays === 'number' && isFinite(rec.intervalDays)
      ? Math.max(0, rec.intervalDays)
      : (status === 'wrong' ? 0 : (reps <= 1 ? 1 : reps === 2 ? 3 : 6));
    var nextDueAt = toMs(rec.nextDueAt);
    if (!nextDueAt && updatedMs) {
      nextDueAt = status === 'wrong' ? updatedMs : (updatedMs + intervalDays * DAY_MS);
    }

    return {
      status: status,
      correctCount: correctCount,
      wrongCount: wrongCount,
      updatedAt: rec.updatedAt || (updatedMs ? new Date(updatedMs).toISOString() : ''),
      reps: reps,
      ease: Math.round(ease * 100) / 100,
      intervalDays: intervalDays,
      nextDueAt: nextDueAt
    };
  }

  /**
   * 依改良 SM-2 記憶曲線更新單題作答履歷
   */
  function recordAnswer(existingRec, isCorrect, nowMs) {
    var now = nowMs || Date.now();
    var prev = normalizeRecord(existingRec, now) || {
      status: 'unanswered',
      correctCount: 0,
      wrongCount: 0,
      updatedAt: '',
      reps: 0,
      ease: 2.5,
      intervalDays: 0,
      nextDueAt: 0
    };

    var next = {
      status: isCorrect ? 'correct' : 'wrong',
      correctCount: prev.correctCount + (isCorrect ? 1 : 0),
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      updatedAt: new Date(now).toISOString(),
      reps: prev.reps,
      ease: prev.ease,
      intervalDays: prev.intervalDays,
      nextDueAt: now
    };

    if (isCorrect) {
      next.reps = prev.reps + 1;
      next.ease = Math.round(clamp(prev.ease + 0.1, 1.3, 3.0) * 100) / 100;
      if (next.reps === 1) {
        next.intervalDays = 1;
      } else if (next.reps === 2) {
        next.intervalDays = 3;
      } else if (next.reps === 3) {
        next.intervalDays = 6;
      } else {
        next.intervalDays = Math.min(90, Math.max(next.reps + 3, Math.round(prev.intervalDays * next.ease)));
      }
      next.nextDueAt = now + next.intervalDays * DAY_MS;
    } else {
      next.reps = 0;
      next.ease = Math.round(clamp(prev.ease - 0.25, 1.3, 3.0) * 100) / 100;
      next.intervalDays = 0;
      /* 答錯立即標記為到期可重練 */
      next.nextDueAt = now;
    }

    return next;
  }

  /**
   * 判斷該題目前是否到期應複習
   */
  function isDue(rec, nowMs) {
    var norm = normalizeRecord(rec, nowMs);
    if (!norm) return false;
    var now = nowMs || Date.now();
    if (norm.status === 'wrong') return true;
    return norm.nextDueAt > 0 && norm.nextDueAt <= now;
  }

  /**
   * 取得單題的記憶曲線顯示標籤
   */
  function formatDueBadge(rec, nowMs) {
    var norm = normalizeRecord(rec, nowMs);
    if (!norm) return { due: false, tone: 'neutral', text: '新題未做' };
    var now = nowMs || Date.now();
    if (norm.status === 'wrong') {
      return { due: true, tone: 'danger', text: 'SRS 立即重練（曾錯 ' + norm.wrongCount + ' 次）' };
    }
    var diffMs = norm.nextDueAt - now;
    if (diffMs <= 0) {
      var overdueDays = Math.max(1, Math.floor(Math.abs(diffMs) / DAY_MS));
      return { due: true, tone: 'warning', text: 'SRS 今日到期複習（逾期 ' + overdueDays + ' 天）' };
    }
    var daysLeft = Math.ceil(diffMs / DAY_MS);
    return {
      due: false,
      tone: 'success',
      text: 'SRS ' + daysLeft + ' 天後複習（連對 ' + norm.reps + ' 次）'
    };
  }

  /**
   * 統計目前題池的 SRS 到期狀態
   */
  function summarizePool(pool, hist, nowMs) {
    var now = nowMs || Date.now();
    var h = hist && typeof hist === 'object' ? hist : {};
    var summary = { total: 0, dueWrong: 0, dueReview: 0, unseen: 0, scheduled: 0 };
    if (!Array.isArray(pool)) return summary;
    summary.total = pool.length;
    for (var i = 0; i < pool.length; i++) {
      var q = pool[i];
      var rec = q ? normalizeRecord(h[q.id], now) : null;
      if (!rec) {
        summary.unseen += 1;
      } else if (rec.status === 'wrong') {
        summary.dueWrong += 1;
      } else if (rec.nextDueAt <= now) {
        summary.dueReview += 1;
      } else {
        summary.scheduled += 1;
      }
    }
    return summary;
  }

  function getTemplateKey(q) {
    if (!q || typeof q !== 'object') return 'unknown';
    if (q.templateId) return 'tpl:' + q.templateId;
    /* 靜態閱讀題若共用 passage.title，視為同題組以利穿插分散 */
    if (q.passage && q.passage.title) return 'psg:' + q.passage.title;
    return 'id:' + String(q.id || '');
  }

  /**
   * 計算 SRS 優先權分數（數值越小越優先）
   * 0: 曾錯立即重練 | 1: 記憶曲線到期複習 | 2: 新題未做 | 3: 尚未到期（越接近到期越前）
   */
  function getPriorityBucket(q, hist, nowMs) {
    var rec = hist && q ? normalizeRecord(hist[q.id], nowMs) : null;
    if (!rec) return { tier: 2, tie: 0 };
    if (rec.status === 'wrong') return { tier: 0, tie: -(rec.wrongCount || 1) };
    if (rec.nextDueAt <= nowMs) return { tier: 1, tie: rec.nextDueAt - nowMs };
    return { tier: 3, tie: rec.nextDueAt - nowMs };
  }

  /**
   * 同模板防連抽（Round-Robin Template De-clustering）＋ SRS 智慧抽題
   * 保證：
   * 1. 先滿足 SRS 優先層級（曾錯 > 到期複習 > 新題 > 已排程）
   * 2. 同一回合內先遍歷所有不同 templateId，避免單一產生器連出多題顯露句式規律
   * 3. 輸出序列中盡可能絕不相鄰出現相同 templateId
   */
  function selectSmartRound(pool, hist, options) {
    var opts = options || {};
    var limit = typeof opts.limit === 'number' && opts.limit > 0 ? opts.limit : pool.length;
    var prioritizeSrs = opts.prioritizeSrs !== false;
    var rng = typeof opts.rng === 'function' ? opts.rng : Math.random;
    var nowMs = opts.nowMs || Date.now();
    var h = hist && typeof hist === 'object' ? hist : {};

    var list = Array.isArray(pool) ? pool.slice() : [];
    /* 先做確定性 Fisher-Yates 洗牌 */
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var tmp = list[i];
      list[i] = list[j];
      list[j] = tmp;
    }

    if (prioritizeSrs) {
      list.sort(function (a, b) {
        var pa = getPriorityBucket(a, h, nowMs);
        var pb = getPriorityBucket(b, h, nowMs);
        if (pa.tier !== pb.tier) return pa.tier - pb.tier;
        return pa.tie - pb.tie;
      });
    }

    /* 依 templateKey 分桶（保留桶內 SRS 順序）並做輪詢抽取 */
    var bucketOrder = [];
    var buckets = {};
    for (var k = 0; k < list.length; k++) {
      var item = list[k];
      var key = getTemplateKey(item);
      if (!buckets[key]) {
        buckets[key] = [];
        bucketOrder.push(key);
      }
      buckets[key].push(item);
    }

    var result = [];
    var lastKey = '';
    while (result.length < limit && bucketOrder.length > 0) {
      var pickedInPass = false;
      var nextOrder = [];
      for (var b = 0; b < bucketOrder.length; b++) {
        var bk = bucketOrder[b];
        var arr = buckets[bk];
        if (!arr || arr.length === 0) continue;

        if (result.length < limit) {
          /* 若剛好撞到上一題同模板且還有其他桶可用，稍後再抽 */
          if (bk === lastKey && bucketOrder.length > 1) {
            nextOrder.push(bk);
            continue;
          }
          result.push(arr.shift());
          lastKey = bk;
          pickedInPass = true;
        }
        if (arr.length > 0) nextOrder.push(bk);
      }
      /* 防死循環：若僅剩單一模板未抽完，直接補齊 */
      if (!pickedInPass && nextOrder.length > 0) {
        var fallbackKey = nextOrder[0];
        var fallbackArr = buckets[fallbackKey];
        if (fallbackArr && fallbackArr.length > 0) {
          result.push(fallbackArr.shift());
          lastKey = fallbackKey;
        }
        nextOrder = nextOrder.filter(function (x) {
          return buckets[x] && buckets[x].length > 0;
        });
      }
      bucketOrder = nextOrder;
    }

    return result;
  }

  global.TW_SRS = {
    DAY_MS: DAY_MS,
    normalizeRecord: normalizeRecord,
    recordAnswer: recordAnswer,
    isDue: isDue,
    formatDueBadge: formatDueBadge,
    summarizePool: summarizePool,
    selectSmartRound: selectSmartRound
  };
})(typeof window !== 'undefined' ? window : globalThis);
