// מנוע ניתוח שגיאות: השוואה אות-אות, זיהוי דפוס השגיאה, השוואת משפטים
(function () {
  const VOWELS = 'aeiouy';

  function normalizeText(s) {
    return (s || '')
      .replace(/[‘’ʼ]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function stripAccents(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  // יישור בין מה שהמשתמש כתב (a) לבין הנכון (b).
  // מחזיר רשימת פעולות: eq, sub (אות שגויה), extra (אות מיותרת אצל המשתמש), missing (אות חסרה), swap
  function align(a, b) {
    const n = a.length, m = b.length;
    const d = [];
    for (let i = 0; i <= n; i++) { d[i] = new Array(m + 1).fill(0); d[i][0] = i; }
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && a[i - 1] !== a[i - 2]) {
          v = Math.min(v, d[i - 2][j - 2] + 1);
        }
        d[i][j] = v;
      }
    }
    const ops = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) {
        ops.push({ t: 'eq', a: a[i - 1], b: b[j - 1] }); i--; j--;
      } else if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && a[i - 1] !== a[i - 2] && d[i][j] === d[i - 2][j - 2] + 1) {
        ops.push({ t: 'swap', a: a[i - 2] + a[i - 1], b: b[j - 2] + b[j - 1] }); i -= 2; j -= 2;
      } else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) {
        ops.push({ t: 'sub', a: a[i - 1], b: b[j - 1] }); i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
        ops.push({ t: 'extra', a: a[i - 1] }); i--;
      } else {
        ops.push({ t: 'missing', b: b[j - 1] }); j--;
      }
    }
    return ops.reverse();
  }

  function distance(a, b) {
    return align(a, b).filter(o => o.t !== 'eq').length;
  }

  // החלפת מופע אחד בכל פעם, ובדיקה אם מתקבלת המילה המבוקשת
  function oneReplacementMatches(source, from, to, target) {
    let idx = source.indexOf(from);
    while (idx !== -1) {
      const candidate = source.slice(0, idx) + to + source.slice(idx + from.length);
      if (candidate === target) return true;
      idx = source.indexOf(from, idx + 1);
    }
    return false;
  }

  const SILENT_GROUPS = [
    [/^kn/, 0, 'k'], [/^wr/, 0, 'w'], [/mb$/, 1, 'b'], [/mb(s|ed|ing|er)$/, 1, 'b'], [/gn/, 0, 'g'],
    [/wh/, 1, 'h'], [/gh/, 0, 'gh'], [/stl|sten|ften|stm/, 1, 't'], [/alk|alm|olk/, 1, 'l'], [/ould/, 2, 'l'],
    [/^h(our|on|eir)/, 0, 'h'], [/bt/, 0, 'b'], [/isl/, 1, 's'], [/^ps/, 0, 'p'], [/eipt/, 2, 'p'],
    [/dnes/, 0, 'd'], [/sw(er|ord)/, 1, 'w'], [/rh/, 1, 'h'], [/ght/, 0, 'gh'], [/nment/, 0, 'n'],
    [/br(ar|u)/, 1, 'r'], [/^gu[aei]/, 1, 'u'], [/sur/, 2, 'r'], [/scie/, 1, 'c'], [/mn$/, 1, 'n']
  ];

  const SOUND_PAIRS = [
    ['ph', 'f'], ['gh', 'f'], ['ck', 'k'], ['ck', 'c'], ['c', 'k'], ['c', 's'], ['ch', 'k'], ['ch', 'sh'],
    ['s', 'z'], ['ce', 'se'], ['ci', 'si'], ['ci', 'sh'], ['ti', 'sh'], ['ti', 'ci'], ['dge', 'ge'], ['dge', 'j'],
    ['ge', 'j'], ['g', 'j'], ['qu', 'kw'], ['x', 'ks'], ['ee', 'ea'], ['ea', 'ee'], ['ie', 'ee'], ['ee', 'i'],
    ['ough', 'uff'], ['ough', 'o'], ['ough', 'ow'], ['ough', 'oo'], ['ough', 'ou'], ['ough', 'aw'], ['ough', 'ought'],
    ['augh', 'aw'], ['ir', 'er'], ['ur', 'er'], ['or', 'er'], ['ear', 'er'], ['ear', 'ur'], ['oo', 'u'],
    ['ou', 'ow'], ['ow', 'ou'], ['ai', 'ay'], ['ay', 'ai'], ['ai', 'a'], ['oa', 'o'], ['eau', 'u'], ['ue', 'u'],
    ['ew', 'u'], ['sch', 'sk'], ['sch', 'sh'], ['wh', 'w'], ['tch', 'ch'], ['eigh', 'ay'], ['eigh', 'ai'],
    ['y', 'i'], ['i', 'y'], ['ll', 'l'], ['eague', 'eeg'], ['qu', 'k'], ['que', 'k']
  ];

  const SUFFIX_PAIRS = [
    ['able', 'ible'], ['ible', 'able'], ['ance', 'ence'], ['ence', 'ance'], ['ant', 'ent'], ['ent', 'ant'],
    ['ary', 'ery'], ['ery', 'ary'], ['ory', 'ary'], ['ary', 'ory'], ['tion', 'sion'], ['sion', 'tion'],
    ['ssion', 'tion'], ['tion', 'ssion'], ['ssion', 'sion'], ['sion', 'ssion'], ['cian', 'tion'], ['cian', 'sion'],
    ['tion', 'shion'], ['tion', 'shon'], ['ise', 'ize'], ['ize', 'ise'], ['ful', 'full'], ['ly', 'ley'],
    ['ally', 'aly'], ['ally', 'ly'], ['ely', 'ly'], ['ous', 'us'], ['ious', 'ous'], ['er', 'or'], ['or', 'er'],
    ['ar', 'er'], ['er', 'ar'], ['le', 'el'], ['el', 'le'], ['al', 'le'], ['ment', 'mant'], ['ness', 'nes']
  ];

  function isVowel(ch) { return VOWELS.indexOf(ch) !== -1; }

  // מסווג את השגיאה לדפוס. wrong = מה שהמשתמש כתב, correct = הנכון
  function classify(wrong, correct, lang) {
    wrong = normalizeText(wrong);
    correct = normalizeText(correct);
    if (!wrong || wrong === correct) return null;
    const w = wrong.toLowerCase();
    const c = correct.toLowerCase();

    if (w === c) return 'capital';
    if (stripAccents(w) === stripAccents(c)) return 'accent';

    const homs = (lang && lang.homophones) || [];
    for (const group of homs) {
      if (group.indexOf(w) !== -1 && group.indexOf(c) !== -1) return 'homophone';
    }
    if (w.replace(/'/g, '') === c.replace(/'/g, '')) return 'homophone';

    const isEn = !lang || !lang.code || lang.code === 'en';
    const ie = s => s.replace(/ie|ei/g, '#');
    if (isEn && ie(w) === ie(c) && w.length === c.length) return 'ie_ei';

    const dedupe = s => s.replace(/(.)\1+/g, '$1');
    if (dedupe(w) === dedupe(c)) return 'double';

    // ספרדית/צרפתית: אות שקטה (h בספרדית, אותיות סוף בצרפתית) וצלילים עם כמה כתיבים
    if (!isEn) {
      const ops0 = align(w, c).filter(o => o.t !== 'eq');
      if (ops0.length === 1 && ops0[0].t === 'missing' && lang.silentAt) {
        let pos = 0;
        while (pos < w.length && w[pos] === c[pos]) pos++;
        if (lang.silentAt(c, pos)) return 'silent';
      }
      for (const [x, y] of (lang.soundPairs || [])) {
        if (oneReplacementMatches(c, x, y, w) || oneReplacementMatches(c, y, x, w)) return 'sound';
      }
    }

    if (isEn) for (const [re, offset, letters] of SILENT_GROUPS) {
      const m = re.exec(c);
      if (!m) continue;
      const pos = m.index + offset;
      if (c.substr(pos, letters.length) !== letters) continue;
      const without = c.slice(0, pos) + c.slice(pos + letters.length);
      if (without === w) return 'silent';
    }

    if (isEn) for (const [from, to] of SUFFIX_PAIRS) {
      const idx = c.lastIndexOf(from);
      if (idx === -1) continue;
      // סיומות קצרות (2 אותיות) רק בסוף ממש; ארוכות יותר גם לפני s/ly/al
      const tail = c.length - idx - from.length;
      if (from.length <= 2 ? tail > 1 : tail > 3) continue;
      const candidate = c.slice(0, idx) + to + c.slice(idx + from.length);
      if (candidate === w) return 'suffix';
    }

    if (isEn && c.replace(/y/g, 'i') === w.replace(/y/g, 'i') && /i(es|ed|ly|ness|ful|er|est)/.test(c + w)) return 'y_rule';

    if (isEn) for (const [x, y] of SOUND_PAIRS) {
      if (oneReplacementMatches(c, x, y, w) || oneReplacementMatches(c, y, x, w)) return 'sound';
    }

    const ops = align(w, c);
    const diffs = ops.filter(o => o.t !== 'eq');

    if (isEn && diffs.length === 1 && ((diffs[0].t === 'extra' && diffs[0].a === 'e') || (diffs[0].t === 'missing' && diffs[0].b === 'e'))) {
      if (/(ing|able|ment|ful|ly|ed|er|ness)$/.test(c) || /e$/.test(c) || /e$/.test(w)) return 'silent_e';
    }

    if (diffs.length && diffs.every(o => o.t === 'swap')) return 'swap';

    const vowelOnly = diffs.length && diffs.every(o =>
      (o.t === 'sub' && isVowel(o.a) && isVowel(o.b)) ||
      (o.t === 'extra' && isVowel(o.a)) ||
      (o.t === 'missing' && isVowel(o.b)));
    if (vowelOnly) return 'vowel';

    if (diffs.every(o => o.t === 'missing')) return 'missing';
    if (diffs.every(o => o.t === 'extra')) return 'extra';
    return 'other';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  // רמז 1: מראה איפה טעיתי, בלי לחשוף את האותיות הנכונות
  function markPositions(user, correct) {
    const ops = align(user, correct);
    return ops.map(o => {
      if (o.t === 'eq') return `<span class="l-ok">${esc(o.a)}</span>`;
      if (o.t === 'sub') return `<span class="l-bad">${esc(o.a)}</span>`;
      if (o.t === 'swap') return `<span class="l-bad">${esc(o.a)}</span>`;
      if (o.t === 'extra') return `<span class="l-extra">${esc(o.a)}</span>`;
      return `<span class="l-missing">_</span>`;
    }).join('');
  }

  // הצגת התשובה הנכונה עם האותיות שפספסתי מודגשות
  function markAnswer(user, correct) {
    const ops = align(user, correct);
    return ops.map(o => {
      if (o.t === 'eq') return esc(o.b);
      if (o.t === 'extra') return '';
      return `<span class="l-fix">${esc(o.b)}</span>`;
    }).join('');
  }

  // הצגת הברות: [] מסמן את החלק הקשה
  function renderSyllables(syl) {
    if (!syl) return '';
    return esc(syl)
      .replace(/\[([^\]]+)\]/g, '<mark>$1</mark>')
      .replace(/·/g, '<span class="dot">·</span>');
  }

  // פירוק משפט למילים לצורך השוואה (מתעלם מפיסוק ומאותיות גדולות/קטנות בתחילת משפט)
  function tokenize(s) {
    return normalizeText(s)
      .split(' ')
      .map(t => t.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, ''))
      .filter(Boolean);
  }

  // השוואת משפטים ברמת המילה
  function compareSentence(user, correct) {
    const a = tokenize(user);
    const b = tokenize(correct);
    // מילה זהה בדיוק. במילה הראשונה במשפט לא מחמירים על אות גדולה
    // שתי מילים "דומות" = כנראה אותה מילה עם שגיאת כתיב (ולא מילה אחרת לגמרי)
    const similar = (x, y) => {
      const xl = x.toLowerCase(), yl = y.toLowerCase();
      return distance(xl, yl) <= Math.max(1, Math.floor(Math.max(xl.length, yl.length) / 2));
    };
    const eqw = (x, y, jIdx) => x === y || (jIdx === 0 && x.toLowerCase() === y.toLowerCase());
    const n = a.length, m = b.length;
    const d = [];
    for (let i = 0; i <= n; i++) { d[i] = new Array(m + 1).fill(0); d[i][0] = i; }
    for (let j = 0; j <= m; j++) d[0][j] = j;
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const cost = eqw(a[i - 1], b[j - 1], j - 1) ? 0 : similar(a[i - 1], b[j - 1]) ? 1 : 3;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      }
    }
    const items = [];
    let i = n, j = m;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && eqw(a[i - 1], b[j - 1], j - 1) && d[i][j] === d[i - 1][j - 1]) {
        items.push({ t: 'eq', user: a[i - 1], correct: b[j - 1] }); i--; j--;
      } else if (i > 0 && j > 0 && similar(a[i - 1], b[j - 1]) && d[i][j] === d[i - 1][j - 1] + 1) {
        items.push({ t: 'wrong', user: a[i - 1], correct: b[j - 1] }); i--; j--;
      } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) {
        items.push({ t: 'extra', user: a[i - 1] }); i--;
      } else {
        items.push({ t: 'missing', correct: b[j - 1] }); j--;
      }
    }
    items.reverse();
    return { items, ok: items.every(x => x.t === 'eq') };
  }

  function isCorrectWord(user, correct) {
    return normalizeText(user) === normalizeText(correct);
  }

  // ---------- פירוק מילה לצלילים: "איך כותבים את זה" ----------
  // מחזיר רשימת חלקים: { g: האותיות, s: איך נשמע בעברית, n: הסבר, start, end }
  let sortedGraphemes = null;
  function soundParts(word, lang) {
    const P = lang && lang.phonics;
    if (!P || !word) return null;
    if (!sortedGraphemes || sortedGraphemes.src !== P) {
      sortedGraphemes = P.graphemes.slice().sort((a, b) => b.g.length - a.g.length);
      sortedGraphemes.src = P;
    }
    if (P.generic) return genericParts(word, P);
    const w = word.toLowerCase();
    const n = w.length;
    if (!/^[a-z']+$/.test(w)) return null;
    const vowel = ch => !!ch && 'aeiou'.indexOf(ch) !== -1;
    const vowelY = ch => !!ch && 'aeiouy'.indexOf(ch) !== -1;

    // E קסם: תנועה + עיצור + e בסוף (cake, time, these)
    let magicIdx = -1;
    if (n >= 3 && w[n - 1] === 'e' && !vowelY(w[n - 2]) && vowel(w[n - 3]) && !(n >= 4 && vowel(w[n - 4]))) magicIdx = n - 3;

    const parts = [];
    const push = (len, s, note) => {
      parts.push({ g: word.substr(i, len), s, n: note || '', start: i, end: i + len });
      i += len;
    };
    let i = 0;
    while (i < n) {
      const ch = w[i], next = w[i + 1] || '';
      // e שקטה בסוף
      if (i === n - 1 && ch === 'e' && n > 2 && !vowelY(w[i - 1])) {
        push(1, '(שקטה)', magicIdx >= 0 ? 'E קסם: לא נשמעת, אבל הופכת את התנועה שלפניה לארוכה ("אומרת את השם שלה")' : 'e בסוף מילה לא נשמעת');
        continue;
      }
      // le בסוף אחרי עיצור: people, table
      if (i === n - 2 && w.slice(i) === 'le' && i > 0 && !vowelY(w[i - 1])) {
        push(2, 'ל', 'le בסוף מילה נשמע רק "ל" (people, table, little)');
        continue;
      }
      let matched = false;
      for (const gr of sortedGraphemes) {
        const L = gr.g.length;
        if (L < 2 || w.substr(i, L) !== gr.g) continue;
        if (gr.pos === 'start' && i !== 0) continue;
        if (gr.pos === 'end' && i + L !== n) continue;
        const after = w[i + L] || '';
        if (/^(ar|or|er|ir|ur)$/.test(gr.g) && (vowelY(after) || after === 'r')) continue;
        if (gr.g === 'ng' && /[eiy]/.test(after)) continue;
        if (gr.g === 'ue' && i + L !== n) continue;
        if (gr.g === 'ow' && vowel(after)) continue;
        push(L, gr.s, gr.n);
        matched = true;
        break;
      }
      if (matched) continue;
      // אות בודדת לפי הקשר
      if (ch === 'c') { /[eiy]/.test(next) ? push(1, 'ס', 'c לפני e, i או y נשמעת "ס"') : push(1, 'ק', 'c לפני כל אות אחרת נשמעת "ק"'); continue; }
      if (ch === 'g') { /[eiy]/.test(next) ? push(1, 'ג׳ / ג', 'g לפני e, i או y לרוב נשמעת "ג׳"') : push(1, 'ג', ''); continue; }
      if (ch === 'y') {
        if (i === 0) push(1, 'י', '');
        else if (i === n - 1) push(1, n <= 3 ? 'אַיי' : 'אִי', 'y בסוף מילה: במילה קצרה "אַיי" (my), בארוכה "אִי" (happy)');
        else push(1, 'אִ / אַיי', 'y באמצע מילה מתנהגת כמו i');
        continue;
      }
      if (ch === 's' && i > 0 && vowelY(w[i - 1]) && vowelY(next)) { push(1, 'ס / ז', 's בין שתי תנועות נשמעת לפעמים "ז" (music, busy)'); continue; }
      if (vowel(ch)) {
        if (i === magicIdx) push(1, P.longVowels[ch], `תנועה ארוכה ("אומרת את השם שלה") בגלל ה-e בסוף`);
        else push(1, P.letters[ch], '');
        continue;
      }
      push(1, P.letters[ch] || ch, '');
    }
    return parts;
  }

  // פירוק כללי (ספרדית, צרפתית): טבלת צירופים עם תנאים, מהארוך לקצר
  // כל צירוף: g, s, n, pos ('start'/'end'), before (ביטוי לאות שאחריו), notBefore, after (ביטוי לאות שלפניו)
  let genSorted = null;
  function genericParts(word, P) {
    if (!genSorted || genSorted.src !== P) {
      genSorted = P.graphemes.slice().sort((a, b) => b.g.length - a.g.length);
      genSorted.src = P;
    }
    const w = word.toLowerCase();
    const n = w.length;
    if (!/^[\p{L}']+$/u.test(w)) return null;
    const parts = [];
    let i = 0;
    while (i < n) {
      let hit = null;
      for (const gr of genSorted) {
        const L = gr.g.length;
        if (w.substr(i, L) !== gr.g) continue;
        if (gr.pos === 'start' && i !== 0) continue;
        if (gr.pos === 'end' && i + L !== n) continue;
        if (gr.pos === 'notEnd' && i + L === n) continue;
        const nx = w[i + L] || '';
        const pv = w[i - 1] || '';
        if (gr.before && !new RegExp('^(' + gr.before + ')').test(w.slice(i + L))) continue;
        if (gr.notBefore && nx && new RegExp('^(' + gr.notBefore + ')').test(w.slice(i + L))) continue;
        if (gr.after && !new RegExp('(' + gr.after + ')$').test(w.slice(0, i))) continue;
        if (gr.minLen && n < gr.minLen) continue;
        hit = gr; break;
      }
      if (hit) {
        parts.push({ g: word.substr(i, hit.g.length), s: hit.s, n: hit.n || '', start: i, end: i + hit.g.length });
        i += hit.g.length;
      } else {
        const ch = w[i];
        parts.push({ g: word.substr(i, 1), s: (P.letters && P.letters[ch]) || ch, n: '', start: i, end: i + 1 });
        i++;
      }
    }
    return parts;
  }

  // מסמן באילו חלקים המשתמש טעה, ומה הוא כתב בכל חלק
  function partsDiff(user, correct, parts) {
    const res = parts.map(p => Object.assign({}, p, { wrong: false, user: '' }));
    if (!user) return res;
    const ops = align(user.toLowerCase(), correct.toLowerCase());
    const partOf = j => {
      for (let k = 0; k < res.length; k++) if (j >= res[k].start && j < res[k].end) return k;
      return res.length - 1;
    };
    let j = 0;
    for (const o of ops) {
      if (o.t === 'eq') { res[partOf(j)].user += o.a; j++; }
      else if (o.t === 'sub') { const k = partOf(j); res[k].user += o.a; res[k].wrong = true; j++; }
      else if (o.t === 'swap') { const k = partOf(j); res[k].user += o.a; res[k].wrong = true; res[partOf(j + 1)].wrong = true; j += 2; }
      else if (o.t === 'missing') { res[partOf(j)].wrong = true; j++; }
      else { const k = partOf(Math.max(0, j - 1)); res[k].user += o.a; res[k].wrong = true; }
    }
    return res;
  }

  window.Engine = {
    normalizeText, stripAccents, align, distance, classify,
    markPositions, markAnswer, renderSyllables, tokenize, compareSentence, isCorrectWord, esc,
    soundParts, partsDiff
  };
})();
