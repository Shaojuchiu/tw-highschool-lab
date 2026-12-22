(function () {
  'use strict';

  var LABELS = ['A', 'B', 'C', 'D'];

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function fmtFrac(num, den) {
    num = Math.round(num);
    den = Math.round(den);
    if (den === 0) return '0';
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return '0';
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    return den === 1 ? String(num) : num + '/' + den;
  }

  function fmtPiFrac(num, den) {
    num = Math.round(num);
    den = Math.round(den);
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return '0';
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    if (den === 1) {
      if (num === 1) return 'π';
      if (num === -1) return '-π';
      return num + 'π';
    }
    if (num === 1) return 'π/' + den;
    if (num === -1) return '-π/' + den;
    return num + 'π/' + den;
  }

  function fmtSqrt(n) {
    n = Math.round(n);
    if (n <= 0) return '0';
    var out = 1;
    var rem = n;
    for (var i = 2; i * i <= rem; i++) {
      while (rem % (i * i) === 0) {
        out *= i;
        rem /= i * i;
      }
    }
    if (rem === 1) return String(out);
    return out === 1 ? '√' + rem : out + '√' + rem;
  }

  function fmtDec(val) {
    var s = Number(val).toFixed(6).replace(/\.?0+$/, '');
    return s === '-0' ? '0' : s;
  }

  function fmtPoly(terms) {
    var out = '';
    for (var i = 0; i < terms.length; i++) {
      var c = terms[i][0];
      var v = terms[i][1];
      if (c === 0) continue;
      var absC = Math.abs(c);
      var sign = c < 0 ? (out ? ' - ' : '-') : (out ? ' + ' : '');
      var coefStr = v ? (absC === 1 ? '' : String(absC)) : String(absC);
      out += sign + coefStr + v;
    }
    return out || '0';
  }

  function fmtShift(varName, h) {
    if (h === 0) return varName;
    return h > 0 ? '(' + varName + ' - ' + h + ')' : '(' + varName + ' + ' + Math.abs(h) + ')';
  }

  function fmtComplex(re, im) {
    if (im === 0) return String(re);
    var absIm = Math.abs(im);
    var imPart = (absIm === 1 ? '' : String(absIm)) + 'i';
    if (re === 0) return im < 0 ? '-' + imPart : imPart;
    return re + (im < 0 ? ' - ' : ' + ') + imPart;
  }

  function makeId(templateId, variantIndex, seedOffset) {
    return templateId + '-v' + (variantIndex + 1) + (seedOffset ? '-r' + seedOffset : '');
  }

  function safeStr(val) {
    var s = String(val);
    if (s === 'NaN' || s === 'Infinity' || s === '-Infinity' || s === 'undefined' || s === 'null') {
      return '0';
    }
    return s;
  }

  function packQ(
    id,
    difficulty,
    isExtended,
    sourceTag,
    templateId,
    stem,
    correctText,
    correctReason,
    distractors,
    steps,
    conceptBasis,
    rotateIdx
  ) {
    var cText = safeStr(correctText);
    var used = {};
    used[cText] = true;

    var cleanD = [];
    for (var i = 0; i < 3; i++) {
      var d = distractors[i] || { text: String(i + 1), reason: '計算過程發生係數或符號錯誤。' };
      var dText = safeStr(d.text);
      var dReason = safeStr(d.reason);
      if (used[dText]) {
        var bump = i + 1;
        var numMatch = /^-?\d+$/.test(dText);
        if (numMatch) {
          var vNum = Number(dText) + bump;
          while (used[String(vNum)]) vNum += 1;
          dText = String(vNum);
        } else {
          while (used[dText]) {
            dText = dText + '（誤差 +' + bump + '）';
            bump += 1;
          }
        }
      }
      used[dText] = true;
      cleanD.push({ text: dText, reason: dReason });
    }

    var correctPos = ((rotateIdx % 4) + 4) % 4;
    var slots = new Array(4);
    slots[correctPos] = { text: cText, reason: safeStr(correctReason) };
    var dIdx = 0;
    for (var pos = 0; pos < 4; pos++) {
      if (pos === correctPos) continue;
      slots[pos] = cleanD[dIdx++];
    }

    var options = [];
    var optionAnalysis = {};
    for (var k = 0; k < 4; k++) {
      var lbl = LABELS[k];
      options.push({ label: lbl, text: slots[k].text });
      optionAnalysis[lbl] = slots[k].reason;
    }

    return {
      id: id,
      difficulty: difficulty,
      isExtended: Boolean(isExtended),
      sourceTag: sourceTag,
      questionType: 'parametric',
      templateId: templateId,
      stem: stem,
      options: options,
      answer: LABELS[correctPos],
      explanation: {
        steps: steps,
        conceptBasis: conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  var generators = [
    /* ========================================================================
       Unit 1: m3-1-u1（極限與連續）
       ======================================================================== */
    {
      templateId: 'm3-1-u1-gen1',
      unitId: 'm3-1-u1',
      difficulty: 'basic',
      isExtended: false,
      title: '無窮等比級數收斂求和',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var ratios = [
          [1, 2], [1, 3], [2, 3], [1, 4],
          [3, 4], [1, 5], [2, 5], [3, 5],
          [4, 5], [-1, 2], [-1, 3], [-2, 3]
        ];
        var pair = ratios[v % 12];
        var p = pair[0];
        var q = pair[1];
        var a1 = 2 + (v % 5) + 3 * s;
        var t2 = fmtFrac(a1 * p, q);
        var t3 = fmtFrac(a1 * p * p, q * q);
        var rStr = fmtFrac(p, q);
        var t2Disp = p < 0 ? ' - ' + fmtFrac(a1 * Math.abs(p), q) : ' + ' + t2;
        var stem =
          '求收斂無窮等比級數 ' + a1 + t2Disp + ' + ' + t3 + ' + … 之和（已知首項 a₁ = ' +
          a1 + '，公比 r = ' + rStr + '）。';

        var ans = fmtFrac(a1 * q, q - p);
        var d1 = fmtFrac(a1 * q, q + p);
        var d2 = fmtFrac(a1 * p, q - p);
        var d3 = fmtFrac(a1 * q * q, q * q - p * p);

        return packQ(
          makeId('m3-1-u1-gen1', v, s),
          'basic',
          false,
          '參數演練',
          'm3-1-u1-gen1',
          stem,
          ans,
          '正確：因 |r| = |' + rStr + '| < 1，級數收斂且和 S = a₁ / (1 - r) = ' + a1 + ' / (1 - (' + rStr + ')) = ' + ans + '。',
          [
            {
              text: d1,
              reason: '錯誤：誤將無窮等比級數求和公式分母 1 - r 寫成 1 + r，算得 a₁ / (1 + r) = ' + d1 + '。'
            },
            {
              text: d2,
              reason: '錯誤：誤將分子首項 a₁ 寫成第二項 a₁r，算得 a₁r / (1 - r) = ' + d2 + '。'
            },
            {
              text: d3,
              reason: '錯誤：誤以偶數項公比 r² 取代 r 代入公式，算得 a₁ / (1 - r²) = ' + d3 + '。'
            }
          ],
          [
            '步驟 1：檢驗收斂條件 |r| = |' + rStr + '| < 1，確認此無窮等比級數收斂。',
            '步驟 2：套用無窮等比級數求和公式 S = a₁ / (1 - r)。',
            '步驟 3：代入 a₁ = ' + a1 + ' 與 r = ' + rStr + '，得 S = ' + a1 + ' / (' + fmtFrac(q - p, q) + ') = ' + ans + '。'
          ],
          '當無窮等比級數滿足 |r| < 1 時收斂，總和 S = a₁ / (1 - r)。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-1-u1-gen2',
      unitId: 'm3-1-u1',
      difficulty: 'standard',
      isExtended: false,
      title: '有理分式 0/0 與 ∞/∞ 極限求值',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var a = 3 + idx + s;
          var r1 = 1 + (idx % 2);
          var r2 = -(1 + (idx % 3) + (s % 2));
          var numPoly = fmtPoly([[1, 'x²'], [-(a + r1), 'x'], [a * r1, '']]);
          var denPoly = fmtPoly([[1, 'x²'], [-(a + r2), 'x'], [a * r2, '']]);
          var stem = '求極限值 lim(x → ' + a + ') [ (' + numPoly + ') / (' + denPoly + ') ]。';

          var ans = fmtFrac(a - r1, a - r2);
          var d1 = fmtFrac(r1, r2);
          var d2 = fmtFrac(a - r2, a - r1);
          var d3 = fmtFrac(a + r1, a - r2);

          return packQ(
            makeId('m3-1-u1-gen2', v, s),
            'standard',
            false,
            '參數演練',
            'm3-1-u1-gen2',
            stem,
            ans,
            '正確：分子分母同約去 (x - ' + a + ') 得 (x - ' + r1 + ') / (x + ' + Math.abs(r2) + ')，代入 x = ' + a + ' 得 ' + ans + '。',
            [
              {
                text: d1,
                reason: '錯誤：未因式分解約分，誤直接取分子與分母常數項之比 ' + (a * r1) + '/' + (a * r2) + ' = ' + d1 + '。'
              },
              {
                text: d2,
                reason: '錯誤：約去公因式後將分子與分母位置寫反，誤得倒數 ' + d2 + '。'
              },
              {
                text: d3,
                reason: '錯誤：分子因式分解時常數項正負號弄反，誤將 (x - ' + r1 + ') 寫成 (x + ' + r1 + ') 而得 ' + d3 + '。'
              }
            ],
            [
              '步驟 1：直接代入 x = ' + a + ' 得 0/0 不定型，故將分子與分母同時因式分解。',
              '步驟 2：分子 = (x - ' + a + ')(x - ' + r1 + ')，分母 = (x - ' + a + ')(x + ' + Math.abs(r2) + ')。',
              '步驟 3：約去非零因式 (x - ' + a + ') 後再代入 x = ' + a + '，得 (' + (a - r1) + ') / (' + (a - r2) + ') = ' + ans + '。'
            ],
            '0/0 型有理分式極限須先因式分解並約去趨近於 0 的公因式，再以直接代入法求值。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var m = 2 + idx2 + s;
          var p = m + 2 + (idx2 % 3);
          var q = m;
          var n = p + 1;
          var r = 5 + idx2;
          var t = 2 + (idx2 % 3);
          var numPoly2 = fmtPoly([[p, 'x²'], [q, 'x'], [r, '']]);
          var denPoly2 = fmtPoly([[m, 'x²'], [n, 'x'], [t, '']]);
          var stem2 = '求無窮遠極限值 lim(x → ∞) [ (' + numPoly2 + ') / (' + denPoly2 + ') ]。';

          var ans2 = fmtFrac(p, m);
          var d1b = fmtFrac(m, p);
          var d2b = fmtFrac(q, n);
          var d3b = '0';

          return packQ(
            makeId('m3-1-u1-gen2', v, s),
            'standard',
            false,
            '參數演練',
            'm3-1-u1-gen2',
            stem2,
            ans2,
            '正確：分子與分母同為二次多項式，同除以最高次項 x² 後次高項趨近 0，極限為領導係數比 ' + p + '/' + m + ' = ' + ans2 + '。',
            [
              {
                text: d1b,
                reason: '錯誤：將分子與分母的最高次領導係數顛倒，誤算成 ' + m + '/' + p + ' = ' + d1b + '。'
              },
              {
                text: d2b,
                reason: '錯誤：誤取一次項係數之比 ' + q + '/' + n + ' = ' + d2b + '，忽略最高次項 x² 主導無窮大行為。'
              },
              {
                text: d3b,
                reason: '錯誤：僅在分母次數高於分子次數時 ∞/∞ 極限才為 0，本題同為二次多項式。'
              }
            ],
            [
              '步驟 1：分子與分母最高次皆為 x²，屬 ∞/∞ 不定型。',
              '步驟 2：分子分母同除以 x²，得 (' + p + ' + ' + q + '/x + ' + r + '/x²) / (' + m + ' + ' + n + '/x + ' + t + '/x²)。',
              '步驟 3：當 x → ∞ 時，含 1/x 與 1/x² 的項皆趨近 0，故極限為 ' + p + '/' + m + ' = ' + ans2 + '。'
            ],
            '當 x → ∞ 時，同次有理分式的極限等於分子與分母最高次項領導係數的比值。',
            v + s
          );
        }
      }
    },

    {
      templateId: 'm3-1-u1-gen3',
      unitId: 'm3-1-u1',
      difficulty: 'advanced',
      isExtended: true,
      title: '根式有理化極限與重要三角極限',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var k = 2 + (idx % 4) + (s % 3);
          var m = 2 * (1 + idx) + 2 * s;
          var n = 1 + (idx % 3) + Math.floor(s / 3);
          var k2 = k * k;
          var denStr = n === 1 ? 'x' : n + 'x';
          var stem = '求根式極限值 lim(x → 0) [ (√(' + k2 + ' + ' + m + 'x) - ' + k + ') / (' + denStr + ') ]。';

          var ans = fmtFrac(m, 2 * k * n);
          var d1 = fmtFrac(m, k * n);
          var d2 = fmtFrac(m, 2 * k2 * n);
          var d3 = fmtFrac(m, n);

          return packQ(
            makeId('m3-1-u1-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-1-u1-gen3',
            stem,
            ans,
            '正確：分子分母同乘共軛根式 (√(' + k2 + ' + ' + m + 'x) + ' + k + ')，約去 x 後代入 x = 0 得 ' + m + ' / (' + n + '·' + (2 * k) + ') = ' + ans + '。',
            [
              {
                text: d1,
                reason: '錯誤：有理化分母代入 x = 0 時，誤將 (√' + k2 + ' + ' + k + ') 算成 ' + k + ' 而漏乘係數 2，誤得 ' + d1 + '。'
              },
              {
                text: d2,
                reason: '錯誤：代入 x = 0 時忘記對常數 ' + k2 + ' 開根號，分母誤寫為 2·' + k2 + '·' + n + ' 而得 ' + d2 + '。'
              },
              {
                text: d3,
                reason: '錯誤：未進行分子有理化，直接將根號內一次項係數 ' + m + ' 除以分母係數 ' + n + ' 得 ' + d3 + '。'
              }
            ],
            [
              '步驟 1：分子分母同乘共軛根式 √(' + k2 + ' + ' + m + 'x) + ' + k + '，分子利用平方差化為 ' + m + 'x。',
              '步驟 2：與分母 ' + denStr + ' 約去 x，得 ' + m + ' / [ ' + n + '(√(' + k2 + ' + ' + m + 'x) + ' + k + ') ]。',
              '步驟 3：代入 x = 0，得 ' + m + ' / [ ' + n + '(' + k + ' + ' + k + ') ] = ' + ans + '。'
            ],
            '含根號的 0/0 極限可透過乘以共軛根式（分子有理化）消去零因式 x 後再求值。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          if (idx2 < 3) {
            var b = 2 + idx2 + s;
            var a = b + 2 + idx2;
            var stem2 = '利用重要三角極限 lim(θ → 0) (sin θ / θ) = 1，求 lim(x → 0) [ sin(' + a + 'x) / (' + b + 'x) ]。';

            var ans2 = fmtFrac(a, b);
            var d1b = fmtFrac(b, a);
            var d2b = '0';
            var d3b = '1';

            return packQ(
              makeId('m3-1-u1-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-1-u1-gen3',
              stem2,
              ans2,
              '正確：改寫為 (' + a + '/' + b + ') · [ sin(' + a + 'x) / (' + a + 'x) ]，令 θ = ' + a + 'x → 0，得極限 ' + ans2 + '。',
              [
                {
                  text: d1b,
                  reason: '錯誤：配湊係數時將分子與分母常數寫反，誤得 ' + b + '/' + a + ' = ' + d1b + '。'
                },
                {
                  text: d2b,
                  reason: '錯誤：直接將 x = 0 代入分子 sin 0 = 0 而忽略分母亦趨近 0，屬 0/0 不定型而非 0。'
                },
                {
                  text: d3b,
                  reason: '錯誤：直接套用 lim(x → 0) (sin x / x) = 1，忽略角度係數 ' + a + ' 與分母係數 ' + b + '。'
                }
              ],
              [
                '步驟 1：將原式改寫為 (' + a + '/' + b + ') · [ sin(' + a + 'x) / (' + a + 'x) ]。',
                '步驟 2：當 x → 0 時 θ = ' + a + 'x → 0，故 lim(θ → 0) (sin θ / θ) = 1。',
                '步驟 3：因此極限值為 (' + a + '/' + b + ') × 1 = ' + ans2 + '。'
              ],
              '重要三角極限：lim(x → 0) [ sin(ax) / (bx) ] = a / b（其中 b ≠ 0）。',
              v + s
            );
          } else {
            var kIdx = idx2 - 3;
            var a2 = 3 + kIdx + s;
            var b2 = 1 + kIdx + (s % 2);
            var den2 = b2 === 1 ? 'x²' : b2 + 'x²';
            var stem3 = '求三角極限值 lim(x → 0) [ (1 - cos(' + a2 + 'x)) / (' + den2 + ') ]。';

            var ans3 = fmtFrac(a2 * a2, 2 * b2);
            var d1c = fmtFrac(a2 * a2, b2);
            var d2c = fmtFrac(a2, 2 * b2);
            var d3c = fmtFrac(a2, b2);

            return packQ(
              makeId('m3-1-u1-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-1-u1-gen3',
              stem3,
              ans3,
              '正確：利用 1 - cos(' + a2 + 'x) = 2 sin²(' + a2 + 'x/2)，原式極限為 2 · (' + a2 + '/2)² / ' + b2 + ' = ' + ans3 + '。',
              [
                {
                  text: d1c,
                  reason: '錯誤：套用半角公式或乘以 (1 + cos(' + a2 + 'x)) 時漏掉分母係數 2，誤算成 ' + d1c + '。'
                },
                {
                  text: d2c,
                  reason: '錯誤：展開 sin²(' + a2 + 'x/2) 時忘記將角度係數 ' + a2 + ' 平方，誤得 ' + d2c + '。'
                },
                {
                  text: d3c,
                  reason: '錯誤：誤將 1 - cos(' + a2 + 'x) 當成與 ' + a2 + 'x² 等價，漏掉平方與係數 1/2 而得 ' + d3c + '。'
                }
              ],
              [
                '步驟 1：利用半角恆等式 1 - cos(' + a2 + 'x) = 2 sin²(' + a2 + 'x / 2)。',
                '步驟 2：改寫為 (2 / ' + b2 + ') · (' + a2 + '/2)² · [ sin(' + a2 + 'x/2) / (' + a2 + 'x/2) ]²。',
                '步驟 3：當 x → 0 時括號內極限為 1，故原式 = ' + (a2 * a2) + ' / ' + (2 * b2) + ' = ' + ans3 + '。'
              ],
              '重要二階三角極限：lim(x → 0) [ (1 - cos(ax)) / (bx²) ] = a² / (2b)。',
              v + s
            );
          }
        }
      }
    },

    /* ========================================================================
       Unit 2: m3-1-u2（微分與應用）
       ======================================================================== */
    {
      templateId: 'm3-1-u2-gen1',
      unitId: 'm3-1-u2',
      difficulty: 'basic',
      isExtended: false,
      title: '多項式導數與指定點切線斜率',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var a = 1 + (v % 3) + (s % 2);
        var b = 1 + Math.floor(v / 3) + (s % 3);
        var c = 2 + ((v * 2 + s) % 5);
        var d = 1 + ((v + s * 2) % 6);
        var x0 = 2 + (v % 3) + s;
        var poly = fmtPoly([[a, 'x³'], [b, 'x²'], [c, 'x'], [d, '']]);
        var dPoly = fmtPoly([[3 * a, 'x²'], [2 * b, 'x'], [c, '']]);
        var stem = '已知多項式函數 f(x) = ' + poly + '，求曲線 y = f(x) 在 x = ' + x0 + ' 處的切線斜率 f\'(' + x0 + ')。';

        var ansVal = 3 * a * x0 * x0 + 2 * b * x0 + c;
        var d1Val = 3 * a * x0 * x0 + 2 * b * x0;
        var d2Val = a * x0 * x0 + b * x0 + c;
        var d3Val = ansVal + d;

        return packQ(
          makeId('m3-1-u2-gen1', v, s),
          'basic',
          false,
          '參數演練',
          'm3-1-u2-gen1',
          stem,
          String(ansVal),
          '正確：f\'(x) = ' + dPoly + '，代入 x = ' + x0 + ' 得 f\'(' + x0 + ') = ' + ansVal + '。',
          [
            {
              text: String(d1Val),
              reason: '錯誤：微分一次項 ' + c + 'x 時誤寫為 0，遺漏常數項 +' + c + ' 而得 ' + d1Val + '。'
            },
            {
              text: String(d2Val),
              reason: '錯誤：微分冪函數時只降次卻忘記乘上原次方係數 3 與 2，誤算出 ' + d2Val + '。'
            },
            {
              text: String(d3Val),
              reason: '錯誤：常數項 ' + d + ' 的導數應為 0，誤將 +' + d + ' 保留在導函數中而得 ' + d3Val + '。'
            }
          ],
          [
            '步驟 1：利用多項式微分公式 (xⁿ)\' = n xⁿ⁻¹，求導函數 f\'(x) = ' + dPoly + '。',
            '步驟 2：曲線在 x = ' + x0 + ' 的切線斜率即為一階導數值 f\'(' + x0 + ')。',
            '步驟 3：代入 x = ' + x0 + '：' + (3 * a) + '(' + (x0 * x0) + ') + ' + (2 * b) + '(' + x0 + ') + ' + c + ' = ' + ansVal + '。'
          ],
          '多項式函數 f(x) 在 x = x₀ 處的切線斜率等於導數 f\'(x₀)，且常數項微分為 0。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-1-u2-gen2',
      unitId: 'm3-1-u2',
      difficulty: 'standard',
      isExtended: false,
      title: '三次函數臨界點、極值差與反曲點',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var m = 1 + idx + s;
          var h = 2 + (idx % 3) + (s % 2);
          var k = 2 + idx + 2 * s;
          var c2 = -3 * m;
          var c1 = 3 * (m * m - h * h);
          var poly = fmtPoly([[1, 'x³'], [c2, 'x²'], [c1, 'x'], [k, '']]);
          var stem = '已知三次函數 f(x) = ' + poly + '，求此函數的相對極大值與相對極小值之差（極大值 − 極小值）。';

          var ansVal = 4 * h * h * h;
          var d1Val = 2 * h * h * h;
          var d2Val = 2 * h;
          var d3Val = 8 * h * h * h;
          var xMax = m - h;
          var xMin = m + h;

          return packQ(
            makeId('m3-1-u2-gen2', v, s),
            'standard',
            false,
            '參數演練',
            'm3-1-u2-gen2',
            stem,
            String(ansVal),
            '正確：臨界點為 x = ' + xMax + '（極大）與 x = ' + xMin + '（極小），極大值減極小值 = 4h³ = 4×' + (h * h * h) + ' = ' + ansVal + '。',
            [
              {
                text: String(d1Val),
                reason: '錯誤：只算了極大值與反曲點函數值的半幅差 2h³ = ' + d1Val + '，忘記乘以 2。'
              },
              {
                text: String(d2Val),
                reason: '錯誤：誤將兩臨界點的 x 座標距離 (' + xMin + ') - (' + xMax + ') = ' + d2Val + ' 當成極值之差。'
              },
              {
                text: String(d3Val),
                reason: '錯誤：誤將兩臨界點間距 (2h) 直接三次方得 8h³ = ' + d3Val + '，忽略首項積分係數 1/2。'
              }
            ],
            [
              '步驟 1：求導數 f\'(x) = ' + fmtPoly([[3, 'x²'], [-6 * m, 'x'], [c1, '']]) + ' = 3' + fmtShift('x', xMax) + fmtShift('x', xMin) + '。',
              '步驟 2：令 f\'(x) = 0 得臨界點 x = ' + xMax + '（極大）與 x = ' + xMin + '（極小），中心半距 h = ' + h + '。',
              '步驟 3：代入 f(' + xMax + ') - f(' + xMin + ') = 4h³ = 4 × ' + h + '³ = ' + ansVal + '。'
            ],
            '首項係數為 a 的三次函數若兩極值點相距 2h，則極大值與極小值之差恆為 4|a|h³。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var m2 = 1 + idx2 + s;
          var h2 = 1 + (idx2 % 2);
          var k2 = 5 + idx2 * 2 + s;
          var c2b = -3 * m2;
          var c1b = 3 * (m2 * m2 - h2 * h2);
          var poly2 = fmtPoly([[1, 'x³'], [c2b, 'x²'], [c1b, 'x'], [k2, '']]);
          var stem2 = '求三次函數 f(x) = ' + poly2 + ' 圖形的反曲點座標。';

          var y0 = m2 * m2 * m2 - 3 * m2 * h2 * h2 + k2;
          var ansStr = '(' + m2 + ', ' + y0 + ')';
          var d1Str = '(' + (-m2) + ', ' + y0 + ')';
          var d2Str = '(' + (3 * m2) + ', ' + y0 + ')';
          var d3Str = '(' + m2 + ', ' + k2 + ')';

          return packQ(
            makeId('m3-1-u2-gen2', v, s),
            'standard',
            false,
            '參數演練',
            'm3-1-u2-gen2',
            stem2,
            ansStr,
            '正確：f\'\'(x) = 6x - ' + (6 * m2) + ' = 0 得 x = ' + m2 + '，代入原函數得 f(' + m2 + ') = ' + y0 + '，故反曲點為 ' + ansStr + '。',
            [
              {
                text: d1Str,
                reason: '錯誤：解 f\'\'(x) = 6x - ' + (6 * m2) + ' = 0 時移項正負號出錯，誤得橫坐標 x = ' + (-m2) + '。'
              },
              {
                text: d2Str,
                reason: '錯誤：誤將二次項係數絕對值 ' + (3 * m2) + ' 直接當成反曲點橫坐標，忘記除以 3a = 3。'
              },
              {
                text: d3Str,
                reason: '錯誤：求得反曲點橫坐標 x = ' + m2 + ' 後未代入原函數，誤以常數項 ' + k2 + ' 當作縱坐標。'
              }
            ],
            [
              '步驟 1：求一階導數 f\'(x) = ' + fmtPoly([[3, 'x²'], [-6 * m2, 'x'], [c1b, '']]) + '。',
              '步驟 2：求二階導數 f\'\'(x) = 6x - ' + (6 * m2) + '，令 f\'\'(x) = 0 得 x = ' + m2 + '（左右凹凸性變號）。',
              '步驟 3：代入原函數 f(' + m2 + ') = ' + y0 + '，得反曲點座標 ' + ansStr + '。'
            ],
            '三次函數的唯一反曲點（亦為對稱中心）滿足二階導數 f\'\'(x) = 0，橫坐標為 -b / (3a)。',
            v + s
          );
        }
      }
    },

    {
      templateId: 'm3-1-u2-gen3',
      unitId: 'm3-1-u2',
      difficulty: 'advanced',
      isExtended: true,
      title: '連鎖律、商律微分與圍欄最佳化',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          if (idx < 3) {
            var a = 2 * (1 + idx) + 2 * (s % 2);
            var b = 1 + idx + s;
            var u = a + b;
            var stem = '已知合成函數 f(x) = (' + a + 'x + ' + b + ')³，利用連鎖律求導數值 f\'(1)。';

            var ansVal = 3 * a * u * u;
            var d1Val = 3 * u * u;
            var d2Val = a * u * u;
            var d3Val = 3 * a * u * u * u;

            return packQ(
              makeId('m3-1-u2-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-1-u2-gen3',
              stem,
              String(ansVal),
              '正確：由連鎖律 f\'(x) = 3(' + a + 'x + ' + b + ')² · ' + a + '，代入 x = 1 得 3 × ' + a + ' × ' + u + '² = ' + ansVal + '。',
              [
                {
                  text: String(d1Val),
                  reason: '錯誤：微分合成函數時忘記乘上內層函數的導數 ' + a + '，誤算成 3 × ' + u + '² = ' + d1Val + '。'
                },
                {
                  text: String(d2Val),
                  reason: '錯誤：忘記乘上外層冪次的係數 3，誤算成 ' + a + ' × ' + u + '² = ' + d2Val + '。'
                },
                {
                  text: String(d3Val),
                  reason: '錯誤：微分時忘記將外層次方由 3 降為 2，誤算成 3 × ' + a + ' × ' + u + '³ = ' + d3Val + '。'
                }
              ],
              [
                '步驟 1：設內層函數 u(x) = ' + a + 'x + ' + b + '，外層為 u³。',
                '步驟 2：套用連鎖律 f\'(x) = 3u² · u\'(x) = 3(' + a + 'x + ' + b + ')² · ' + a + '。',
                '步驟 3：代入 x = 1 得 u(1) = ' + u + '，故 f\'(1) = 3 × ' + a + ' × ' + (u * u) + ' = ' + ansVal + '。'
              ],
              '連鎖律（Chain Rule）：若 f(x) = g(h(x))，則 f\'(x) = g\'(h(x)) · h\'(x)。',
              v + s
            );
          } else {
            var kIdx = idx - 3;
            var k = 5 + 2 * kIdx + 2 * s;
            var L = 4 * k;
            var stem2 =
              '農夫準備用總長 ' + L + ' 公尺的圍欄，緊靠一面筆直的現成牆壁圍出一個長方形菜園（牆壁那一側不需圍欄）。求此菜園可圍出的最大面積（平方公尺）。';

            var ansVal2 = 2 * k * k;
            var d1Val2 = k * k;
            var d2Val2 = 4 * k * k;
            var d3Val2 = k;

            return packQ(
              makeId('m3-1-u2-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-1-u2-gen3',
              stem2,
              String(ansVal2),
              '正確：設垂直牆面之寬為 x，平行牆面之長為 ' + L + ' - 2x，面積 A(x) = ' + L + 'x - 2x²；A\'(x) = 0 得 x = ' + k + '，最大面積為 ' + ansVal2 + '。',
              [
                {
                  text: String(d1Val2),
                  reason: '錯誤：誤以為四面皆須圍欄，算成正方形面積 (' + L + '/4)² = ' + d1Val2 + '。'
                },
                {
                  text: String(d2Val2),
                  reason: '錯誤：誤將寬與長皆設為 ' + L + '/2，未考慮兩條寬邊共占 2x，誤算成 ' + d2Val2 + '。'
                },
                {
                  text: String(d3Val2),
                  reason: '錯誤：僅求出使面積最大的寬度 x = ' + k + ' 公尺，忘記代入面積公式 A(x)。'
                }
              ],
              [
                '步驟 1：設垂直牆壁的兩側寬各為 x，則平行牆壁的長為 y = ' + L + ' - 2x。',
                '步驟 2：面積函數 A(x) = x(' + L + ' - 2x) = ' + L + 'x - 2x²，微分得 A\'(x) = ' + L + ' - 4x。',
                '步驟 3：令 A\'(x) = 0 得 x = ' + k + '（此時 y = ' + (2 * k) + '），最大面積 A(' + k + ') = ' + k + ' × ' + (2 * k) + ' = ' + ansVal2 + '。'
              ],
              '微分最佳化步驟：建立單變數目標函數 → 求導數臨界點 → 驗證極大／極小值並代回求目標值。',
              v + s
            );
          }
        } else {
          var idx2 = (v - 1) / 2;
          var a2 = 3 + idx2 + s;
          var d2 = 2 + (idx2 % 3) + (s % 2);
          var c2 = 1 + (idx2 % 2);
          var b2 = 1 + (idx2 % 3);
          var numS = fmtPoly([[a2, 'x'], [b2, '']]);
          var denS = fmtPoly([[c2, 'x'], [d2, '']]);
          var stem3 = '已知有理函數 f(x) = (' + numS + ') / (' + denS + ')，利用商律求導數值 f\'(0)。';

          var det = a2 * d2 - b2 * c2;
          var sumDet = a2 * d2 + b2 * c2;
          var ans3 = fmtFrac(det, d2 * d2);
          var d1c = fmtFrac(sumDet, d2 * d2);
          var d2c = fmtFrac(-det, d2 * d2);
          var d3c = fmtFrac(det, d2);

          return packQ(
            makeId('m3-1-u2-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-1-u2-gen3',
            stem3,
            ans3,
            '正確：由商律 f\'(x) = [' + a2 + '(' + denS + ') - ' + c2 + '(' + numS + ')] / (' + denS + ')² = ' + det + ' / (' + denS + ')²，代入 x = 0 得 ' + ans3 + '。',
            [
              {
                text: d1c,
                reason: '錯誤：套用商律時分子的減號誤寫成加號，算得 (' + (a2 * d2) + ' + ' + (b2 * c2) + ')/' + (d2 * d2) + ' = ' + d1c + '。'
              },
              {
                text: d2c,
                reason: '錯誤：套用商律時分子兩項相減順序寫反（寫成 g\'f - f\'g），正負號相反得 ' + d2c + '。'
              },
              {
                text: d3c,
                reason: '錯誤：商律分母忘記平方，直接除以 ' + d2 + ' 而非 ' + (d2 * d2) + '，誤得 ' + d3c + '。'
              }
            ],
            [
              '步驟 1：套用商律 (u/v)\' = (u\'v - uv\') / v²，其中 u\' = ' + a2 + '，v\' = ' + c2 + '。',
              '步驟 2：分子化簡為 ' + a2 + '(' + denS + ') - ' + c2 + '(' + numS + ') = ' + (a2 * d2) + ' - ' + (b2 * c2) + ' = ' + det + '。',
              '步驟 3：代入 x = 0，分母為 ' + d2 + '² = ' + (d2 * d2) + '，故 f\'(0) = ' + ans3 + '。'
            ],
            '微分商律：(u / v)\' = (u\'v - uv\') / v²，注意分子順序與分母必須平方。',
            v + s
          );
        }
      }
    },

    /* ========================================================================
       Unit 3: m3-1-u3（積分與應用）
       ======================================================================== */
    {
      templateId: 'm3-1-u3-gen1',
      unitId: 'm3-1-u3',
      difficulty: 'basic',
      isExtended: false,
      title: '多項式定積分（微積分基本定理）',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var a = 1 + (v % 3) + (s % 2);
        var b = 1 + Math.floor(v / 3);
        var c = 1 + ((v + s) % 5);
        var x1 = 1 + (v % 2) + (s % 2);
        var x2 = x1 + 2;
        var integrand = fmtPoly([[3 * a, 'x²'], [2 * b, 'x'], [c, '']]);
        var anti = fmtPoly([[a, 'x³'], [b, 'x²'], [c, 'x']]);
        var stem = '利用微積分基本定理，計算定積分 ∫[' + x1 + ' 到 ' + x2 + '] (' + integrand + ') dx。';

        function F(x) {
          return a * x * x * x + b * x * x + c * x;
        }
        var f2 = F(x2);
        var f1 = F(x1);
        var ansVal = f2 - f1;
        var d1Val = f2;
        var d2Val = f2 + f1;
        var d3Val = f1 - f2;

        return packQ(
          makeId('m3-1-u3-gen1', v, s),
          'basic',
          false,
          '參數演練',
          'm3-1-u3-gen1',
          stem,
          String(ansVal),
          '正確：反導函數 F(x) = ' + anti + '，故定積分 = F(' + x2 + ') - F(' + x1 + ') = ' + f2 + ' - ' + f1 + ' = ' + ansVal + '。',
          [
            {
              text: String(d1Val),
              reason: '錯誤：僅代入上限計算 F(' + x2 + ') = ' + f2 + '，忘記減去下限值 F(' + x1 + ') = ' + f1 + '。'
            },
            {
              text: String(d2Val),
              reason: '錯誤：誤將微積分基本定理的減號寫成加號，算得 F(' + x2 + ') + F(' + x1 + ') = ' + d2Val + '。'
            },
            {
              text: String(d3Val),
              reason: '錯誤：上下限代入順序寫反，算成 F(' + x1 + ') - F(' + x2 + ') = ' + d3Val + '。'
            }
          ],
          [
            '步驟 1：求反導函數 F(x) = ' + anti + '。',
            '步驟 2：分別計算 F(' + x2 + ') = ' + f2 + ' 與 F(' + x1 + ') = ' + f1 + '。',
            '步驟 3：由微積分基本定理得 ∫ = F(' + x2 + ') - F(' + x1 + ') = ' + f2 + ' - ' + f1 + ' = ' + ansVal + '。'
          ],
          '微積分基本定理：若 F\'(x) = f(x)，則 ∫[a 到 b] f(x) dx = F(b) - F(a)。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-1-u3-gen2',
      unitId: 'm3-1-u3',
      difficulty: 'standard',
      isExtended: false,
      title: '拋物線與直線所圍區域面積',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var a = 1 + (v % 3);
        var d = 2 + Math.floor(v / 3) + (s % 3);
        var p = 1 + (v % 2) + s;
        var q = p + d;
        var paraStr = fmtPoly([[a, 'x²']]);
        var lineStr = fmtPoly([[a * (p + q), 'x'], [-a * p * q, '']]);
        var stem = '求拋物線 y = ' + paraStr + ' 與直線 y = ' + lineStr + ' 所圍封閉區域的面積。';

        var ans = fmtFrac(a * d * d * d, 6);
        var d1 = fmtFrac(a * d * d * d, 3);
        var d2 = fmtFrac(a * d * d, 6);
        var d3 = fmtFrac(a * d * d * d, 2);

        return packQ(
          makeId('m3-1-u3-gen2', v, s),
          'standard',
          false,
          '參數演練',
          'm3-1-u3-gen2',
          stem,
          ans,
          '正確：兩圖形交於 x = ' + p + ' 與 x = ' + q + '，所圍面積 = (|a|/6)(β - α)³ = (' + a + '/6)·' + d + '³ = ' + ans + '。',
          [
            {
              text: d1,
              reason: '錯誤：套用拋物線與直線面積速算公式時，誤將分母 6 記成 3，算得 ' + d1 + '。'
            },
            {
              text: d2,
              reason: '錯誤：計算面積時忘記將交點橫坐標差 (β - α) 取三次方，誤以二次方算出 ' + d2 + '。'
            },
            {
              text: d3,
              reason: '錯誤：積分計算二次函數時係數化簡錯誤，誤將分母算成 2 而得 ' + d3 + '。'
            }
          ],
          [
            '步驟 1：聯立 ' + paraStr + ' = ' + lineStr + '，移項因式分解得 ' + a + '(x - ' + p + ')(x - ' + q + ') = 0，交點橫坐標為 x = ' + p + ', ' + q + '。',
            '步驟 2：在 [' + p + ', ' + q + '] 上直線位於拋物線上方，面積 = ∫[' + p + ' 到 ' + q + '] (' + lineStr + ' - ' + paraStr + ') dx。',
            '步驟 3：套用公式 (|a|/6)(q - p)³ = (' + a + '/6) × ' + d + '³ = ' + ans + '。'
          ],
          '拋物線 y = ax² + bx + c 與直線交於 x = α, β 時，所圍面積恆為 (|a| / 6)|β - α|³。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-1-u3-gen3',
      unitId: 'm3-1-u3',
      difficulty: 'advanced',
      isExtended: true,
      title: '圓盤法旋轉體體積與代換積分',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var k = 2 + (idx % 3) + (s % 2);
          var a = 1 + (idx % 2) + s;
          var b = a + 2 + Math.floor(idx / 2);
          var diffSq = b * b - a * a;
          var stem =
            '將曲線 y = ' + k + '√x、x 軸與直線 x = ' + a + '、x = ' + b +
            ' 所圍區域繞 x 軸旋轉一圈，利用圓盤法求此旋轉體的體積。';

          var ans = fmtPiFrac(k * k * diffSq, 2);
          var d1 = fmtPiFrac(k * diffSq, 2);
          var d2 = fmtPiFrac(k * k * diffSq, 1);
          var d3 = fmtFrac(k * k * diffSq, 2);

          return packQ(
            makeId('m3-1-u3-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-1-u3-gen3',
            stem,
            ans,
            '正確：V = π ∫[' + a + ' 到 ' + b + '] (' + k + '√x)² dx = ' + (k * k) + 'π [x²/2](' + a + '→' + b + ') = ' + ans + '。',
            [
              {
                text: d1,
                reason: '錯誤：計算 [f(x)]² = (' + k + '√x)² 時只對 √x 平方，忘記將係數 ' + k + ' 平方，誤得 ' + d1 + '。'
              },
              {
                text: d2,
                reason: '錯誤：求 x 的反導函數時忘記除以 2，誤將 x 積分寫成 x² 而得 ' + d2 + '。'
              },
              {
                text: d3,
                reason: '錯誤：套用圓盤法公式 V = π ∫ [f(x)]² dx 時遺漏圓周率 π，誤得 ' + d3 + '。'
              }
            ],
            [
              '步驟 1：由圓盤法，繞 x 軸旋轉體體積 V = π ∫[' + a + ' 到 ' + b + '] [f(x)]² dx。',
              '步驟 2：代入 [f(x)]² = (' + k + '√x)² = ' + (k * k) + 'x。',
              '步驟 3：計算 V = ' + (k * k) + 'π · (' + b + '² - ' + a + '²) / 2 = ' + ans + '。'
            ],
            '圓盤法：曲線 y = f(x) 在 [a, b] 上繞 x 軸旋轉所得立體體積為 V = π ∫[a 到 b] [f(x)]² dx。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var a2 = 2 + (idx2 % 3);
          var b2 = 1 + Math.floor(idx2 / 3) + s;
          var h2 = 1 + (idx2 % 2);
          var k2 = 1 + (idx2 % 2) + (s % 2);
          var kPrefix = k2 === 1 ? '' : String(k2);
          var stem2 = '利用變數代換法，計算定積分 ∫[0 到 ' + h2 + '] ' + kPrefix + '(' + a2 + 'x + ' + b2 + ')² dx。';

          var u1 = b2;
          var u2 = a2 * h2 + b2;
          var cubeDiff = u2 * u2 * u2 - u1 * u1 * u1;
          var sqDiff = u2 * u2 - u1 * u1;
          var ans2 = fmtFrac(k2 * cubeDiff, 3 * a2);
          var d1b = fmtFrac(k2 * cubeDiff, 3);
          var d2b = fmtFrac(k2 * u2 * u2 * u2, 3 * a2);
          var d3b = fmtFrac(k2 * sqDiff, 2 * a2);

          return packQ(
            makeId('m3-1-u3-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-1-u3-gen3',
            stem2,
            ans2,
            '正確：令 u = ' + a2 + 'x + ' + b2 + '，dx = du/' + a2 + '，新上下限為 ' + u1 + ' 到 ' + u2 + '，積分得 (' + k2 + '/' + (3 * a2) + ')(' + u2 + '³ - ' + u1 + '³) = ' + ans2 + '。',
            [
              {
                text: d1b,
                reason: '錯誤：變數代換 u = ' + a2 + 'x + ' + b2 + ' 時忘記除以 du/dx = ' + a2 + '，誤得 ' + d1b + '。'
              },
              {
                text: d2b,
                reason: '錯誤：換元後僅代入新上限 u = ' + u2 + '，誤以為原下限 x = 0 對應 u = 0 而遺漏減去 ' + u1 + '³，誤得 ' + d2b + '。'
              },
              {
                text: d3b,
                reason: '錯誤：對 u² 積分時誤算成 u²/2 而非 u³/3，得出 ' + d3b + '。'
              }
            ],
            [
              '步驟 1：令 u = ' + a2 + 'x + ' + b2 + '，則 du = ' + a2 + ' dx，即 dx = du / ' + a2 + '。',
              '步驟 2：轉換上下限：當 x = 0 時 u = ' + u1 + '；當 x = ' + h2 + ' 時 u = ' + u2 + '。',
              '步驟 3：原式 = (' + k2 + '/' + a2 + ') ∫[' + u1 + ' 到 ' + u2 + '] u² du = (' + k2 + '/' + (3 * a2) + ')(' + (u2 * u2 * u2) + ' - ' + (u1 * u1 * u1) + ') = ' + ans2 + '。'
            ],
            '定積分變數代換法須同時替換微分元 dx 與積分上下限，切勿忘記除以內層導數與轉換下限。',
            v + s
          );
        }
      }
    },

    /* ========================================================================
       Unit 4: m3-2-u1（機率分布與統計）
       ======================================================================== */
    {
      templateId: 'm3-2-u1-gen1',
      unitId: 'm3-2-u1',
      difficulty: 'basic',
      isExtended: false,
      title: '離散隨機變數期望值與變異數線性變換',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var a = 2 + (idx % 3);
          var b = 3 + idx + s;
          var mu = 4 + idx + 2 * s;
          var vX = 2 + (idx % 4) + (s % 3);
          var stem =
            '已知離散隨機變數 X 的期望值 E(X) = ' + mu + '、變異數 Var(X) = ' + vX +
            '。若定義新隨機變數 Y = ' + a + 'X + ' + b + '，求 E(Y) 與 Var(Y)。';

          var eY = a * mu + b;
          var varY = a * a * vX;
          var ans = 'E(Y) = ' + eY + '，Var(Y) = ' + varY;
          var d1 = 'E(Y) = ' + eY + '，Var(Y) = ' + (a * vX);
          var d2 = 'E(Y) = ' + eY + '，Var(Y) = ' + (varY + b);
          var d3 = 'E(Y) = ' + (a * mu) + '，Var(Y) = ' + varY;

          return packQ(
            makeId('m3-2-u1-gen1', v, s),
            'basic',
            false,
            '參數演練',
            'm3-2-u1-gen1',
            stem,
            ans,
            '正確：E(Y) = ' + a + 'E(X) + ' + b + ' = ' + eY + '，Var(Y) = ' + a + '²Var(X) = ' + varY + '。',
            [
              {
                text: d1,
                reason: '錯誤：計算變異數縮放時忘記將係數 ' + a + ' 平方，誤寫成 ' + a + '·Var(X) = ' + (a * vX) + '。'
              },
              {
                text: d2,
                reason: '錯誤：平移常數 +' + b + ' 不改變資料離散程度，變異數不應加上 ' + b + '。'
              },
              {
                text: d3,
                reason: '錯誤：計算線性期望值 E(' + a + 'X + ' + b + ') 時遺漏加上平移常數 ' + b + '。'
              }
            ],
            [
              '步驟 1：由期望值線性性質 E(aX + b) = aE(X) + b = ' + a + '(' + mu + ') + ' + b + ' = ' + eY + '。',
              '步驟 2：由變異數性質 Var(aX + b) = a²Var(X) = ' + a + '² × ' + vX + ' = ' + varY + '。'
            ],
            '線性變換 Y = aX + b 滿足 E(Y) = aE(X) + b 與 Var(Y) = a²Var(X)（平移不影響變異數）。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var a2 = 2 + (idx2 % 3);
          var b2 = 5 + 2 * idx2 + s;
          var mu2 = 2 + idx2 + s;
          var sd2 = 2 + (idx2 % 4) + (s % 2);
          var stem2 =
            '已知離散隨機變數 X 的期望值 E(X) = ' + mu2 + '、標準差 σ(X) = ' + sd2 +
            '。若定義 Y = -' + a2 + 'X + ' + b2 + '，求 E(Y) 與 σ(Y)。';

          var eY2 = -a2 * mu2 + b2;
          var sdY2 = a2 * sd2;
          var ans2 = 'E(Y) = ' + eY2 + '，σ(Y) = ' + sdY2;
          var d1b = 'E(Y) = ' + eY2 + '，σ(Y) = ' + (-sdY2);
          var d2b = 'E(Y) = ' + eY2 + '，σ(Y) = ' + (a2 * a2 * sd2);
          var d3b = 'E(Y) = ' + (a2 * mu2 + b2) + '，σ(Y) = ' + sdY2;

          return packQ(
            makeId('m3-2-u1-gen1', v, s),
            'basic',
            false,
            '參數演練',
            'm3-2-u1-gen1',
            stem2,
            ans2,
            '正確：E(Y) = -' + a2 + '(' + mu2 + ') + ' + b2 + ' = ' + eY2 + '，σ(Y) = |-' + a2 + '|σ(X) = ' + sdY2 + '。',
            [
              {
                text: d1b,
                reason: '錯誤：標準差必為非負數，線性縮放係數必須取絕對值 |-' + a2 + '|，不可得出負標準差。'
              },
              {
                text: d2b,
                reason: '錯誤：混淆標準差與變異數的縮放公式，誤將係數平方為 ' + (a2 * a2) + 'σ(X)。'
              },
              {
                text: d3b,
                reason: '錯誤：計算期望值時誤對係數 -' + a2 + ' 取絕對值，期望值會保留正負號。'
              }
            ],
            [
              '步驟 1：E(Y) = -' + a2 + 'E(X) + ' + b2 + ' = -' + a2 + '(' + mu2 + ') + ' + b2 + ' = ' + eY2 + '。',
              '步驟 2：σ(Y) = |-' + a2 + '|σ(X) = ' + a2 + ' × ' + sd2 + ' = ' + sdY2 + '。'
            ],
            '線性變換 Y = aX + b 時，期望值保留係數正負號，而標準差 σ(Y) = |a|σ(X) 恆為非負。',
            v + s
          );
        }
      }
    },

    {
      templateId: 'm3-2-u1-gen2',
      unitId: 'm3-2-u1',
      difficulty: 'standard',
      isExtended: false,
      title: '二項分布 B(n, p) 期望值與標準差',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var configs = [
          [1, 2, 16, 2],
          [1, 2, 36, 3],
          [1, 2, 64, 4],
          [1, 5, 25, 2],
          [4, 5, 25, 2],
          [1, 5, 100, 4],
          [4, 5, 100, 4],
          [1, 3, 18, 2],
          [2, 3, 18, 2],
          [1, 3, 72, 4],
          [1, 4, 48, 3],
          [3, 4, 48, 3]
        ];
        var cfg = configs[v % 12];
        var u = cfg[0];
        var d = cfg[1];
        var k = 1 + s;
        var n = cfg[2] * k * k;
        var sigma = cfg[3] * k;
        var E = (u * n) / d;
        var Var = sigma * sigma;
        var pStr = fmtFrac(u, d);
        var qStr = fmtFrac(d - u, d);
        var stem =
          '某獨立重複試驗共進行 n = ' + n + ' 次，每次成功機率皆為 p = ' + pStr +
          '。若隨機變數 X 表示成功次數（即 X ~ B(' + n + ', ' + pStr + ')），求期望值 E(X) 與標準差 σ(X)。';

        var ans = 'E(X) = ' + E + '，σ(X) = ' + sigma;
        var d1 = 'E(X) = ' + E + '，σ(X) = ' + Var;
        var d2 = 'E(X) = ' + Var + '，σ(X) = ' + sigma;
        var d3 = 'E(X) = ' + E + '，σ(X) = ' + fmtSqrt(E);

        return packQ(
          makeId('m3-2-u1-gen2', v, s),
          'standard',
          false,
          '參數演練',
          'm3-2-u1-gen2',
          stem,
          ans,
          '正確：E(X) = np = ' + n + ' × (' + pStr + ') = ' + E + '，σ(X) = √(np(1 - p)) = √(' + Var + ') = ' + sigma + '。',
          [
            {
              text: d1,
              reason: '錯誤：求出變異數 np(1 - p) = ' + Var + ' 後忘記開根號，誤將變異數當成標準差。'
            },
            {
              text: d2,
              reason: '錯誤：誤將期望值套成變異數公式 np(1 - p) = ' + Var + '，期望值應為 np = ' + E + '。'
            },
            {
              text: d3,
              reason: '錯誤：計算標準差時遺漏乘上失敗機率 (1 - p) = ' + qStr + '，誤算成 √(np) = ' + fmtSqrt(E) + '。'
            }
          ],
          [
            '步驟 1：二項分布期望值 E(X) = np = ' + n + ' × (' + pStr + ') = ' + E + '。',
            '步驟 2：二項分布變異數 Var(X) = np(1 - p) = ' + E + ' × (' + qStr + ') = ' + Var + '。',
            '步驟 3：開根號得標準差 σ(X) = √' + Var + ' = ' + sigma + '。'
          ],
          '二項分布 X ~ B(n, p) 的期望值 E(X) = np、變異數 Var(X) = np(1 - p)、標準差 σ(X) = √[np(1 - p)]。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-2-u1-gen3',
      unitId: 'm3-2-u1',
      difficulty: 'advanced',
      isExtended: false,
      title: '幾何分布無記憶性、常態 68-95-99.7 與信賴區間寬度',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var mode = v % 3;
        var idx = Math.floor(v / 3);

        if (mode === 0) {
          var q = 3 + idx + s;
          var m = 2 + idx + (s % 2);
          var pStr = fmtFrac(1, q);
          var failStr = fmtFrac(q - 1, q);
          var stem =
            '進行獨立重複伯努利試驗，每次成功機率為 p = ' + pStr +
            '，設 X 為首次成功所需的試驗次數。已知前 ' + m + ' 次試驗皆未成功，求總試驗次數超過 ' +
            (m + 2) + ' 次的條件機率 P(X > ' + (m + 2) + ' | X > ' + m + ')。';

          var ans = fmtFrac((q - 1) * (q - 1), q * q);
          var d1 = fmtFrac(Math.pow(q - 1, m + 2), Math.pow(q, m + 2));
          var d2 = fmtFrac(1, q * q);
          var d3 = fmtFrac(q - 1, q * q);

          return packQ(
            makeId('m3-2-u1-gen3', v, s),
            'advanced',
            false,
            '參數演練',
            'm3-2-u1-gen3',
            stem,
            ans,
            '正確：由幾何分布無記憶性，P(X > ' + (m + 2) + ' | X > ' + m + ') = P(X > 2) = (1 - p)² = (' + failStr + ')² = ' + ans + '。',
            [
              {
                text: d1,
                reason: '錯誤：忽略條件機率與無記憶性，誤算成無條件機率 P(X > ' + (m + 2) + ') = (' + failStr + ')^' + (m + 2) + ' = ' + d1 + '。'
              },
              {
                text: d2,
                reason: '錯誤：誤將失敗機率 (1 - p) 寫成成功機率 p，算得 p² = ' + d2 + '。'
              },
              {
                text: d3,
                reason: '錯誤：誤算成「第 ' + (m + 2) + ' 次恰好首次成功」的條件機率 (1 - p)p = ' + d3 + '。'
              }
            ],
            [
              '步驟 1：幾何分布具無記憶性：P(X > m + k | X > m) = P(X > k) = (1 - p)^k。',
              '步驟 2：本題 k = 2，失敗機率 1 - p = ' + failStr + '。',
              '步驟 3：故所求機率為 (' + failStr + ')² = ' + ans + '。'
            ],
            '幾何分布無記憶性：過去已失敗 m 次不影響後續還需失敗 k 次的條件機率，恆等於 (1 - p)^k。',
            v + s
          );
        } else if (mode === 1) {
          var mu = 60 + 5 * idx + 3 * s;
          var sd = 4 + idx + s;
          var normCases = [
            {
              lo: -1, hi: 2, ans: '81.5%',
              cReason: '正確：[μ - σ, μ + 2σ] 涵蓋左半 68%/2 = 34% 與右半 95%/2 = 47.5%，合計 81.5%。',
              d: [
                { text: '95%', reason: '錯誤：誤以右側較寬界限 2σ 直接套用對稱區間 [μ - 2σ, μ + 2σ] 的 95%。' },
                { text: '68%', reason: '錯誤：誤以左側界限 1σ 直接套用對稱區間 [μ - σ, μ + σ] 的 68%。' },
                { text: '13.5%', reason: '錯誤：區間橫跨平均數兩側應將兩半機率相加（34% + 47.5%），誤相減得 13.5%。' }
              ],
              step2: '步驟 2：左段 [μ - σ, μ] 占 68%/2 = 34%，右段 [μ, μ + 2σ] 占 95%/2 = 47.5%。',
              step3: '步驟 3：兩側相加得 34% + 47.5% = 81.5%。'
            },
            {
              lo: 1, hi: 2, ans: '13.5%',
              cReason: '正確：[μ + σ, μ + 2σ] 為單側帶狀區間，面積為 (95% - 68%) / 2 = 13.5%。',
              d: [
                { text: '27%', reason: '錯誤：計算 95% - 68% = 27% 後忘記此區間僅在平均數右側單邊，漏除以 2。' },
                { text: '47.5%', reason: '錯誤：只算 [μ, μ + 2σ] 的 47.5%，忘記扣除 [μ, μ + σ] 的 34%。' },
                { text: '16%', reason: '錯誤：誤算成所有大於 μ + σ 的右尾總機率 (100% - 68%)/2 = 16%。' }
              ],
              step2: '步驟 2：[μ, μ + 2σ] 占 47.5%，[μ, μ + σ] 占 34%。',
              step3: '步驟 3：兩者相減得 47.5% - 34% = 13.5%。'
            },
            {
              lo: -2, hi: 3, ans: '97.35%',
              cReason: '正確：[μ - 2σ, μ + 3σ] 涵蓋左半 95%/2 = 47.5% 與右半 99.7%/2 = 49.85%，合計 97.35%。',
              d: [
                { text: '99.7%', reason: '錯誤：誤以右側 3σ 直接套用對稱區間 99.7%，忽略左側僅至 μ - 2σ。' },
                { text: '95%', reason: '錯誤：誤以左側 2σ 直接套用對稱區間 95%，忽略右側延伸至 μ + 3σ。' },
                { text: '2.35%', reason: '錯誤：跨平均數兩側應相加而非相減，49.85% - 47.5% = 2.35% 為單側 [μ + 2σ, μ + 3σ] 面積。' }
              ],
              step2: '步驟 2：左段 [μ - 2σ, μ] 占 95%/2 = 47.5%，右段 [μ, μ + 3σ] 占 99.7%/2 = 49.85%。',
              step3: '步驟 3：兩側相加得 47.5% + 49.85% = 97.35%。'
            },
            {
              lo: 1, hi: 3, ans: '15.85%',
              cReason: '正確：[μ + σ, μ + 3σ] 為單側區間，面積為 (99.7% - 68%) / 2 = 49.85% - 34% = 15.85%。',
              d: [
                { text: '31.7%', reason: '錯誤：計算 99.7% - 68% = 31.7% 後忘記單側須除以 2。' },
                { text: '16%', reason: '錯誤：誤將上界 μ + 3σ 當成 +∞，算成右尾總機率 (100% - 68%)/2 = 16%。' },
                { text: '13.5%', reason: '錯誤：誤將上界 3σ 當成 2σ，算成 (95% - 68%)/2 = 13.5%。' }
              ],
              step2: '步驟 2：[μ, μ + 3σ] 占 49.85%，[μ, μ + σ] 占 34%。',
              step3: '步驟 3：兩者相減得 49.85% - 34% = 15.85%。'
            }
          ];
          var nc = normCases[idx % 4];
          var loVal = mu + nc.lo * sd;
          var hiVal = mu + nc.hi * sd;
          var stem2 =
            '某測驗成績呈常態分布，平均數 μ = ' + mu + ' 分、標準差 σ = ' + sd +
            ' 分。依 68-95-99.7 經驗法則，成績落在 ' + loVal + ' 分至 ' + hiVal + ' 分之間的比例約為多少？';

          return packQ(
            makeId('m3-2-u1-gen3', v, s),
            'advanced',
            false,
            '參數演練',
            'm3-2-u1-gen3',
            stem2,
            nc.ans,
            nc.cReason,
            nc.d,
            [
              '步驟 1：將端點標準化：z₁ = (' + loVal + ' - ' + mu + ')/' + sd + ' = ' + nc.lo + '，z₂ = (' + hiVal + ' - ' + mu + ')/' + sd + ' = ' + nc.hi + '。',
              nc.step2,
              nc.step3
            ],
            '常態分布具對稱性，以 μ 為中心 ±1σ、±2σ、±3σ 內分別約占 68%、95%、99.7%。',
            v + s
          );
        } else {
          var mults = [1, 2, 4, 5];
          var mult = mults[s % 4] * Math.pow(2, Math.floor(s / 4));
          var ciCfg = [
            { p: 0.5, sqpq: 0.5, baseSqN: 10 },
            { p: 0.2, sqpq: 0.4, baseSqN: 10 },
            { p: 0.8, sqpq: 0.4, baseSqN: 20 },
            { p: 0.1, sqpq: 0.3, baseSqN: 10 }
          ][idx % 4];
          var sqN = ciCfg.baseSqN * mult;
          var nSample = sqN * sqN;
          var se = ciCfg.sqpq / sqN;
          var margin = 2 * se;
          var width = 4 * se;
          var noSqrt = 4 * se * se;
          var stem3 =
            '某民調隨機抽樣 n = ' + nSample + ' 人，測得某候選人支持率樣本比例 p̂ = ' + ciCfg.p +
            '。若以 2 倍標準誤作為 95% 信賴水準的抽樣誤差，求此 95% 信賴區間的總寬度（上界減下界）。';

          var ans3 = fmtDec(width);
          var d1c = fmtDec(margin);
          var d2c = fmtDec(se);
          var d3c = fmtDec(noSqrt);

          return packQ(
            makeId('m3-2-u1-gen3', v, s),
            'advanced',
            false,
            '參數演練',
            'm3-2-u1-gen3',
            stem3,
            ans3,
            '正確：標準誤 SE = √(' + ciCfg.p + '×' + fmtDec(1 - ciCfg.p) + '/' + nSample + ') = ' + d2c + '，95% 信賴區間總寬度 = 4 × SE = ' + ans3 + '。',
            [
              {
                text: d1c,
                reason: '錯誤：只求出單側「抽樣誤差（半寬）」2 × SE = ' + d1c + '，忘記區間總寬度須再乘以 2。'
              },
              {
                text: d2c,
                reason: '錯誤：僅求出標準誤 SE = ' + d2c + '，忘記乘以 95% 信賴區間總寬度係數 4。'
              },
              {
                text: d3c,
                reason: '錯誤：計算標準誤公式時忘記開根號，直接以 4p̂(1 - p̂)/n 算得 ' + d3c + '。'
              }
            ],
            [
              '步驟 1：計算樣本比例標準誤 SE = √[p̂(1 - p̂) / n] = ' + ciCfg.sqpq + ' / ' + sqN + ' = ' + d2c + '。',
              '步驟 2：95% 信賴區間為 [p̂ - 2SE, p̂ + 2SE]，抽樣誤差（半寬）為 2SE = ' + d1c + '。',
              '步驟 3：信賴區間總寬度 = (p̂ + 2SE) - (p̂ - 2SE) = 4SE = ' + ans3 + '。'
            ],
            '母體比例 95% 信賴區間為 p̂ ± 2√[p̂(1 - p̂)/n]，其總寬度為 4√[p̂(1 - p̂)/n]。',
            v + s
          );
        }
      }
    },

    /* ========================================================================
       Unit 5: m3-2-u2（複數平面與方程式）
       ======================================================================== */
    {
      templateId: 'm3-2-u2-gen1',
      unitId: 'm3-2-u2',
      difficulty: 'basic',
      isExtended: false,
      title: '複數模長、主幅角與四則運算',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          if (idx < 3) {
            var k = 1 + s;
            var pairs = [
              { a1: 3 * k, b1: 4 * k, r1: 5 * k, a2: 5, b2: -12, r2: 13 },
              { a1: 5 * k, b1: -12 * k, r1: 13 * k, a2: 8, b2: 15, r2: 17 },
              { a1: 8 * k, b1: 15 * k, r1: 17 * k, a2: 3, b2: -4, r2: 5 }
            ][idx];
            var z1Str = fmtComplex(pairs.a1, pairs.b1);
            var z2Str = fmtComplex(pairs.a2, pairs.b2);
            var stem = '已知複數 z₁ = ' + z1Str + '，z₂ = ' + z2Str + '，求乘積複數的模長 |z₁ · z₂|。';

            var ansVal = pairs.r1 * pairs.r2;
            var d1Val = pairs.r1 + pairs.r2;
            var d2Val = Math.abs(pairs.r1 - pairs.r2);
            var d3Val = (Math.abs(pairs.a1) + Math.abs(pairs.b1)) * (Math.abs(pairs.a2) + Math.abs(pairs.b2));

            return packQ(
              makeId('m3-2-u2-gen1', v, s),
              'basic',
              false,
              '參數演練',
              'm3-2-u2-gen1',
              stem,
              String(ansVal),
              '正確：|z₁| = ' + pairs.r1 + '，|z₂| = ' + pairs.r2 + '，由模長乘法性質得 |z₁ · z₂| = |z₁|·|z₂| = ' + ansVal + '。',
              [
                {
                  text: String(d1Val),
                  reason: '錯誤：誤以為複數相乘的模長等於兩模長相加，算得 ' + pairs.r1 + ' + ' + pairs.r2 + ' = ' + d1Val + '。'
                },
                {
                  text: String(d2Val),
                  reason: '錯誤：誤將兩複數的模長相減，得出 |' + pairs.r1 + ' - ' + pairs.r2 + '| = ' + d2Val + '。'
                },
                {
                  text: String(d3Val),
                  reason: '錯誤：求模長時忘記平方開根號，誤將 |a| + |b| 當成複數長度相乘得 ' + d3Val + '。'
                }
              ],
              [
                '步驟 1：分別計算兩複數的模長：|z₁| = √(' + pairs.a1 + '² + (' + pairs.b1 + ')²) = ' + pairs.r1 + '，|z₂| = ' + pairs.r2 + '。',
                '步驟 2：利用性質 |z₁ · z₂| = |z₁| · |z₂|，不必直接展開乘積。',
                '步驟 3：故 |z₁ · z₂| = ' + pairs.r1 + ' × ' + pairs.r2 + ' = ' + ansVal + '。'
              ],
              '複數模長滿足乘法性質 |z₁ · z₂| = |z₁| · |z₂|，先各自求模長再相乘可大幅簡化計算。',
              v + s
            );
          } else {
            var k2 = 2 + s;
            var argCases = [
              {
                zStr: '-' + k2 + ' + ' + k2 + '√3i',
                ans: '120°',
                qName: '第二象限',
                cReason: '正確：實部負、虛部正位於第二象限，參考角為 60°，故主幅角為 180° - 60° = 120°。',
                d: [
                  { text: '60°', reason: '錯誤：僅求出銳角參考角 60°，未依第二象限調整為 180° - 60°。' },
                  { text: '150°', reason: '錯誤：將實部與虛部比例看反，誤把 tan θ = -√3 當成 -1/√3 而得 150°。' },
                  { text: '300°', reason: '錯誤：象限判斷錯誤，300° 位於第四象限（實部正、虛部負）。' }
                ]
              },
              {
                zStr: '-' + k2 + '√3 - ' + k2 + 'i',
                ans: '210°',
                qName: '第三象限',
                cReason: '正確：實部負、虛部負位於第三象限，參考角為 30°，故主幅角為 180° + 30° = 210°。',
                d: [
                  { text: '30°', reason: '錯誤：僅求出第一象限參考角 30°，忽略該複數位於第三象限。' },
                  { text: '240°', reason: '錯誤：實部與虛部比例寫反，誤以參考角 60° 算成 180° + 60° = 240°。' },
                  { text: '150°', reason: '錯誤：象限判斷錯誤，150° 位於第二象限（實部負、虛部正）。' }
                ]
              },
              {
                zStr: k2 + ' - ' + k2 + 'i',
                ans: '315°',
                qName: '第四象限',
                cReason: '正確：實部正、虛部負位於第四象限，參考角為 45°，故主幅角為 360° - 45° = 315°。',
                d: [
                  { text: '45°', reason: '錯誤：僅取參考角 45°，忽略虛部為負位於第四象限。' },
                  { text: '135°', reason: '錯誤：象限判斷錯誤，135° 對應實部負、虛部正的第二象限。' },
                  { text: '225°', reason: '錯誤：象限判斷錯誤，225° 對應實部與虛部皆負的第三象限。' }
                ]
              }
            ][((idx - 3) % 3 + 3) % 3];
            var stem2 = '求複數 z = ' + argCases.zStr + ' 在 [0°, 360°) 範圍內的主幅角 Arg(z)。';

            return packQ(
              makeId('m3-2-u2-gen1', v, s),
              'basic',
              false,
              '參數演練',
              'm3-2-u2-gen1',
              stem2,
              argCases.ans,
              argCases.cReason,
              argCases.d,
              [
                '步驟 1：由實部與虛部正負號判斷複數 z 落在複數平面的' + argCases.qName + '。',
                '步驟 2：提出模長 r = |z| 化為極式 r(cos θ + i sin θ)。',
                '步驟 3：對應 [0°, 360°) 範圍求得主幅角 Arg(z) = ' + argCases.ans + '。'
              ],
              '求複數主幅角必須先確認點 (a, b) 所在象限，再由 cos θ = a/r 與 sin θ = b/r 唯一決定角度。',
              v + s
            );
          }
        } else {
          var idx2 = (v - 1) / 2;
          var u = 2 + idx2 + s;
          var vIm = 1 + (idx2 % 3) + (s % 2);
          var c = 1 + (idx2 % 2);
          var d = 2 + (idx2 % 3);
          var pRe = u * c - vIm * d;
          var qIm = u * d + vIm * c;
          var norm = c * c + d * d;
          var stem3 = '將複數除法 (' + fmtComplex(pRe, qIm) + ') / (' + fmtComplex(c, d) + ') 化簡為標準式 a + bi。';

          var ans3 = fmtComplex(u, vIm);
          var d1c = fmtComplex(u, -vIm);
          var d2c = fmtComplex(u * norm, vIm * norm);
          var d3c = fmtComplex(vIm, u);

          return packQ(
            makeId('m3-2-u2-gen1', v, s),
            'basic',
            false,
            '參數演練',
            'm3-2-u2-gen1',
            stem3,
            ans3,
            '正確：分子分母同乘分母共軛複數 ' + fmtComplex(c, -d) + '，除以分母模長平方 ' + norm + ' 得 ' + ans3 + '。',
            [
              {
                text: d1c,
                reason: '錯誤：分母實數化時共軛複數符號搞反，導致商的虛部變號得 ' + d1c + '。'
              },
              {
                text: d2c,
                reason: '錯誤：分子乘上共軛複數後，忘記除以分母 |' + fmtComplex(c, d) + '|² = ' + norm + '。'
              },
              {
                text: d3c,
                reason: '錯誤：整理商的標準式時將實部 ' + u + ' 與虛部 ' + vIm + ' 寫反。'
              }
            ],
            [
              '步驟 1：分子分母同乘分母的共軛複數 ' + fmtComplex(c, -d) + '。',
              '步驟 2：分母成為 ' + c + '² + ' + d + '² = ' + norm + '；分子展開得 ' + fmtComplex(u * norm, vIm * norm) + '。',
              '步驟 3：分子各項除以 ' + norm + '，得標準式 ' + ans3 + '。'
            ],
            '複數除法須將分子分母同乘分母的共軛複數以進行分母實數化，其中 (c + di)(c - di) = c² + d²。',
            v + s
          );
        }
      }
    },

    {
      templateId: 'm3-2-u2-gen2',
      unitId: 'm3-2-u2',
      difficulty: 'standard',
      isExtended: false,
      title: '棣美弗定理求 zⁿ 實部與虛部',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var specs = [
          { th: 30, n: 4, part: 'Re', num: -1, den: 2 },
          { th: 30, n: 5, part: 'Im', num: 1, den: 2 },
          { th: 30, n: 6, part: 'Re', num: -1, den: 1 },
          { th: 45, n: 4, part: 'Re', num: -1, den: 1 },
          { th: 45, n: 6, part: 'Im', num: -1, den: 1 },
          { th: 60, n: 3, part: 'Re', num: -1, den: 1 },
          { th: 60, n: 4, part: 'Re', num: -1, den: 2 },
          { th: 60, n: 5, part: 'Re', num: 1, den: 2 },
          { th: 15, n: 6, part: 'Im', num: 1, den: 1 },
          { th: 20, n: 6, part: 'Re', num: -1, den: 2 },
          { th: 50, n: 3, part: 'Im', num: 1, den: 2 },
          { th: 75, n: 4, part: 'Re', num: 1, den: 2 }
        ];
        var sp = specs[v % 12];
        var r = 2 + s;
        var rn = Math.pow(r, sp.n);
        var ang = sp.n * sp.th;
        var partLabel = sp.part === 'Re' ? '實部' : '虛部';
        var fnName = sp.part === 'Re' ? 'cos' : 'sin';
        var stem =
          '已知複數極式 z = ' + r + '(cos ' + sp.th + '° + i sin ' + sp.th + '°)，利用棣美弗定理求 z^' +
          sp.n + ' 的' + partLabel + '。';

        var ans = fmtFrac(sp.num * rn, sp.den);
        var d1 = fmtFrac(-sp.num * rn, sp.den);
        var d2, d2Reason, d3, d3Reason;
        if (sp.den === 1) {
          d2 = String(sp.num * sp.n * r);
          d2Reason = '錯誤：誤將模長也乘以 ' + sp.n + ' 而非取 ' + sp.n + ' 次方，錯算成 ' + sp.n + 'r · ' + fnName + ' ' + ang + '° = ' + d2 + '。';
          d3 = '0';
          d3Reason = '錯誤：混淆實部（cos）與虛部（sin），' + ang + '° 的另一三角分量才為 0。';
        } else {
          d2 = String(sp.num * rn);
          d2Reason = '錯誤：忘記乘上 ' + fnName + ' ' + ang + '° 的數值 ' + fmtFrac(sp.num, 2) + '，直接誤答成模長量級 ' + d2 + '。';
          d3 = fmtFrac(sp.num * sp.n * r, 2);
          d3Reason = '錯誤：模長誤算成 nr = ' + (sp.n * r) + ' 而非 rⁿ = ' + rn + '，錯得 ' + d3 + '。';
        }

        return packQ(
          makeId('m3-2-u2-gen2', v, s),
          'standard',
          false,
          '參數演練',
          'm3-2-u2-gen2',
          stem,
          ans,
          '正確：由棣美弗定理 z^' + sp.n + ' = ' + rn + '(cos ' + ang + '° + i sin ' + ang + '°)，故' + partLabel + '為 ' + rn + ' × (' + fmtFrac(sp.num, sp.den) + ') = ' + ans + '。',
          [
            {
              text: d1,
              reason: '錯誤：計算 ' + fnName + ' ' + ang + '° 時象限正負號判斷相反，誤得 ' + d1 + '。'
            },
            { text: d2, reason: d2Reason },
            { text: d3, reason: d3Reason }
          ],
          [
            '步驟 1：套用棣美弗定理 z^' + sp.n + ' = ' + r + '^' + sp.n + '(cos ' + ang + '° + i sin ' + ang + '°)。',
            '步驟 2：計算模長 ' + r + '^' + sp.n + ' = ' + rn + ' 與 ' + fnName + ' ' + ang + '° = ' + fmtFrac(sp.num, sp.den) + '。',
            '步驟 3：相乘得' + partLabel + ' = ' + rn + ' × (' + fmtFrac(sp.num, sp.den) + ') = ' + ans + '。'
          ],
          '棣美弗定理：[r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)，模長取 n 次方、幅角乘以 n 倍。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-2-u2-gen3',
      unitId: 'm3-2-u2',
      difficulty: 'advanced',
      isExtended: true,
      title: '複數 n 次方根正多邊形面積與實係數虛根反推',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          if (idx < 2) {
            var r4 = 3 + idx + s;
            var rhs4 = idx === 0 ? r4 + '⁴' : '-' + r4 + '⁴';
            var stem = '方程式 z⁴ = ' + rhs4 + ' 的 4 個複數根在複數平面上連成一個正方形，求此正方形的面積。';

            var ans4 = 2 * r4 * r4;
            var d1 = r4 * r4;
            var d2 = 4 * r4 * r4;
            var d3 = 2 * r4;

            return packQ(
              makeId('m3-2-u2-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-2-u2-gen3',
              stem,
              String(ans4),
              '正確：4 個根均分半徑 r = ' + r4 + ' 的圓，正方形面積 = (4/2)r² sin 90° = 2r² = ' + ans4 + '。',
              [
                {
                  text: String(d1),
                  reason: '錯誤：誤將半徑 r = ' + r4 + ' 直接當作正方形邊長，算成 r² = ' + d1 + '。'
                },
                {
                  text: String(d2),
                  reason: '錯誤：誤將半徑 r 當作外切正方形的邊長之半，算成 (2r)² = ' + d2 + '。'
                },
                {
                  text: String(d3),
                  reason: '錯誤：套用面積公式 2r² 時忘記將半徑平方，誤算成對角線長 2r = ' + d3 + '。'
                }
              ],
              [
                '步驟 1：所有 4 次方根的模長均為 r = ' + r4 + '，均勻分布於半徑 ' + r4 + ' 的圓周上。',
                '步驟 2：相鄰兩根夾角為 360°/4 = 90°，形成圓內接正方形（對角線長 2r）。',
                '步驟 3：面積 = 4 × (1/2)r² sin 90° = 2 × ' + (r4 * r4) + ' = ' + ans4 + '。'
              ],
              'zⁿ = w（|w| = rⁿ）的 n 個複數根在複數平面上構成半徑為 r 的圓內接正 n 邊形，面積為 (n/2)r² sin(360°/n)。',
              v + s
            );
          } else if (idx < 4) {
            var r12 = 2 + (idx - 2) + s;
            var rhs12 = idx === 2 ? r12 + '¹²' : '-' + r12 + '¹²';
            var stem2 = '方程式 z¹² = ' + rhs12 + ' 的 12 個複數根在複數平面上圍成一個正十二邊形，求此正十二邊形的面積。';

            var ans12 = 3 * r12 * r12;
            var d1b = 6 * r12 * r12;
            var d2b = r12 * r12;
            var d3b = 12 * r12 * r12;

            return packQ(
              makeId('m3-2-u2-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-2-u2-gen3',
              stem2,
              String(ans12),
              '正確：12 個根位於半徑 r = ' + r12 + ' 的圓周上，面積 = 12 × (1/2)r² sin 30° = 3r² = ' + ans12 + '。',
              [
                {
                  text: String(d1b),
                  reason: '錯誤：套用三角形面積公式 (1/2)r² sin 30° 時忘記乘以 1/2，誤算成 6r² = ' + d1b + '。'
                },
                {
                  text: String(d2b),
                  reason: '錯誤：將係數 12 × (1/2) × (1/2) = 3 誤化簡為 1，錯得 r² = ' + d2b + '。'
                },
                {
                  text: String(d3b),
                  reason: '錯誤：遺漏 (1/2) sin 30° = 1/4，誤直接算成 12r² = ' + d3b + '。'
                }
              ],
              [
                '步驟 1：12 個複數根均位於半徑 r = ' + r12 + ' 的圓上，圓心角皆為 360°/12 = 30°。',
                '步驟 2：每個小等腰三角形面積 = (1/2)r² sin 30° = r²/4。',
                '步驟 3：正十二邊形面積 = 12 × (r²/4) = 3r² = 3 × ' + (r12 * r12) + ' = ' + ans12 + '。'
              ],
              '半徑為 r 的圓內接正十二邊形面積恆為 12 × (1/2)r² sin 30° = 3r²。',
              v + s
            );
          } else {
            var r6 = 2 * (1 + (idx - 4) + s);
            var rhs6 = idx === 4 ? r6 + '⁶' : '-' + r6 + '⁶';
            var stem3 = '方程式 z⁶ = ' + rhs6 + ' 的 6 個複數根在複數平面上圍成一個正六邊形，求此正六邊形的面積。';

            var c6 = (3 * r6 * r6) / 2;
            var unitTri = (r6 * r6) / 4;
            var ans6 = c6 + '√3';
            var d1c = 2 * c6 + '√3';
            var d2c = (unitTri === 1 ? '' : String(unitTri)) + '√3';
            var d3c = String(3 * r6 * r6);

            return packQ(
              makeId('m3-2-u2-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-2-u2-gen3',
              stem3,
              ans6,
              '正確：6 個根構成邊長為 r = ' + r6 + ' 的圓內接正六邊形，面積 = 6 × (√3/4)r² = ' + ans6 + '。',
              [
                {
                  text: d1c,
                  reason: '錯誤：計算每個小正三角形面積時漏掉 1/2，誤算成 6r² sin 60° = ' + d1c + '。'
                },
                {
                  text: d2c,
                  reason: '錯誤：只求出單一等分正三角形面積 (√3/4)r² = ' + d2c + '，忘記乘以 6。'
                },
                {
                  text: d3c,
                  reason: '錯誤：誤將 sin 60° = √3/2 當成 1，漏掉根號 √3 而得整數 ' + d3c + '。'
                }
              ],
              [
                '步驟 1：6 個複數根均分半徑 r = ' + r6 + ' 的圓周，相鄰夾角 60°。',
                '步驟 2：正六邊形由 6 個邊長為 ' + r6 + ' 的正三角形組成。',
                '步驟 3：面積 = 6 × (√3/4) × ' + r6 + '² = ' + ans6 + '。'
              ],
              '圓內接正六邊形邊長等於外接圓半徑 r，總面積為 (3√3 / 2)r²。',
              v + s
            );
          }
        } else {
          var idx2 = (v - 1) / 2;
          var a = 1 + (idx2 % 3) + (s % 2);
          var b = 2 + (idx2 % 2) + s;
          var c = 1 + (idx2 % 3);
          var stem4 =
            '已知實係數三次方程式 x³ + px² + qx + r = 0 有一複數根 ' + a + ' + ' + b +
            'i 與一實根 ' + c + '，求一次項係數 q 的值。';

          var prodC = a * a + b * b;
          var ansVal = prodC + 2 * a * c;
          var d1Val = prodC;
          var d2Val = prodC + a * c;
          var d3Val = (a + b) * (a + b) + 2 * a * c;

          return packQ(
            makeId('m3-2-u2-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-2-u2-gen3',
            stem4,
            String(ansVal),
            '正確：由虛根成對定理另一根為 ' + a + ' - ' + b + 'i，三根兩兩乘積和 q = (' + a + '² + ' + b + '²) + 2(' + a + ')(' + c + ') = ' + ansVal + '。',
            [
              {
                text: String(d1Val),
                reason: '錯誤：只計算兩共軛虛根乘積 ' + a + '² + ' + b + '² = ' + prodC + '，遺漏實根 ' + c + ' 與兩虛根的交叉乘積項 2ac。'
              },
              {
                text: String(d2Val),
                reason: '錯誤：與實根 ' + c + ' 相乘時只計入一個虛根的實部 ac，忘記共軛對有兩個根須加 2ac。'
              },
              {
                text: String(d3Val),
                reason: '錯誤：展開 (' + a + ' + ' + b + 'i)(' + a + ' - ' + b + 'i) 時誤套完全平方公式多出 2ab，算成 ' + d3Val + '。'
              }
            ],
            [
              '步驟 1：方程式為實係數，由虛根成對定理知另一複數根為共軛複數 ' + a + ' - ' + b + 'i。',
              '步驟 2：兩共軛虛根之和為 2a = ' + (2 * a) + '，乘積為 a² + b² = ' + prodC + '。',
              '步驟 3：由根與係數關係（韋達定理），一次項係數 q = (a² + b²) + c(2a) = ' + prodC + ' + ' + (2 * a * c) + ' = ' + ansVal + '。'
            ],
            '實係數多項式方程式的虛根必共軛成對；三次方程式 x³ + px² + qx + r = 0 之一次項係數 q 等於三根兩兩乘積之和。',
            v + s
          );
        }
      }
    },

    /* ========================================================================
       Unit 6: m3-2-u3（二次曲線）
       ======================================================================== */
    {
      templateId: 'm3-2-u3-gen1',
      unitId: 'm3-2-u3',
      difficulty: 'basic',
      isExtended: false,
      title: '拋物線焦點、準線與正焦弦長',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var sgn = idx % 2 === 0 ? 1 : -1;
          var absC = 2 + (idx % 3) + s;
          var c = sgn * absC;
          var h = 1 + idx + (s % 2);
          var k = 2 + (idx % 4);
          var eq = fmtShift('y', k) + '² = ' + (4 * c) + fmtShift('x', h);
          var stem = '已知拋物線標準式為 ' + eq + '，求其焦點座標與正焦弦長。';

          var ans = '焦點 (' + (h + c) + ', ' + k + ')，正焦弦長 ' + (4 * absC);
          var d1 = '焦點 (' + (h - c) + ', ' + k + ')，正焦弦長 ' + (4 * absC);
          var d2 = '焦點 (' + (h + c) + ', ' + k + ')，正焦弦長 ' + (2 * absC);
          var d3 = '焦點 (' + (h + 4 * c) + ', ' + k + ')，正焦弦長 ' + (4 * absC);

          return packQ(
            makeId('m3-2-u3-gen1', v, s),
            'basic',
            false,
            '參數演練',
            'm3-2-u3-gen1',
            stem,
            ans,
            '正確：頂點 (' + h + ', ' + k + ')，4c = ' + (4 * c) + ' 得 c = ' + c + '，故焦點為 (' + (h + c) + ', ' + k + ')，正焦弦長 |4c| = ' + (4 * absC) + '。',
            [
              {
                text: d1,
                reason: '錯誤：將焦點與準線方向搞反，誤用 (h - c, k) = (' + (h - c) + ', ' + k + ')。'
              },
              {
                text: d2,
                reason: '錯誤：正焦弦長應為 |4c| = ' + (4 * absC) + '，誤記成 |2c| = ' + (2 * absC) + '。'
              },
              {
                text: d3,
                reason: '錯誤：忘記將係數 ' + (4 * c) + ' 除以 4 求焦距 c，誤直接將 4c 加到頂點橫坐標。'
              }
            ],
            [
              '步驟 1：對照標準式 (y - k)² = 4c(x - h)，讀出頂點 (' + h + ', ' + k + ') 與 4c = ' + (4 * c) + '。',
              '步驟 2：求焦距參數 c = ' + c + '，因對稱軸平行 x 軸，焦點為 (h + c, k) = (' + (h + c) + ', ' + k + ')。',
              '步驟 3：正焦弦長恆等於 |4c| = ' + (4 * absC) + '。'
            ],
            '左右開口拋物線 (y - k)² = 4c(x - h) 之頂點為 (h, k)、焦點為 (h + c, k)、準線為 x = h - c、正焦弦長為 |4c|。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var sgn2 = idx2 % 2 === 0 ? 1 : -1;
          var absC2 = 2 + (idx2 % 3) + s;
          var c2 = sgn2 * absC2;
          var h2 = 2 + (idx2 % 3);
          var k2 = 1 + idx2 + (s % 2);
          var eq2 = fmtShift('x', h2) + '² = ' + (4 * c2) + fmtShift('y', k2);
          var stem2 = '已知拋物線標準式為 ' + eq2 + '，求其準線方程式與正焦弦長。';

          var ans2 = '準線 y = ' + (k2 - c2) + '，正焦弦長 ' + (4 * absC2);
          var d1b = '準線 y = ' + (k2 + c2) + '，正焦弦長 ' + (4 * absC2);
          var d2b = '準線 y = ' + (k2 - c2) + '，正焦弦長 ' + absC2;
          var d3b = '準線 x = ' + (h2 - c2) + '，正焦弦長 ' + (4 * absC2);

          return packQ(
            makeId('m3-2-u3-gen1', v, s),
            'basic',
            false,
            '參數演練',
            'm3-2-u3-gen1',
            stem2,
            ans2,
            '正確：頂點 (' + h2 + ', ' + k2 + ')，c = ' + c2 + '，上下開口準線為水平線 y = k - c = ' + (k2 - c2) + '，正焦弦長 |4c| = ' + (4 * absC2) + '。',
            [
              {
                text: d1b,
                reason: '錯誤：將準線與焦點方向寫反，y = ' + (k2 + c2) + ' 為過焦點的水平線而非準線。'
              },
              {
                text: d2b,
                reason: '錯誤：誤將正焦弦長 |4c| 當成焦距 |c| = ' + absC2 + '。'
              },
              {
                text: d3b,
                reason: '錯誤：混淆上下開口與左右開口，(x - h)² = 4c(y - k) 的準線應為水平線 y = k - c 而非鉛直線 x = h - c。'
              }
            ],
            [
              '步驟 1：對照標準式 (x - h)² = 4c(y - k)，得頂點 (' + h2 + ', ' + k2 + ') 與 4c = ' + (4 * c2) + '，故 c = ' + c2 + '。',
              '步驟 2：此拋物線為上下開口，準線為水平線 y = k - c = ' + k2 + ' - (' + c2 + ') = ' + (k2 - c2) + '。',
              '步驟 3：正焦弦長為 |4c| = ' + (4 * absC2) + '。'
            ],
            '上下開口拋物線 (x - h)² = 4c(y - k) 之焦點為 (h, k + c)、準線為 y = k - c、正焦弦長為 |4c|。',
            v + s
          );
        }
      }
    },

    {
      templateId: 'm3-2-u3-gen2',
      unitId: 'm3-2-u3',
      difficulty: 'standard',
      isExtended: false,
      title: '橢圓長短軸、焦距與離心率',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        var specs = [
          [3, 4, 5, 0],
          [4, 3, 5, 1],
          [5, 12, 13, 0],
          [12, 5, 13, 1],
          [8, 15, 17, 0],
          [15, 8, 17, 1],
          [7, 24, 25, 0],
          [24, 7, 25, 1],
          [3, 4, 5, 1],
          [4, 3, 5, 0],
          [5, 12, 13, 1],
          [12, 5, 13, 0]
        ];
        var sp = specs[v % 12];
        var scale = 1 + s;
        var B = sp[0] * scale;
        var C = sp[1] * scale;
        var A = sp[2] * scale;
        var isVert = sp[3] === 1;
        var h = 1 + (v % 4);
        var k = 2 + (v % 3);
        var xDen = isVert ? B * B : A * A;
        var yDen = isVert ? A * A : B * B;
        var eq = fmtShift('x', h) + '²/' + xDen + ' + ' + fmtShift('y', k) + '²/' + yDen + ' = 1';
        var stem = '已知橢圓方程式為 ' + eq + '，求此橢圓兩焦點間的距離（2c）與離心率 e。';

        var eStr = fmtFrac(C, A);
        var bOverA = fmtFrac(B, A);
        var aOverC = fmtFrac(A, C);
        var ans = '焦距 ' + (2 * C) + '，離心率 ' + eStr;
        var d1 = '焦距 ' + C + '，離心率 ' + eStr;
        var d2 = '焦距 ' + (2 * C) + '，離心率 ' + bOverA;
        var d3 = '焦距 ' + (2 * C) + '，離心率 ' + aOverC;

        return packQ(
          makeId('m3-2-u3-gen2', v, s),
          'standard',
          false,
          '參數演練',
          'm3-2-u3-gen2',
          stem,
          ans,
          '正確：長半軸 a = ' + A + '、短半軸 b = ' + B + '，c = √(a² - b²) = ' + C + '，故兩焦點距離 2c = ' + (2 * C) + '，離心率 e = c/a = ' + eStr + '。',
          [
            {
              text: d1,
              reason: '錯誤：c = ' + C + ' 僅為中心到單一焦點的距離，兩焦點間的距離應為 2c = ' + (2 * C) + '。'
            },
            {
              text: d2,
              reason: '錯誤：離心率定義為 e = c/a，誤以短半軸與長半軸之比 b/a = ' + bOverA + ' 代替。'
            },
            {
              text: d3,
              reason: '錯誤：將離心率公式分子分母顛倒為 a/c = ' + aOverC + ' > 1（橢圓離心率恆滿足 0 < e < 1）。'
            }
          ],
          [
            '步驟 1：分母較大者為 a² = ' + (A * A) + '，較小者為 b² = ' + (B * B) + '，得長半軸 a = ' + A + '、短半軸 b = ' + B + '。',
            '步驟 2：由橢圓基本關係 c = √(a² - b²) = √(' + (A * A - B * B) + ') = ' + C + '，兩焦點間距離 2c = ' + (2 * C) + '。',
            '步驟 3：離心率 e = c / a = ' + C + '/' + A + ' = ' + eStr + '。'
          ],
          '橢圓滿足 a² = b² + c²（a > b > 0），兩焦點距離為 2c，離心率 e = c/a ∈ (0, 1)。',
          v + s
        );
      }
    },

    {
      templateId: 'm3-2-u3-gen3',
      unitId: 'm3-2-u3',
      difficulty: 'advanced',
      isExtended: true,
      title: '雙曲線漸近線斜率、共軛軸與焦點三角形',
      defaultCount: 12,
      build: function (v, s) {
        s = Math.max(0, Math.floor(Number(s) || 0));
        if (v % 2 === 0) {
          var idx = v / 2;
          var a = 3 + idx + s;
          var b = 2 + (idx % 3) + (s % 2);
          var isVert = idx % 2 === 1;
          var eq = isVert
            ? 'y²/' + (a * a) + ' - x²/' + (b * b) + ' = 1'
            : 'x²/' + (a * a) + ' - y²/' + (b * b) + ' = 1';
          var stem = '已知雙曲線方程式為 ' + eq + '，求其兩條漸近線的斜率與共軛軸長。';

          var rightSlope = isVert ? fmtFrac(a, b) : fmtFrac(b, a);
          var wrongSlope = isVert ? fmtFrac(b, a) : fmtFrac(a, b);
          var ans = '漸近線斜率 ±' + rightSlope + '，共軛軸長 ' + (2 * b);
          var d1 = '漸近線斜率 ±' + wrongSlope + '，共軛軸長 ' + (2 * b);
          var d2 = '漸近線斜率 ±' + rightSlope + '，共軛軸長 ' + (2 * a);
          var d3 = '漸近線斜率 ±' + rightSlope + '，共軛軸長 ' + b;

          var axisNote = isVert
            ? '本題 y² 項係數為正（貫軸在 y 軸），令右式為 0 得 y = ±(a/b)x，斜率為 ±' + rightSlope + '，共軛軸長 2b = ' + (2 * b) + '。'
            : '本題 x² 項係數為正（貫軸在 x 軸），令右式為 0 得 y = ±(b/a)x，斜率為 ±' + rightSlope + '，共軛軸長 2b = ' + (2 * b) + '。';

          return packQ(
            makeId('m3-2-u3-gen3', v, s),
            'advanced',
            true,
            '[超綱延伸] 參數演練',
            'm3-2-u3-gen3',
            stem,
            ans,
            '正確：' + axisNote,
            [
              {
                text: d1,
                reason: '錯誤：漸近線斜率分子分母寫反，誤得 ±' + wrongSlope + '（應直接令標準式常數項為 0 解出 y/x）。'
              },
              {
                text: d2,
                reason: '錯誤：混淆貫軸長 2a = ' + (2 * a) + ' 與共軛軸長 2b = ' + (2 * b) + '。'
              },
              {
                text: d3,
                reason: '錯誤：b = ' + b + ' 僅為半共軛軸長，完整共軛軸長須乘以 2 得 ' + (2 * b) + '。'
              }
            ],
            [
              '步驟 1：辨識正項對應半貫軸 a = ' + a + '，負項對應半共軛軸 b = ' + b + '，故共軛軸長 2b = ' + (2 * b) + '。',
              '步驟 2：將標準式等號右邊的 1 改為 0 得漸近線方程式：' + (isVert ? 'y²/' + (a * a) + ' = x²/' + (b * b) : 'x²/' + (a * a) + ' = y²/' + (b * b)) + '。',
              '步驟 3：解出 y = ±(' + rightSlope + ')x，故漸近線斜率為 ±' + rightSlope + '。'
            ],
            '雙曲線漸近線可直接令標準式右邊的 1 為 0 求得；負項分母開根號為半共軛軸 b，共軛軸長為 2b。',
            v + s
          );
        } else {
          var idx2 = (v - 1) / 2;
          var triples = [
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [4, 3, 5],
            [12, 5, 13],
            [15, 8, 17]
          ];
          var tr = triples[idx2 % triples.length];
          var k = 1 + s;
          var a2 = tr[0] * k;
          var b2 = tr[1] * k;
          var c2 = tr[2] * k;
          var is90 = idx2 < 3;
          var angDeg = is90 ? 90 : 60;
          var stem2 =
            '已知雙曲線 x²/' + (a2 * a2) + ' - y²/' + (b2 * b2) +
            ' = 1 的兩焦點為 F₁、F₂，點 P 為雙曲線上任一點且滿足 ∠F₁PF₂ = ' + angDeg +
            '°，求焦點三角形 △F₁PF₂ 的面積。';

          if (is90) {
            var ans90 = String(b2 * b2);
            var d1b = String(2 * b2 * b2);
            var d2b = String(a2 * a2);
            var d3b = String(c2 * c2);

            return packQ(
              makeId('m3-2-u3-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-2-u3-gen3',
              stem2,
              ans90,
              '正確：由雙曲線焦點三角形面積公式 S = b² cot(θ/2)，當 θ = 90° 時 S = b² = ' + b2 + '² = ' + ans90 + '。',
              [
                {
                  text: d1b,
                  reason: '錯誤：由畢氏定理求得 PF₁·PF₂ = 2b² = ' + d1b + ' 後，忘記乘以三角形面積係數 1/2。'
                },
                {
                  text: d2b,
                  reason: '錯誤：誤將公式記成貫半軸平方 a² = ' + d2b + '，應為共軛半軸平方 b² = ' + ans90 + '。'
                },
                {
                  text: d3b,
                  reason: '錯誤：展開 (PF₁ - PF₂)² = 4a² 與 PF₁² + PF₂² = 4c² 相減時漏減 4a²，誤得 c² = ' + d3b + '。'
                }
              ],
              [
                '步驟 1：由雙曲線定義 |PF₁ - PF₂| = 2a，平方得 PF₁² + PF₂² - 2PF₁·PF₂ = 4a²。',
                '步驟 2：因 ∠F₁PF₂ = 90°，由畢氏定理得 PF₁² + PF₂² = (2c)² = 4c²。',
                '步驟 3：兩式相減得 2PF₁·PF₂ = 4(c² - a²) = 4b²，故面積 S = (1/2)PF₁·PF₂ = b² = ' + ans90 + '。'
              ],
              '雙曲線焦點三角形面積公式：若 ∠F₁PF₂ = θ，則 △F₁PF₂ 面積為 b² cot(θ / 2)。',
              v + s
            );
          } else {
            var ans60 = b2 * b2 + '√3';
            var d1c = 2 * b2 * b2 + '√3';
            var d2c = a2 * a2 + '√3';
            var d3c = String(b2 * b2);

            return packQ(
              makeId('m3-2-u3-gen3', v, s),
              'advanced',
              true,
              '[超綱延伸] 參數演練',
              'm3-2-u3-gen3',
              stem2,
              ans60,
              '正確：由雙曲線焦點三角形面積公式 S = b² cot(60°/2) = b² cot 30° = b²√3 = ' + ans60 + '。',
              [
                {
                  text: d1c,
                  reason: '錯誤：由餘弦定理得 PF₁·PF₂ = 4b² 後，計算 (1/2)PF₁·PF₂ sin 60° 時忘記除以 2，誤得 ' + d1c + '。'
                },
                {
                  text: d2c,
                  reason: '錯誤：誤將共軛半軸平方 b² 代成貫半軸平方 a²，錯算成 a²√3 = ' + d2c + '。'
                },
                {
                  text: d3c,
                  reason: '錯誤：誤套 ∠F₁PF₂ = 90° 的面積公式 b² = ' + d3c + '，忘記 θ = 60° 須乘上 cot 30° = √3。'
                }
              ],
              [
                '步驟 1：由餘弦定理 4c² = PF₁² + PF₂² - 2PF₁·PF₂ cos 60° = (PF₁ - PF₂)² + PF₁·PF₂ = 4a² + PF₁·PF₂。',
                '步驟 2：移項得 PF₁·PF₂ = 4(c² - a²) = 4b² = ' + (4 * b2 * b2) + '。',
                '步驟 3：三角形面積 S = (1/2)PF₁·PF₂ sin 60° = (1/2)(4b²)(√3/2) = b²√3 = ' + ans60 + '。'
              ],
              '雙曲線焦點三角形面積公式：S = b² cot(θ / 2)，當頂角 θ = 60° 時 S = b²√3。',
              v + s
            );
          }
        }
      }
    }
  ];

  var staticByUnit = {
    'm3-1-u1': [
      {
        id: 'm3-1-u1-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '物理建模・無窮等比級數',
        stem: '一顆彈性球從距離地面 12 公尺高處自由落下，每次觸地後反彈高度皆為前一次高度的 1/3。請問直到球完全靜止為止，球上下移動所經過的總路程為多少公尺？',
        options: [
          { label: 'A', text: '24 公尺' },
          { label: 'B', text: '18 公尺' },
          { label: 'C', text: '36 公尺' },
          { label: 'D', text: '16 公尺' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：第一次落下距離為 12 公尺；之後每次反彈上升再落下，路程皆為反彈高度的 2 倍（首項反彈高度為 12 × 1/3 ＝ 4 公尺）。',
            '步驟 2：總路程 S ＝ 12 ＋ 2 × (4 ＋ 4/3 ＋ 4/9 ＋ …)。',
            '步驟 3：套用無窮等比級數求和公式 a₁/(1 − r)：S ＝ 12 ＋ 2 × [4 / (1 − 1/3)] ＝ 12 ＋ 2 × 6 ＝ 24 公尺。'
          ],
          conceptBasis: '無窮等比級數收斂求和（|r| ＜ 1）：S ＝ a₁/(1 − r)，注意初次落下僅單程，後續反彈皆為一上一下雙程。',
          optionAnalysis: {
            A: '正確：12 ＋ 2 × [4/(2/3)] ＝ 12 ＋ 12 ＝ 24 公尺。',
            B: '錯誤：忘記反彈包含上升與落下兩段，直接套成 12/(1 − 1/3) ＝ 18 公尺。',
            C: '錯誤：誤把第一次自由落下也乘以 2，算成 2 × 18 ＝ 36 公尺。',
            D: '錯誤：僅加計初次落下與第一次反彈高度 12 ＋ 4 ＝ 16 公尺。'
          }
        }
      },
      {
        id: 'm3-1-u1-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '108課綱核心・夾擠定理',
        stem: '已知實數數列 {aₙ} 對所有正整數 n 皆滿足不等式 <math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mn>3</mn><msup><mi>n</mi><mn>2</mn></msup><mo>−</mo><mn>1</mn></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn></mrow></mfrac><mo>≤</mo><msub><mi>a</mi><mi>n</mi></msub><mo>≤</mo><mfrac><mrow><mn>3</mn><msup><mi>n</mi><mn>2</mn></msup><mo>+</mo><mn>5</mn><mi>n</mi></mrow><mrow><msup><mi>n</mi><mn>2</mn></msup><mo>−</mo><mi>n</mi><mo>+</mo><mn>1</mn></mrow></mfrac></math>，請問極限 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><msub><mi>a</mi><mi>n</mi></msub></math> 的值為何？',
        options: [
          { label: 'A', text: '0' },
          { label: 'B', text: '3' },
          { label: 'C', text: '5' },
          { label: 'D', text: '不存在' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：分子分母同除以 n² 求下界極限：lim(3 − 1/n²)/(1 ＋ 2/n²) ＝ 3/1 ＝ 3。',
            '步驟 2：同理求上界極限：lim(3 ＋ 5/n)/(1 − 1/n ＋ 1/n²) ＝ 3/1 ＝ 3。',
            '步驟 3：因上下界極限皆收斂至 3，由夾擠定理得 lim aₙ ＝ 3。'
          ],
          conceptBasis: '夾擠定理（三明治定理）：若 bₙ ≤ aₙ ≤ cₙ 且 lim bₙ ＝ lim cₙ ＝ L，則必有 lim aₙ ＝ L。',
          optionAnalysis: {
            A: '錯誤：誤以為分子分母同次時極限為 0（僅當分母次數高於分子才趨近 0）。',
            B: '正確：上下界之領導係數比皆為 3/1 ＝ 3，由夾擠定理得 3。',
            C: '錯誤：誤取上界分子的一次項係數 5。',
            D: '錯誤：上下界收斂至同一極限值 3，故極限必然存在。'
          }
        }
      },
      {
        id: 'm3-1-u1-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '函數連續性・可去間斷點',
        stem: '設分段函數 <math xmlns="http://www.w3.org/1998/Math/MathML"><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>9</mn></mrow><mrow><mi>x</mi><mo>−</mo><mn>3</mn></mrow></mfrac></math>（當 x ≠ 3），且定義 f(3) ＝ k。若欲使函數 f(x) 在 x ＝ 3 處連續，則實數 k 的值為何？',
        options: [
          { label: 'A', text: '0' },
          { label: 'B', text: '3' },
          { label: 'C', text: '6' },
          { label: 'D', text: '9' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：函數在 x ＝ 3 連續的充要條件為 lim_{x→3} f(x) ＝ f(3) ＝ k。',
            '步驟 2：當 x ≠ 3 時，將分子因式分解約去公因式 (x − 3)：(x² − 9)/(x − 3) ＝ (x ＋ 3)(x − 3)/(x − 3) ＝ x ＋ 3。',
            '步驟 3：取極限得 lim_{x→3} (x ＋ 3) ＝ 3 ＋ 3 ＝ 6，故 k ＝ 6。'
          ],
          conceptBasis: '函數在一點連續三條件：函數值存在、極限存在，且 lim_{x→a} f(x) ＝ f(a)。',
          optionAnalysis: {
            A: '錯誤：直接代入 x ＝ 3 遇到 0/0 不定型，誤以為等於 0。',
            B: '錯誤：約分錯誤或僅代入 x ＝ 3 本身。',
            C: '正確：約分後得 x ＋ 3，當 x → 3 時極限為 6。',
            D: '錯誤：誤直接讀取分子常數 9。'
          }
        }
      },
      {
        id: 'm3-1-u1-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '數值方法・勘根定理區間定位',
        stem: '設多項式函數 f(x) ＝ x³ − 3x − 3，利用勘根定理（中間值定理）判斷方程式 f(x) ＝ 0 在下列哪一個整數開區間內「必然」存在至少一個實根？',
        options: [
          { label: 'A', text: '(−1, 0)' },
          { label: 'B', text: '(0, 1)' },
          { label: 'C', text: '(1, 2)' },
          { label: 'D', text: '(2, 3)' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：計算各整數端點函數值：f(−1) ＝ −1 ＋ 3 − 3 ＝ −1；f(0) ＝ −3；f(1) ＝ 1 − 3 − 3 ＝ −5；f(2) ＝ 8 − 6 − 3 ＝ −1；f(3) ＝ 27 − 9 − 3 ＝ 15。',
            '步驟 2：檢查相鄰端點乘積是否小於 0（異號）：f(2) · f(3) ＝ (−1)(15) ＝ −15 ＜ 0。',
            '步驟 3：因多項式處處連續且在端點 x ＝ 2 與 x ＝ 3 異號，由勘根定理知 (2, 3) 內必至少有一實根。'
          ],
          conceptBasis: '勘根定理：連續函數 f(x) 在閉區間 [a, b] 滿足 f(a)f(b) ＜ 0，則開區間 (a, b) 內必至少有一根。',
          optionAnalysis: {
            A: '錯誤：f(−1) ＝ −1、f(0) ＝ −3 皆為負數，乘積大於 0 無法保證有根。',
            B: '錯誤：f(0) ＝ −3、f(1) ＝ −5 皆為負數，不滿足異號條件。',
            C: '錯誤：f(1) ＝ −5、f(2) ＝ −1 皆為負數，不滿足異號條件。',
            D: '正確：f(2) ＝ −1 ＜ 0 且 f(3) ＝ 15 ＞ 0，端點異號故必有實根。'
          }
        }
      },
      {
        id: 'm3-1-u1-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '分科核心・根式 ∞ − ∞ 不定型極限',
        stem: '計算數列極限 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mo>(</mo><msqrt><mrow><msup><mi>n</mi><mn>2</mn></msup><mo>+</mo><mn>6</mn><mi>n</mi></mrow></msqrt><mo>−</mo><mi>n</mi><mo>)</mo></math> 的精確值為何？',
        options: [
          { label: 'A', text: '3' },
          { label: 'B', text: '6' },
          { label: 'C', text: '0' },
          { label: 'D', text: '∞' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：此為 ∞ − ∞ 不定型，分子分母同乘共軛根式 (√(n² ＋ 6n) ＋ n) 進行有理化。',
            '步驟 2：分子化為 (n² ＋ 6n) − n² ＝ 6n，原式變為 6n / (√(n² ＋ 6n) ＋ n)。',
            '步驟 3：分子分母同除以 n：6 / (√(1 ＋ 6/n) ＋ 1) → 6 / (1 ＋ 1) ＝ 3。'
          ],
          conceptBasis: '根式 ∞ − ∞ 極限標準解法：乘上共軛根式轉化為 ∞/∞ 分式型，再同除最高次項 n。',
          optionAnalysis: {
            A: '正確：有理化後得 6 / (1 ＋ 1) ＝ 3（亦可用配方 √((n ＋ 3)² − 9) − n → 3 直觀驗證）。',
            B: '錯誤：有理化後忘記分母有 √1 ＋ 1 ＝ 2，直接取分子係數 6。',
            C: '錯誤：誤以為 √(n² ＋ 6n) 在 n 很大時等於 n 而直接相減得 0，忽略一次項 6n 的貢獻。',
            D: '錯誤：未化簡而誤判發散至無窮大。'
          }
        }
      },
      {
        id: 'm3-1-u1-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '重要三角極限・倍角化簡 [超綱延伸]',
        stem: '[超綱延伸] 已知重要三角極限 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>sin</mi><mi>x</mi></mrow><mi>x</mi></mfrac><mo>=</mo><mn>1</mn></math>，利用餘弦倍角公式計算 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mn>1</mn><mo>−</mo><mi>cos</mi><mn>2</mn><mi>x</mi></mrow><msup><mi>x</mi><mn>2</mn></msup></mfrac></math> 的精確值為何？',
        options: [
          { label: 'A', text: '1' },
          { label: 'B', text: '2' },
          { label: 'C', text: '4' },
          { label: 'D', text: '0' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：利用倍角公式 cos 2x ＝ 1 − 2 sin²x，得分子 1 − cos 2x ＝ 2 sin²x。',
            '步驟 2：改寫原極限：lim_{x→0} (2 sin²x / x²) ＝ 2 · [lim_{x→0} (sin x / x)]²。',
            '步驟 3：代入 lim_{x→0} (sin x / x) ＝ 1，得 2 × 1² ＝ 2。'
          ],
          conceptBasis: '[超綱延伸] 三角極限與泰勒近似：當 x → 0 時 1 − cos u ≈ u²/2，故 1 − cos 2x ≈ (2x)²/2 ＝ 2x²。',
          optionAnalysis: {
            A: '錯誤：遺漏倍角公式 1 − cos 2x ＝ 2 sin²x 前面的係數 2。',
            B: '正確：2 × (sin x / x)² → 2 × 1² ＝ 2。',
            C: '錯誤：誤將 (2x)² 未除以 2 直接當成係數 4。',
            D: '錯誤：僅看分子趨近 0 而忽略分母 x² 同階趨近 0。'
          }
        }
      }
    ],
    'm3-1-u2': [
      {
        id: 'm3-1-u2-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '108課綱基礎・曲線切線方程式',
        stem: '求三次曲線 y ＝ x³ − 2x ＋ 1 在曲線上一點 P(2, 5) 處的切線方程式為何？',
        options: [
          { label: 'A', text: 'y ＝ 10x ＋ 5' },
          { label: 'B', text: 'y ＝ 12x − 19' },
          { label: 'C', text: 'y ＝ 10x − 15' },
          { label: 'D', text: 'y ＝ 4x − 3' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：先對函數求導數：y′ ＝ 3x² − 2。',
            '步驟 2：代入切點橫坐標 x ＝ 2 得切線斜率 m ＝ 3(2²) − 2 ＝ 12 − 2 ＝ 10。',
            '步驟 3：由點斜式 y − 5 ＝ 10(x − 2)，整理得 y ＝ 10x − 15。'
          ],
          conceptBasis: '導數幾何意義：函數 y ＝ f(x) 在 x ＝ a 處的導數 f′(a) 即為切點 (a, f(a)) 處的切線斜率。',
          optionAnalysis: {
            A: '錯誤：求出斜率 10 後，誤將切點縱坐標 5 直接當作 y 截距。',
            B: '錯誤：求導時漏掉一次項 −2x 的導數 −2，算出錯誤斜率 3(2²) ＝ 12。',
            C: '正確：斜率為 10 且通過 (2, 5)，切線為 y ＝ 10x − 15。',
            D: '錯誤：將 x³ 微分時誤算為 2x，得到錯誤斜率。'
          }
        }
      },
      {
        id: 'm3-1-u2-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '分科高頻・導數定義極限變形',
        stem: '已知可微函數 f(x) 在 x ＝ 2 處的導數為 f′(2) ＝ 5，求極限 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mn>2</mn><mo>+</mo><mn>3</mn><mi>h</mi><mo>)</mo><mo>−</mo><mi>f</mi><mo>(</mo><mn>2</mn><mo>−</mo><mi>h</mi><mo>)</mo></mrow><mi>h</mi></mfrac></math> 的值為何？',
        options: [
          { label: 'A', text: '5' },
          { label: 'B', text: '10' },
          { label: 'C', text: '15' },
          { label: 'D', text: '20' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：分子同時減去並加上 f(2) 拆成兩項：[f(2 ＋ 3h) − f(2)] / h ＋ [f(2) − f(2 − h)] / h。',
            '步驟 2：配平增量係數：3 · [f(2 ＋ 3h) − f(2)] / (3h) ＋ [f(2 − h) − f(2)] / (−h)。',
            '步驟 3：取極限 h → 0，得 3 f′(2) ＋ f′(2) ＝ 4 f′(2) ＝ 4 × 5 ＝ 20。'
          ],
          conceptBasis: '導數定義變形速算：lim_{h→0} [f(a ＋ ph) − f(a ＋ qh)] / h ＝ (p − q) f′(a)，此處 p − q ＝ 3 − (−1) ＝ 4。',
          optionAnalysis: {
            A: '錯誤：忽略分子中 3h 與 −h 的係數差，直接填 f′(2) ＝ 5。',
            B: '錯誤：誤將 3 − (−1) 算成 3 − 1 ＝ 2，得到 2 × 5 ＝ 10。',
            C: '錯誤：僅計算了前半段 3 f′(2) ＝ 15，遺漏 −f(2 − h) 的貢獻。',
            D: '正確：(3 − (−1)) f′(2) ＝ 4 × 5 ＝ 20。'
          }
        }
      },
      {
        id: 'm3-1-u2-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '物理變化率・連鎖律應用',
        stem: '一個球形氣象氣球充氣膨脹，其體積與半徑關係為 <math xmlns="http://www.w3.org/1998/Math/MathML"><mi>V</mi><mo>=</mo><mfrac><mn>4</mn><mn>3</mn></mfrac><mi>π</mi><msup><mi>r</mi><mn>3</mn></msup></math>。當半徑 r ＝ 5 公分且半徑正以每秒 0.2 公分的速率增加（dr/dt ＝ 0.2）時，請問此時氣球體積的瞬時膨脹速率 dV/dt 為多少立方公分/秒？',
        options: [
          { label: 'A', text: '20π 立方公分/秒' },
          { label: 'B', text: '100π 立方公分/秒' },
          { label: 'C', text: '4π 立方公分/秒' },
          { label: 'D', text: '10π 立方公分/秒' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：由連鎖律對時間 t 微分：dV/dt ＝ (dV/dr) · (dr/dt) ＝ 4πr² · (dr/dt)。',
            '步驟 2：代入 r ＝ 5 公分與 dr/dt ＝ 0.2 公分/秒。',
            '步驟 3：dV/dt ＝ 4π(5²)(0.2) ＝ 100π × 0.2 ＝ 20π 立方公分/秒。'
          ],
          conceptBasis: '相關變化率與連鎖律：球體積對半徑導數恰為球表面積 4πr²，乘上半徑膨脹率即得體積變化率。',
          optionAnalysis: {
            A: '正確：4π(25)(0.2) ＝ 20π 立方公分/秒。',
            B: '錯誤：僅計算了表面積 dV/dr ＝ 100π，忘記乘上連鎖律因子 dr/dt ＝ 0.2。',
            C: '錯誤：誤將 r² 算成 r ＝ 5，得出 4π(5)(0.2) ＝ 4π。',
            D: '錯誤：公式係數算錯少乘 2。'
          }
        }
      },
      {
        id: 'm3-1-u2-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '最佳化建模・無蓋紙盒最大容積',
        stem: '取一塊邊長為 12 公分的正方形硬紙板，在四個角落各剪去一個邊長為 x 公分的小正方形後，向上折起四邊製成一個無蓋長方體紙盒。請問當 x 為多少公分時，此紙盒擁有最大容積？',
        options: [
          { label: 'A', text: '3 公分' },
          { label: 'B', text: '2 公分' },
          { label: 'C', text: '4 公分' },
          { label: 'D', text: '6 公分' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：紙盒底面為邊長 (12 − 2x) 公分的正方形、高為 x 公分（定義域 0 ＜ x ＜ 6），容積函數 V(x) ＝ x(12 − 2x)² ＝ 4x³ − 48x² ＋ 144x。',
            '步驟 2：求導並令 V′(x) ＝ 0：12x² − 96x ＋ 144 ＝ 12(x − 2)(x − 6) ＝ 0，得臨界點 x ＝ 2 或 x ＝ 6。',
            '步驟 3：在開區間 (0, 6) 內僅 x ＝ 2 合法，且 V″(2) ＝ 24(2) − 96 ＝ −48 ＜ 0，故 x ＝ 2 公分時達最大容積 128 立方公分。'
          ],
          conceptBasis: '微分最佳化流程：建立目標函數與合理定義域 → 解 V′(x) ＝ 0 找臨界點 → 以一階變號或二階導數檢驗極大值。',
          optionAnalysis: {
            A: '錯誤：x ＝ 3 時容積為 3 × 6² ＝ 108，小於 x ＝ 2 時的 128。',
            B: '正確：x ＝ 2 公分（恰為原正方形邊長的 1/6）時取得最大容積 128 立方公分。',
            C: '錯誤：x ＝ 4 時容積為 4 × 4² ＝ 64，非最大。',
            D: '錯誤：x ＝ 6 使底面邊長 12 − 2(6) ＝ 0，對應極小值 0 而非極大值。'
          }
        }
      },
      {
        id: 'm3-1-u2-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '綜合圖形分析・極值與反曲點',
        stem: '設三次函數 f(x) ＝ x³ − 3x² − 9x ＋ 5，請問下列關於 y ＝ f(x) 圖形性質的敘述何者完全正確？',
        options: [
          { label: 'A', text: '極大值發生在 x ＝ 3 處' },
          { label: 'B', text: '函數在區間 (−1, 3) 上嚴格遞增' },
          { label: 'C', text: '反曲點坐標為 (1, −6)，且極大值為 10' },
          { label: 'D', text: '當 x ＜ 1 時，函數圖形凹口向上' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：一階導數 f′(x) ＝ 3x² − 6x − 9 ＝ 3(x − 3)(x ＋ 1) ＝ 0，得臨界點 x ＝ −1、3；在 (−1, 3) 內 f′(x) ＜ 0（遞減），故 x ＝ −1 為極大點、x ＝ 3 為極小點。',
            '步驟 2：代入求極大值 f(−1) ＝ (−1)³ − 3(−1)² − 9(−1) ＋ 5 ＝ −1 − 3 ＋ 9 ＋ 5 ＝ 10。',
            '步驟 3：二階導數 f″(x) ＝ 6x − 6 ＝ 0 ⇒ x ＝ 1，且 f″ 在 x ＝ 1 兩側變號，代入 f(1) ＝ 1 − 3 − 9 ＋ 5 ＝ −6，故反曲點為 (1, −6)。'
          ],
          conceptBasis: '一階導數決定增減與局部極值，二階導數決定凹凸性與反曲點（三次函數反曲點即對稱中心）。',
          optionAnalysis: {
            A: '錯誤：x ＝ 3 處導數由負轉正，為局部極小點（極小值 −22），極大點在 x ＝ −1。',
            B: '錯誤：在 (−1, 3) 內 f′(x) ＜ 0，函數為嚴格遞減而非遞增。',
            C: '正確：反曲點為 (1, −6) 且局部極大值 f(−1) ＝ 10。',
            D: '錯誤：當 x ＜ 1 時 f″(x) ＝ 6(x − 1) ＜ 0，圖形為凹口向下。'
          }
        }
      },
      {
        id: 'm3-1-u2-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '微分進階・隱函數微分法 [超綱延伸]',
        stem: '[超綱延伸] 已知平面曲線方程式 x² ＋ xy ＋ y² ＝ 7 通過點 P(1, 2)，利用隱函數微分法求此曲線在點 P(1, 2) 處的切線斜率 dy/dx 為何？',
        options: [
          { label: 'A', text: '4/5' },
          { label: 'B', text: '−5/4' },
          { label: 'C', text: '−1/2' },
          { label: 'D', text: '−4/5' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：將 y 視為 x 的函數，等號兩邊對 x 微分：2x ＋ (1 · y ＋ x · y′) ＋ 2y · y′ ＝ 0。',
            '步驟 2：整理含 y′ 的項：(x ＋ 2y) y′ ＝ −(2x ＋ y) ⇒ y′ ＝ −(2x ＋ y) / (x ＋ 2y)。',
            '步驟 3：代入切點 (1, 2) 得 y′ ＝ −(2(1) ＋ 2) / (1 ＋ 2(2)) ＝ −4/5。'
          ],
          conceptBasis: '[超綱延伸] 隱函數微分法：對含 y 的項微分時須套用連鎖律乘上 y′，對乘積項 xy 須套用乘法公式。',
          optionAnalysis: {
            A: '錯誤：移項時忘記加上負號，算出 ＋4/5。',
            B: '錯誤：分子與分母顛倒，算出 −(x ＋ 2y)/(2x ＋ y) ＝ −5/4。',
            C: '錯誤：對 xy 微分時忘記使用乘法公式，遺漏了 y 或 x y′ 項。',
            D: '正確：代入 (1, 2) 得切線斜率為 −4/5。'
          }
        }
      }
    ],
    'm3-1-u3': [
      {
        id: 'm3-1-u3-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '物理運動學・定積分與位移',
        stem: '一質點沿直線運動，在時刻 t 秒的瞬時速度函數為 v(t) ＝ 3t² − 4t ＋ 1（公尺/秒）。請問從 t ＝ 0 秒到 t ＝ 3 秒之間，質點的淨位移 <math xmlns="http://www.w3.org/1998/Math/MathML"><msubsup><mo>∫</mo><mn>0</mn><mn>3</mn></msubsup><mi>v</mi><mo>(</mo><mi>t</mi><mo>)</mo><mi>d</mi><mi>t</mi></math> 為多少公尺？',
        options: [
          { label: 'A', text: '12 公尺' },
          { label: 'B', text: '16 公尺' },
          { label: 'C', text: '18 公尺' },
          { label: 'D', text: '9 公尺' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：求速度函數 v(t) ＝ 3t² − 4t ＋ 1 的一個反導函數：S(t) ＝ t³ − 2t² ＋ t。',
            '步驟 2：套用微積分基本定理：∫₀³ v(t) dt ＝ S(3) − S(0)。',
            '步驟 3：代入計算：(3³ − 2(3²) ＋ 3) − 0 ＝ 27 − 18 ＋ 3 ＝ 12 公尺。'
          ],
          conceptBasis: '定積分物理意義：速度函數在時間區間 [a, b] 上的定積分即為質點於該時段內的淨位移。',
          optionAnalysis: {
            A: '正確：27 − 18 ＋ 3 ＝ 12 公尺。',
            B: '錯誤：直接算出 t ＝ 3 秒時的瞬時速度 v(3) ＝ 16 公尺/秒，而非積分位移。',
            C: '錯誤：計算 −4t 的反導函數時忘記除以 2，或常數項加減錯誤。',
            D: '錯誤：積分遺漏常數項 ＋1 的反導函數 ＋t（少加了 3）。'
          }
        }
      },
      {
        id: 'm3-1-u3-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '分科核心・微積分基本定理與連鎖律',
        stem: '設函數 <math xmlns="http://www.w3.org/1998/Math/MathML"><mi>F</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msubsup><mo>∫</mo><mn>1</mn><msup><mi>x</mi><mn>2</mn></msup></msubsup><mo>(</mo><msup><mi>t</mi><mn>2</mn></msup><mo>+</mo><mn>1</mn><mo>)</mo><mi>d</mi><mi>t</mi></math>，則導數 F′(2) 的值為何？',
        options: [
          { label: 'A', text: '17' },
          { label: 'B', text: '68' },
          { label: 'C', text: '20' },
          { label: 'D', text: '5' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：由微積分基本定理第一型搭配連鎖律：d/dx [∫_a^{g(x)} f(t) dt] ＝ f(g(x)) · g′(x)。',
            '步驟 2：此處 g(x) ＝ x²、g′(x) ＝ 2x，故 F′(x) ＝ ((x²)² ＋ 1) · (2x) ＝ (x⁴ ＋ 1)(2x)。',
            '步驟 3：代入 x ＝ 2 得 F′(2) ＝ (2⁴ ＋ 1)(4) ＝ 17 × 4 ＝ 68。'
          ],
          conceptBasis: '變上限積分求導公式：將上限函數代入被積函數後，務必乘上上限函數的導數 g′(x)。',
          optionAnalysis: {
            A: '錯誤：僅將上限 x² 代入被積函數得 17，忘記乘上連鎖律因子 (x²)′ ＝ 2x ＝ 4。',
            B: '正確：(2⁴ ＋ 1) × (2 × 2) ＝ 17 × 4 ＝ 68。',
            C: '錯誤：誤將 x ＝ 2 直接代成 t（而非 x² ＝ 4），算出 (2² ＋ 1) × 4 ＝ 20。',
            D: '錯誤：既忘記代入上限 x² 又忘記乘連鎖律，僅算 2² ＋ 1 ＝ 5。'
          }
        }
      },
      {
        id: 'm3-1-u3-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '108課綱核心・兩曲線所圍面積',
        stem: '求拋物線 y ＝ x² 與直線 y ＝ 2x ＋ 3 在坐標平面上所圍成的封閉區域面積為何？',
        options: [
          { label: 'A', text: '16/3' },
          { label: 'B', text: '64/3' },
          { label: 'C', text: '32/3' },
          { label: 'D', text: '9' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：聯立求交點：x² ＝ 2x ＋ 3 ⇒ x² − 2x − 3 ＝ 0 ⇒ (x − 3)(x ＋ 1) ＝ 0，交點橫坐標為 x ＝ −1 與 x ＝ 3。',
            '步驟 2：在區間 [−1, 3] 內直線在拋物線上方，故面積 A ＝ ∫_{-1}^3 (2x ＋ 3 − x²) dx。',
            '步驟 3：計算反導函數 [x² ＋ 3x − x³/3]_{-1}^3 ＝ (9 ＋ 9 − 9) − (1 − 3 ＋ 1/3) ＝ 9 − (−5/3) ＝ 32/3（亦可用拋物線速算公式 (1/6)|a|(β − α)³ ＝ (1/6)(4³) ＝ 32/3）。'
          ],
          conceptBasis: '曲線間面積 ∫_α^β [上函數 − 下函數] dx；拋物線與直線所圍面積恆等於 (|a|/6)(β − α)³。',
          optionAnalysis: {
            A: '錯誤：將積分區間下限誤從 0 算起，或代入下限 −1 時符號出錯。',
            B: '錯誤：套用拋物線面積公式時誤將分母 6 記成 3，算出 64/3。',
            C: '正確：9 ＋ 5/3 ＝ 32/3。',
            D: '錯誤：只算了上限代入值 9，忘記減去下限代入值 −5/3。'
          }
        }
      },
      {
        id: 'm3-1-u3-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '定積分定義・黎曼和極限',
        stem: '利用黎曼和與定積分的對應關係，計算極限 <math xmlns="http://www.w3.org/1998/Math/MathML"><munder><mi>lim</mi><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><mfrac><mi>k</mi><mi>n</mi></mfrac><mo>)</mo></mrow><mn>2</mn></msup></math> 的精確值為何？',
        options: [
          { label: 'A', text: '1' },
          { label: 'B', text: '1/2' },
          { label: 'C', text: '1/4' },
          { label: 'D', text: '1/3' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：將區間 [0, 1] 均分為 n 等分，每一子區間寬度 Δx ＝ 1/n，第 k 個分割點為 xₖ ＝ k/n。',
            '步驟 2：此黎曼和即對應函數 f(x) ＝ x² 在 [0, 1] 上的定積分 ∫₀¹ x² dx。',
            '步驟 3：計算定積分 [x³/3]₀¹ ＝ 1/3 − 0 ＝ 1/3。'
          ],
          conceptBasis: '黎曼和轉定積分：lim_{n→∞} (1/n) Σ_{k=1}^n f(k/n) ＝ ∫₀¹ f(x) dx，k/n 對應 x、1/n 對應 dx。',
          optionAnalysis: {
            A: '錯誤：誤以為所有矩形面積總和填滿單位正方形 1。',
            B: '錯誤：對應的是 ∫₀¹ x dx ＝ 1/2（一次方而非二次方）。',
            C: '錯誤：對應的是 ∫₀¹ x³ dx ＝ 1/4（三次方而非二次方）。',
            D: '正確：∫₀¹ x² dx ＝ 1/3。'
          }
        }
      },
      {
        id: 'm3-1-u3-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '幾何積分・旋轉體體積圓盤法',
        stem: '將曲線 y ＝ √x、x 軸與鉛直線 x ＝ 4 所圍成的封閉區域，繞著 x 軸旋轉一整圈，請問所得立體旋轉體的體積為何？',
        options: [
          { label: 'A', text: '16π' },
          { label: 'B', text: '8π' },
          { label: 'C', text: '16π/3' },
          { label: 'D', text: '8' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：以垂直 x 軸的薄圓盤切片，位置 x 處的圓盤半徑為 r ＝ y ＝ √x，截面積為 πr² ＝ π(√x)² ＝ πx。',
            '步驟 2：沿區間 x ∈ [0, 4] 積分求體積：V ＝ π ∫₀⁴ x dx。',
            '步驟 3：計算得 V ＝ π [x²/2]₀⁴ ＝ π (16/2 − 0) ＝ 8π。'
          ],
          conceptBasis: '旋轉體體積圓盤法：繞 x 軸旋轉時 V ＝ π ∫_a^b [f(x)]² dx，截面積為 πy²。',
          optionAnalysis: {
            A: '錯誤：積分 x 時忘記除以 2，誤算成 π · 4² ＝ 16π。',
            B: '正確：π ∫₀⁴ x dx ＝ 8π。',
            C: '錯誤：誤將曲線區域面積 ∫₀⁴ √x dx ＝ 16/3 乘以 π 當作旋轉體體積。',
            D: '錯誤：算出積分值 8 後忘記乘上圓面積公式中的圓周率 π。'
          }
        }
      },
      {
        id: 'm3-1-u3-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '積分技巧・變數變換代換積分 [超綱延伸]',
        stem: '[超綱延伸] 利用變數變換（代換積分法）計算定積分 <math xmlns="http://www.w3.org/1998/Math/MathML"><msubsup><mo>∫</mo><mn>0</mn><mn>1</mn></msubsup><mn>2</mn><mi>x</mi><mo>·</mo><msup><mi>e</mi><msup><mi>x</mi><mn>2</mn></msup></msup><mi>d</mi><mi>x</mi></math> 的精確值為何？',
        options: [
          { label: 'A', text: 'e' },
          { label: 'B', text: '2e − 2' },
          { label: 'C', text: 'e − 1' },
          { label: 'D', text: 'e² − 1' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：令 u ＝ x²，則 du ＝ 2x dx。',
            '步驟 2：同步轉換積分上下限：當 x ＝ 0 時 u ＝ 0；當 x ＝ 1 時 u ＝ 1² ＝ 1。',
            '步驟 3：原積分化為 ∫₀¹ eᵘ du ＝ [eᵘ]₀¹ ＝ e¹ − e⁰ ＝ e − 1。'
          ],
          conceptBasis: '[超綱延伸] 代換積分法（連鎖律之逆運算）：識別內部函數 u ＝ g(x) 與其導數 du ＝ g′(x)dx，並同步更新定積分上下限。',
          optionAnalysis: {
            A: '錯誤：代入下限 u ＝ 0 時誤以為 e⁰ ＝ 0（實際上 e⁰ ＝ 1），少減了 1。',
            B: '錯誤：忘記係數 2x 已完全被 du ＝ 2x dx 吸收，重複多乘了一個 2。',
            C: '正確：[eᵘ]₀¹ ＝ e − 1。',
            D: '錯誤：將上限 u ＝ 1² 誤算為 2，得出 e² − 1。'
          }
        }
      }
    ],
    'm3-2-u1': [
      {
        id: 'm3-2-u1-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '生活素養・離散期望值與淨損益',
        stem: '某公益園遊會摸彩箱內共有 10 支籤，其中 1 支頭獎獎金 500 元、2 支二獎獎金 100 元，其餘 7 支為銘謝惠顧（0 元）。若每次抽獎須先繳交 80 元報名費，請問參加一次抽獎的「淨損益期望值」為何？',
        options: [
          { label: 'A', text: '＋70 元' },
          { label: 'B', text: '＋10 元' },
          { label: 'C', text: '0 元' },
          { label: 'D', text: '−10 元' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：計算獎金期望值 E(獎金) ＝ (1/10) × 500 ＋ (2/10) × 100 ＋ (7/10) × 0 ＝ 50 ＋ 20 ＝ 70 元。',
            '步驟 2：扣除每次必付的報名費 80 元，淨損益期望值 ＝ 70 − 80 ＝ −10 元。'
          ],
          conceptBasis: '期望值線性性質 E(X − c) ＝ E(X) − c：計算淨收益期望值時須扣除固定成本。',
          optionAnalysis: {
            A: '錯誤：70 元為「未扣報名費」的獎金期望值，非淨損益。',
            B: '錯誤：將 70 − 80 減法順序顛倒成 80 − 70 ＝ ＋10 元。',
            C: '錯誤：誤以為摸彩為公平遊戲（期望淨損益為 0）。',
            D: '正確：獎金期望值 70 元減去成本 80 元，淨損益期望值為 −10 元。'
          }
        }
      },
      {
        id: 'm3-2-u1-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '品管統計・二項分布期望值與標準差',
        stem: '某半導體封測產線的晶片良率為 p ＝ 0.8，且每顆晶片是否為良品互相獨立。今隨機抽驗 n ＝ 100 顆晶片，令隨機變數 X 表示其中良品的個數，請問 X 的期望值與標準差分別為何？',
        options: [
          { label: 'A', text: '期望值 80、標準差 4' },
          { label: 'B', text: '期望值 80、標準差 16' },
          { label: 'C', text: '期望值 80、標準差 8' },
          { label: 'D', text: '期望值 20、標準差 4' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：X 服從二項分布 B(n ＝ 100, p ＝ 0.8)。',
            '步驟 2：期望值 E(X) ＝ np ＝ 100 × 0.8 ＝ 80。',
            '步驟 3：變異數 Var(X) ＝ np(1 − p) ＝ 100 × 0.8 × 0.2 ＝ 16，故標準差 σ ＝ √16 ＝ 4。'
          ],
          conceptBasis: '二項分布 B(n, p) 數字特徵：E(X) ＝ np、Var(X) ＝ np(1 − p)、σ(X) ＝ √(np(1 − p))。',
          optionAnalysis: {
            A: '正確：E(X) ＝ 80，σ(X) ＝ √(100 × 0.8 × 0.2) ＝ 4。',
            B: '錯誤：16 是變異數 Var(X)，忘記開平方根求標準差。',
            C: '錯誤：公式漏乘失敗率 (1 − p) ＝ 0.2 或開根號算錯。',
            D: '錯誤：把不良品期望數 20 誤當成良品期望數。'
          }
        }
      },
      {
        id: 'm3-2-u1-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '運動分析・幾何分布與無記憶性',
        stem: '某籃球員練習罰球，每次出手命中率固定為 1/4 且各次出手互相獨立。令 X 表示「直到首次命中為止所需的總出手次數」，請問期望出手次數 E(X) 與前兩球皆未命中的機率 P(X ＞ 2) 分別為何？',
        options: [
          { label: 'A', text: 'E(X) ＝ 4、P(X ＞ 2) ＝ 3/16' },
          { label: 'B', text: 'E(X) ＝ 4、P(X ＞ 2) ＝ 9/16' },
          { label: 'C', text: 'E(X) ＝ 3、P(X ＞ 2) ＝ 9/16' },
          { label: 'D', text: 'E(X) ＝ 4、P(X ＞ 2) ＝ 1/16' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：X 服從成功機率 p ＝ 1/4 的幾何分布，期望值 E(X) ＝ 1/p ＝ 1/(1/4) ＝ 4 次。',
            '步驟 2：事件「X ＞ 2」等價於「前 2 次出手全部失敗」。',
            '步驟 3：每次失敗機率為 1 − 1/4 ＝ 3/4，故 P(X ＞ 2) ＝ (3/4)² ＝ 9/16。'
          ],
          conceptBasis: '幾何分布性質：E(X) ＝ 1/p；尾端機率 P(X ＞ k) ＝ (1 − p)ᵏ，具無記憶性。',
          optionAnalysis: {
            A: '錯誤：3/16 ＝ (3/4)(1/4) 是「恰好第 2 球首次命中」的機率 P(X ＝ 2)，而非 P(X ＞ 2)。',
            B: '正確：E(X) ＝ 4 次且 P(X ＞ 2) ＝ (3/4)² ＝ 9/16。',
            C: '錯誤：誤把期望值當成 (1 − p)/p ＝ 3（這是命中前的期望失敗次數，未含最後命中的那 1 次）。',
            D: '錯誤：1/16 ＝ (1/4)² 是前兩球皆命中的機率。'
          }
        }
      },
      {
        id: 'm3-2-u1-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '民調判讀・95% 信賴區間抽樣誤差',
        stem: '民調中心隨機抽樣 n ＝ 1600 位合格選民，調查得知支持甲候選人的樣本比例為 p̂ ＝ 0.5。在 95% 信心水準下（以 2 個標準誤估計），此次民調的抽樣誤差（信賴區間半寬）約為多少？',
        options: [
          { label: 'A', text: '1.25%' },
          { label: 'B', text: '5%' },
          { label: 'C', text: '2.5%' },
          { label: 'D', text: '0.25%' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：95% 信心水準下母體比例的抽樣誤差公式為 E ＝ 2 √[p̂(1 − p̂) / n]。',
            '步驟 2：代入 p̂ ＝ 0.5、n ＝ 1600：E ＝ 2 √[(0.5 × 0.5) / 1600] ＝ 2 × (0.5 / 40)。',
            '步驟 3：計算得 E ＝ 1/40 ＝ 0.025 ＝ 2.5%（即正負 2.5 個百分點）。'
          ],
          conceptBasis: '95% 信賴區間為 [p̂ − E, p̂ ＋ E]，其中抽樣誤差 E ≈ 2√(p̂(1 − p̂)/n)，在 p̂ ＝ 0.5 時抽樣誤差達最大值 1/√n。',
          optionAnalysis: {
            A: '錯誤：只算了 1 個標準誤 0.5/40 ＝ 1.25%，忘記乘上 95% 信心水準對應的倍數 2。',
            B: '錯誤：5% 是整個信賴區間的全寬 2E（從 47.5% 到 52.5%），而非單側抽樣誤差 E。',
            C: '正確：抽樣誤差 E ＝ 1/√1600 ＝ 1/40 ＝ 2.5%。',
            D: '錯誤：小數點換算百分比時少乘 10 倍。'
          }
        }
      },
      {
        id: 'm3-2-u1-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '常態分布・68-95-99.7 經驗法則',
        stem: '某全國模擬考數學成績呈常態分布，平均數 μ ＝ 65 分、標準差 σ ＝ 10 分。依據 68-95-99.7 經驗法則，請問成績落在 55 分至 85 分之間的考生大約占總人數的多少百分比？',
        options: [
          { label: 'A', text: '68%' },
          { label: 'B', text: '95%' },
          { label: 'C', text: '84%' },
          { label: 'D', text: '81.5%' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：將端點標準化：55 ＝ 65 − 10 ＝ μ − σ；85 ＝ 65 ＋ 20 ＝ μ ＋ 2σ。',
            '步驟 2：利用常態分布對稱於 μ 的特性拆成兩半：[μ − σ, μ] 占 68% / 2 ＝ 34%；[μ, μ ＋ 2σ] 占 95% / 2 ＝ 47.5%。',
            '步驟 3：兩區間相加得總比例 ＝ 34% ＋ 47.5% ＝ 81.5%。'
          ],
          conceptBasis: '常態分布對稱拆分：不對稱區間 [μ − aσ, μ ＋ bσ] 必拆成左側 [μ − aσ, μ] 與右側 [μ, μ ＋ bσ] 分別取半相加。',
          optionAnalysis: {
            A: '錯誤：68% 是 [55, 75]（μ ± σ）的比例，漏算 [75, 85]。',
            B: '錯誤：95% 是 [45, 85]（μ ± 2σ）的比例，多算了 [45, 55]。',
            C: '錯誤：84% 是「大於 55 分」的比例（50% ＋ 34%），忘記扣除 85 分以上的 2.5%。',
            D: '正確：34% ＋ 47.5% ＝ 81.5%。'
          }
        }
      },
      {
        id: 'm3-2-u1-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '統計推論・樣本數與誤差平方反比 [超綱延伸]',
        stem: '[超綱延伸] 某民調機構原本隨機抽樣 1000 人，在 95% 信心水準下所得抽樣誤差為 ±3%。若欲在相同信心水準與樣本比例下，將抽樣誤差縮小一半成為 ±1.5%，請問抽樣人數至少須調整為多少人？',
        options: [
          { label: 'A', text: '4000 人' },
          { label: 'B', text: '2000 人' },
          { label: 'C', text: '1414 人' },
          { label: 'D', text: '8000 人' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：抽樣誤差公式 E ＝ z √[p̂(1 − p̂) / n]，顯示 E 與樣本數的平方根 √n 成反比（E ∝ 1/√n）。',
            '步驟 2：若欲使誤差變為原來的 1/2（E′ ＝ E/2），則 √n′ 必須變為原來的 2 倍。',
            '步驟 3：兩邊平方得 n′ ＝ 4n ＝ 4 × 1000 ＝ 4000 人。'
          ],
          conceptBasis: '[超綱延伸] 樣本規模設計法則：抽樣誤差與 √n 成反比，因此誤差要減半，樣本成本必須擴增為 4 倍。',
          optionAnalysis: {
            A: '正確：誤差減半須將樣本數乘以 2² ＝ 4 倍，即 4000 人。',
            B: '錯誤：直覺誤以為誤差減半只需將樣本數加倍至 2000 人（實際上 2000 人僅縮小為 1/√2 ≈ 0.707 倍）。',
            C: '錯誤：僅乘以 √2 ≈ 1.414，方向與次方皆誤判。',
            D: '錯誤：誤以為需乘以 2³ ＝ 8 倍。'
          }
        }
      }
    ],
    'm3-2-u2': [
      {
        id: 'm3-2-u2-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '108課綱基礎・複數極式轉換',
        stem: '將複數 z ＝ −1 ＋ √3 i 化為極式 r(cos θ ＋ i sin θ)（其中向徑 r ＞ 0、主輻角 0° ≤ θ ＜ 360°），則數對 (r, θ) 為何？',
        options: [
          { label: 'A', text: '(2, 60°)' },
          { label: 'B', text: '(2, 120°)' },
          { label: 'C', text: '(2, 150°)' },
          { label: 'D', text: '(4, 120°)' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：計算向徑 r ＝ |z| ＝ √((−1)² ＋ (√3)²) ＝ √(1 ＋ 3) ＝ 2。',
            '步驟 2：提出 r ＝ 2 得 z ＝ 2(−1/2 ＋ (√3/2)i)，故 cos θ ＝ −1/2、sin θ ＝ √3/2。',
            '步驟 3：實部負、虛部正位於第二象限，故主輻角 θ ＝ 180° − 60° ＝ 120°。'
          ],
          conceptBasis: '複數極式轉換：先算模長 r ＝ √(a²＋b²)，再依 (a, b) 所在象限唯一確定主輻角 θ。',
          optionAnalysis: {
            A: '錯誤：忽略實部為負（第二象限），誤當作第一象限的 60°。',
            B: '正確：r ＝ 2、cos 120° ＝ −1/2、sin 120° ＝ √3/2。',
            C: '錯誤：將 cos 120° ＝ −1/2 與 cos 150° ＝ −√3/2 搞混。',
            D: '錯誤：算出 r² ＝ 4 後忘記開平方根。'
          }
        }
      },
      {
        id: 'm3-2-u2-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '分科核心・棣美弗定理高次方',
        stem: '利用複數極式與棣美弗定理，計算 (1 ＋ i)⁸ 的精確值為何？',
        options: [
          { label: 'A', text: '16i' },
          { label: 'B', text: '−16' },
          { label: 'C', text: '16' },
          { label: 'D', text: '256' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：將 1 ＋ i 化為極式：r ＝ √(1² ＋ 1²) ＝ √2，輻角 θ ＝ 45°，即 √2(cos 45° ＋ i sin 45°)。',
            '步驟 2：套用棣美弗定理：(1 ＋ i)⁸ ＝ (√2)⁸ [cos(8 × 45°) ＋ i sin(8 × 45°)]。',
            '步驟 3：因 (√2)⁸ ＝ 2⁴ ＝ 16，且 cos 360° ＋ i sin 360° ＝ 1 ＋ 0i ＝ 1，故結果為 16。'
          ],
          conceptBasis: '棣美弗定理：[r(cos θ ＋ i sin θ)]ⁿ ＝ rⁿ(cos nθ ＋ i sin nθ)，亦可直接用 (1 ＋ i)² ＝ 2i ⇒ (2i)⁴ ＝ 16 驗算。',
          optionAnalysis: {
            A: '錯誤：輻角乘錯導致誤落在正虛軸上。',
            B: '錯誤：誤把 i⁴ ＝ 1 記成 −1（那是 i² ＝ −1）。',
            C: '正確：(√2)⁸ (cos 360° ＋ i sin 360°) ＝ 16。',
            D: '錯誤：誤將模長 r ＝ √2 當成 2，算成 2⁸ ＝ 256。'
          }
        }
      },
      {
        id: 'm3-2-u2-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '多項式方程式・實係數虛根成對',
        stem: '已知實係數三次方程式 x³ ＋ ax² ＋ bx − 10 ＝ 0 有一個虛根為 1 ＋ 2i，請問此方程式的唯一實根為何？',
        options: [
          { label: 'A', text: '−2' },
          { label: 'B', text: '5' },
          { label: 'C', text: '1' },
          { label: 'D', text: '2' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：因方程式為實係數，由虛根成對定理知共軛複數 1 − 2i 必為另一虛根。',
            '步驟 2：設第三個實根為 r，由三次方程式韋達定理（三根之積 ＝ −d/a），得 (1 ＋ 2i)(1 − 2i) · r ＝ −(−10)/1 ＝ 10。',
            '步驟 3：因 (1 ＋ 2i)(1 − 2i) ＝ 1² ＋ 2² ＝ 5，故 5r ＝ 10 ⇒ r ＝ 2。'
          ],
          conceptBasis: '實係數虛根成對定理＋根與係數關係：一對共軛虛根之積為 |z|² ＝ a² ＋ b²。',
          optionAnalysis: {
            A: '錯誤：三根之積公式 −d/a 漏掉負號，誤列成 5r ＝ −10 而得 −2。',
            B: '錯誤：算出 (1 ＋ 2i)(1 − 2i) ＝ 5 後直接填作實根。',
            C: '錯誤：僅取虛根的實部 1 誤當實根。',
            D: '正確：5r ＝ 10 解得唯一實根為 2。'
          }
        }
      },
      {
        id: 'm3-2-u2-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '複數幾何・n 次方根正多邊形面積',
        stem: '方程式 z⁶ ＝ 64 在高斯複數平面上的 6 個複數根依序連接形成一個正六邊形，請問此正六邊形的面積為何？',
        options: [
          { label: 'A', text: '6√3' },
          { label: 'B', text: '12√3' },
          { label: 'C', text: '3√3' },
          { label: 'D', text: '24√3' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：所有根的模長皆相等：|z| ＝ 64^(1/6) ＝ (2⁶)^(1/6) ＝ 2，故六根均勻分布於半徑 R ＝ 2 的圓周上。',
            '步驟 2：外接圓半徑為 R ＝ 2 的正六邊形可切割為 6 個邊長皆為 2 的正三角形。',
            '步驟 3：總面積 ＝ 6 × [(√3 / 4) × 2²] ＝ 6 × √3 ＝ 6√3。'
          ],
          conceptBasis: '複數 n 次方根幾何分布：均勻落於半徑為 |w|^(1/n) 的圓周上，構成正 n 邊形，面積為 (n/2) R² sin(360°/n)。',
          optionAnalysis: {
            A: '正確：6 個邊長為 2 的正三角形面積和為 6√3。',
            B: '錯誤：套用 (n/2)R² sin 60° 時忘記除以 2，得出 12√3。',
            C: '錯誤：將 R² ＝ 4 誤算成 R ＝ 2，面積少了一半。',
            D: '錯誤：誤將半徑算成 4（面積放大 4 倍）。'
          }
        }
      },
      {
        id: 'm3-2-u2-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '代數化簡・單位三次方根 ω',
        stem: '設 ω ＝ cos 120° ＋ i sin 120° 為方程式 z³ ＝ 1 的一個虛根（滿足 ω³ ＝ 1 且 1 ＋ ω ＋ ω² ＝ 0），求複數乘積 (1 − ω ＋ ω²)(1 ＋ ω − ω²) 的值為何？',
        options: [
          { label: 'A', text: '1' },
          { label: 'B', text: '−4' },
          { label: 'C', text: '4' },
          { label: 'D', text: '0' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：利用 1 ＋ ω ＋ ω² ＝ 0 進行替換：1 ＋ ω² ＝ −ω，故第一括號 1 − ω ＋ ω² ＝ −ω − ω ＝ −2ω。',
            '步驟 2：同理 1 ＋ ω ＝ −ω²，故第二括號 1 ＋ ω − ω² ＝ −ω² − ω² ＝ −2ω²。',
            '步驟 3：兩式相乘：(−2ω)(−2ω²) ＝ 4ω³ ＝ 4(1) ＝ 4。'
          ],
          conceptBasis: '單位三次方根 ω 兩大化簡利器：ω³ ＝ 1（降次週期為 3）與 1 ＋ ω ＋ ω² ＝ 0（三項消去變單項）。',
          optionAnalysis: {
            A: '錯誤：替換時漏掉係數 −2，算成 ω · ω² ＝ 1。',
            B: '錯誤：兩個負號相乘 (−2)(−2) 誤算成 −4。',
            C: '正確：(−2ω)(−2ω²) ＝ 4ω³ ＝ 4。',
            D: '錯誤：誤把 1 − ω ＋ ω² 當成 1 ＋ ω ＋ ω² ＝ 0。'
          }
        }
      },
      {
        id: 'm3-2-u2-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '複數旋轉・歐拉公式 [超綱延伸]',
        stem: '[超綱延伸] 歐拉公式定義 <math xmlns="http://www.w3.org/1998/Math/MathML"><msup><mi>e</mi><mrow><mi>i</mi><mi>θ</mi></mrow></msup><mo>=</mo><mi>cos</mi><mi>θ</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mi>θ</mi></math>，將複數乘上 e^(iθ) 等效於在複數平面上繞原點逆時針旋轉 θ 弧度。若將 z ＝ 3 ＋ 4i 乘上 e^(iπ/2)，所得的新複數為何？',
        options: [
          { label: 'A', text: '4 − 3i' },
          { label: 'B', text: '−3 − 4i' },
          { label: 'C', text: '4 ＋ 3i' },
          { label: 'D', text: '−4 ＋ 3i' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：由歐拉公式得 e^(iπ/2) ＝ cos(π/2) ＋ i sin(π/2) ＝ 0 ＋ i ＝ i。',
            '步驟 2：相乘展開：z′ ＝ (3 ＋ 4i) · i ＝ 3i ＋ 4i²。',
            '步驟 3：因 i² ＝ −1，故 z′ ＝ −4 ＋ 3i（幾何上將點 (3, 4) 逆時針轉 90° 至第二象限 (−4, 3)）。'
          ],
          conceptBasis: '[超綱延伸] 歐拉公式與複數旋轉：乘以 i ＝ e^(iπ/2) 為逆時針轉 90°；乘以 −i ＝ e^(−iπ/2) 為順時針轉 90°。',
          optionAnalysis: {
            A: '錯誤：4 − 3i 是順時針旋轉 90°（乘以 −i）的結果。',
            B: '錯誤：−3 − 4i 是旋轉 180°（乘以 e^(iπ) ＝ −1）的結果。',
            C: '錯誤：展開 4i² 時忘記將 i² 換成 −1，導致實部正負號錯誤。',
            D: '正確：(3 ＋ 4i)i ＝ −4 ＋ 3i。'
          }
        }
      }
    ],
    'm3-2-u3': [
      {
        id: 'm3-2-u3-sq1',
        questionType: 'literacy',
        difficulty: 'basic',
        isExtended: false,
        sourceTag: '光學應用・拋物線焦點定位',
        stem: '一座拋物面衛星接收碟的縱截面方程式為 x² ＝ 12y（單位：公分）。為使所有平行於對稱軸的衛星電磁波經反射後皆精準匯聚至接收器，請問訊號接收器應安裝於哪一個坐標位置？',
        options: [
          { label: 'A', text: '(0, 3)' },
          { label: 'B', text: '(3, 0)' },
          { label: 'C', text: '(0, 12)' },
          { label: 'D', text: '(0, −3)' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：依拋物線反射光學性質，平行對稱軸的入射波皆匯聚於焦點，故接收器須置於焦點處。',
            '步驟 2：將 x² ＝ 12y 對照標準式 x² ＝ 4cy（開口向上），得 4c ＝ 12 ⇒ c ＝ 3。',
            '步驟 3：頂點在原點 (0, 0) 且開口向上，故焦點坐標為 (0, c) ＝ (0, 3)。'
          ],
          conceptBasis: '拋物線標準式 x² ＝ 4cy：焦距 |c| ＝ |係數|/4，開口方向由一次項變數與係數正負號決定。',
          optionAnalysis: {
            A: '正確：4c ＝ 12 得 c ＝ 3，開口向上故焦點為 (0, 3)。',
            B: '錯誤：將開口向上（x² ＝ 4cy）誤認為開口向右（y² ＝ 4cx）。',
            C: '錯誤：忘記將係數 12 除以 4，直接填成 (0, 12)。',
            D: '錯誤：(0, −3) 是準線 y ＝ −3 與 y 軸的交點，位於開口反側而非焦點。'
          }
        }
      },
      {
        id: 'm3-2-u3-sq2',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '天文物理・橢圓軌道遠近日點',
        stem: '某小行星繞太陽公轉的橢圓軌道標準式為 <math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>25</mn></mfrac><mo>+</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><mn>16</mn></mfrac><mo>=</mo><mn>1</mn></math>（單位：天文單位 AU），太陽位於其中一個焦點。請問此小行星在軌道上的「遠日點距離」與「近日點距離」分別為何？',
        options: [
          { label: 'A', text: '5 AU 與 4 AU' },
          { label: 'B', text: '8 AU 與 2 AU' },
          { label: 'C', text: '10 AU 與 8 AU' },
          { label: 'D', text: '9 AU 與 1 AU' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：由標準式得半長軸 a ＝ √25 ＝ 5、半短軸 b ＝ √16 ＝ 4。',
            '步驟 2：計算半焦距 c ＝ √(a² − b²) ＝ √(25 − 16) ＝ 3。',
            '步驟 3：橢圓上動點到焦點的最長距離（遠日點）為 a ＋ c ＝ 5 ＋ 3 ＝ 8 AU，最短距離（近日點）為 a − c ＝ 5 − 3 ＝ 2 AU。'
          ],
          conceptBasis: '橢圓焦半徑極值：動點到焦點距離介於 [a − c, a ＋ c] 之間，且兩者之和恆等於長軸長 2a ＝ 10。',
          optionAnalysis: {
            A: '錯誤：誤把半長軸 a ＝ 5 與半短軸 b ＝ 4 當成遠日點與近日點距離。',
            B: '正確：遠日點 a ＋ c ＝ 8 AU，近日點 a − c ＝ 2 AU。',
            C: '錯誤：10 與 8 分別是長軸長 2a 與短軸長 2b。',
            D: '錯誤：誤將 c 算成 4（與 b 混淆），得出 5 ± 4。'
          }
        }
      },
      {
        id: 'm3-2-u3-sq3',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '地震定位・雙曲線軌跡方程式',
        stem: '平面坐標上有兩座地震測站 F₁(−5, 0) 與 F₂(5, 0)。某震央 P 發出的地震波到達兩站的時間差換算為距離差恆滿足 |PF₁ − PF₂| ＝ 6，則震央 P 所在雙曲線的標準方程式為何？',
        options: [
          { label: 'A', text: 'x²/9 ＋ y²/16 ＝ 1' },
          { label: 'B', text: 'x²/16 − y²/9 ＝ 1' },
          { label: 'C', text: 'x²/9 − y²/16 ＝ 1' },
          { label: 'D', text: 'x²/36 − y²/16 ＝ 1' }
        ],
        answer: 'C',
        explanation: {
          steps: [
            '步驟 1：兩焦點位於 x 軸上且中心為原點，半焦距 c ＝ 5（貫軸為水平軸）。',
            '步驟 2：由雙曲線定義 |PF₁ − PF₂| ＝ 2a ＝ 6，得貫半軸 a ＝ 3（a² ＝ 9）。',
            '步驟 3：由雙曲線關係 c² ＝ a² ＋ b² 得 b² ＝ 25 − 9 ＝ 16，故標準式為 x²/9 − y²/16 ＝ 1。'
          ],
          conceptBasis: '雙曲線核心關係 c² ＝ a² ＋ b²（與橢圓 a² ＝ b² ＋ c² 區別）：正項所對應的變數軸即為貫軸。',
          optionAnalysis: {
            A: '錯誤：中間寫成加號變成橢圓方程式（代表距離和為定值而非距離差）。',
            B: '錯誤：將 a² ＝ 9 與 b² ＝ 16 的位置對調。',
            C: '正確：a² ＝ 9、b² ＝ 16 且焦點在 x 軸上，方程式為 x²/9 − y²/16 ＝ 1。',
            D: '錯誤：誤將 2a ＝ 6 直接平方當作 a² ＝ 36，忘記先除以 2。'
          }
        }
      },
      {
        id: 'm3-2-u3-sq4',
        questionType: 'literacy',
        difficulty: 'standard',
        isExtended: false,
        sourceTag: '108課綱核心・雙曲線漸近線與正焦弦長',
        stem: '已知雙曲線方程式為 <math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>9</mn></mfrac><mo>−</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><mn>16</mn></mfrac><mo>=</mo><mn>1</mn></math>，請問其兩條漸近線方程式與正焦弦長分別為何？',
        options: [
          { label: 'A', text: 'y ＝ ±(3/4)x、正焦弦長 32/3' },
          { label: 'B', text: 'y ＝ ±(4/3)x、正焦弦長 16/3' },
          { label: 'C', text: 'y ＝ ±(4/3)x、正焦弦長 9/2' },
          { label: 'D', text: 'y ＝ ±(4/3)x、正焦弦長 32/3' }
        ],
        answer: 'D',
        explanation: {
          steps: [
            '步驟 1：由標準式得 a ＝ 3、b ＝ 4。',
            '步驟 2：將標準式右側常數 1 改為 0 求漸近線：x²/9 − y²/16 ＝ 0 ⇒ y/4 ＝ ±x/3 ⇒ y ＝ ±(4/3)x。',
            '步驟 3：正焦弦長公式為 2b²/a ＝ 2(16)/3 ＝ 32/3。'
          ],
          conceptBasis: '雙曲線漸近線將等號右邊 1 改 0 即得；橢圓與雙曲線之正焦弦長皆為 2b²/a。',
          optionAnalysis: {
            A: '錯誤：漸近線斜率寫反成 ±(a/b) ＝ ±(3/4)。',
            B: '錯誤：正焦弦長只算了半正焦弦長 b²/a ＝ 16/3，忘記乘以 2。',
            C: '錯誤：正焦弦長誤代成 2a²/b ＝ 18/4 ＝ 9/2。',
            D: '正確：漸近線為 y ＝ ±(4/3)x，正焦弦長為 2(16)/3 ＝ 32/3。'
          }
        }
      },
      {
        id: 'm3-2-u3-sq5',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: false,
        sourceTag: '跨觀念整合・橢圓焦點三角形面積',
        stem: '設 F₁、F₂ 為橢圓 <math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>25</mn></mfrac><mo>+</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><mn>9</mn></mfrac><mo>=</mo><mn>1</mn></math> 的兩個焦點，若橢圓上一點 P 滿足 ∠F₁PF₂ ＝ 90°，則直角三角形 △PF₁F₂ 的面積為何？',
        options: [
          { label: 'A', text: '9' },
          { label: 'B', text: '18' },
          { label: 'C', text: '12' },
          { label: 'D', text: '25' }
        ],
        answer: 'A',
        explanation: {
          steps: [
            '步驟 1：由標準式得 a ＝ 5、b ＝ 3，半焦距 c ＝ √(25 − 9) ＝ 4（兩焦點距離 F₁F₂ ＝ 2c ＝ 8）。',
            '步驟 2：由橢圓定義 PF₁ ＋ PF₂ ＝ 2a ＝ 10；由直角畢氏定理 PF₁² ＋ PF₂² ＝ (2c)² ＝ 64。',
            '步驟 3：兩邊平方聯立：(PF₁ ＋ PF₂)² − (PF₁² ＋ PF₂²) ＝ 2 PF₁ · PF₂ ⇒ 100 − 64 ＝ 36 ⇒ PF₁ · PF₂ ＝ 18，故面積 S ＝ (1/2) PF₁ · PF₂ ＝ 9（亦符合公式 b² tan(θ/2) ＝ 9 tan 45° ＝ 9）。'
          ],
          conceptBasis: '橢圓焦點三角形面積：結合 PF₁ ＋ PF₂ ＝ 2a 與餘弦定理（直角時為畢氏定理）消去平方和，秒求 PF₁ · PF₂。',
          optionAnalysis: {
            A: '正確：PF₁ · PF₂ ＝ 18，直角三角形面積為 (1/2)(18) ＝ 9。',
            B: '錯誤：求出兩股乘積 PF₁ · PF₂ ＝ 18 後，忘記乘上三角形面積係數 1/2。',
            C: '錯誤：誤取短軸頂點形成之等腰三角形面積 bc ＝ 3 × 4 ＝ 12（該處頂角並非 90°）。',
            D: '錯誤：誤將 a² ＝ 25 當作焦點三角形面積（應為 b² ＝ 9）。'
          }
        }
      },
      {
        id: 'm3-2-u3-sq6',
        questionType: 'literacy',
        difficulty: 'advanced',
        isExtended: true,
        sourceTag: '二次曲線切線・半代入法 [超綱延伸]',
        stem: '[超綱延伸] 已知點 P(2, 3√3/2) 位於橢圓 <math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msup><mi>x</mi><mn>2</mn></msup><mn>16</mn></mfrac><mo>+</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><mn>9</mn></mfrac><mo>=</mo><mn>1</mn></math> 上，利用過曲線上切點之切線「半代入法」（x₀x/a² ＋ y₀y/b² ＝ 1），求此橢圓在 P 點處的切線斜率為何？',
        options: [
          { label: 'A', text: '√3/4' },
          { label: 'B', text: '−√3/4' },
          { label: 'C', text: '−3/4' },
          { label: 'D', text: '−4√3/3' }
        ],
        answer: 'B',
        explanation: {
          steps: [
            '步驟 1：驗證切點在橢圓上：4/16 ＋ (27/4)/9 ＝ 1/4 ＋ 3/4 ＝ 1，確實位於橢圓上。',
            '步驟 2：套用半代入法寫出切線方程式：(2x)/16 ＋ [(3√3/2)y]/9 ＝ 1，化簡得 x/8 ＋ (√3/6)y ＝ 1。',
            '步驟 3：移項求斜率：m ＝ −(1/8) / (√3/6) ＝ −6 / (8√3) ＝ −3 / (4√3) ＝ −√3/4。'
          ],
          conceptBasis: '[超綱延伸] 二次曲線切點半代入法：將 x² 換為 x₀x、y² 換為 y₀y，即可直接寫出切線方程式（與隱函數微分完全等價）。',
          optionAnalysis: {
            A: '錯誤：移項計算斜率時遺漏負號（P 位於第一象限，橢圓切線斜率必為負）。',
            B: '正確：切線為 x/8 ＋ (√3/6)y ＝ 1，斜率為 −√3/4。',
            C: '錯誤：分母有理化計算時遺漏了 √3 因子。',
            D: '錯誤：將斜率取了倒數（算出法線斜率變號後的數值）。'
          }
        }
      }
    ]
  };

  window.MATH_EXTRA_G3 = {
    gradeId: 'm3',
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
