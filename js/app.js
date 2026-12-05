// האפליקציה: ניווט בין מסכים וכל המודולים
(function () {
  const E = window.Engine;
  const S = window.Store;
  const esc = E.esc;

  const view = document.getElementById('view');
  const titleEl = document.getElementById('title');
  const backBtn = document.getElementById('backBtn');
  const topStats = document.getElementById('topStats');
  const sheet = document.getElementById('sheet');
  const sheetBackdrop = document.getElementById('sheetBackdrop');
  const toastEl = document.getElementById('toast');

  const LANGS = [
    { code: 'en', label: '🇬🇧 אנגלית' },
    { code: 'es', label: '🇪🇸 ספרדית' },
    { code: 'fr', label: '🇫🇷 צרפתית' }
  ];
  const LEVELS = { 1: 'בסיסית', 2: 'בינונית', 3: 'מתקדמת' };
  const TOPICS = { daily: 'יומיומי', work: 'עבודה', school: 'לימודים' };
  // צ'יפים של נושאים: רק נושאים שיש להם תוכן בשפה הנוכחית
  function topicChipsHtml(topic) {
    const have = new Set(LD().words.map(w => w.t).concat(LD().dictation.map(x => x.t)));
    return `<button class="chip ${topic === 'all' ? 'on' : ''}" data-v="all">הכול</button>` +
      Object.keys(TOPICS).filter(k => have.has(k)).map(k => `<button class="chip ${topic === k ? 'on' : ''}" data-v="${k}">${TOPICS[k]}</button>`).join('');
  }
  // רמה בפועל: בשפה שלומדים מאפס מתחילים מבסיסית ומתקדמים לפי המסלול
  // מסלול "מאפס" באנגלית: נבחר לפי פרופיל (מבחן הרמה ממליץ, או בחירה ידנית)
  function isZero() { return !!(LD().zero && S.lang().zero); }
  function isBeginner() { return !!LD().beginner || isZero(); }
  function begText(k) { return isZero() ? LD().zero[k] : LD()[k]; }
  // רמה לכל שפה בנפרד (נקבעת במבחן הרמה); אם עוד לא נקבעה – ההגדרה הכללית
  function getLevel() { return S.lang().level || S.settings().level; }
  function setLevel(v) { S.lang().level = v; S.setSetting('level', v); S.save(); }
  // מאגרים לפי מסלול: פריטי "מאפס" (z) מופיעים רק במסלול מאפס
  function wordsPool() { const z = isZero(); return LD().words.filter(w => !w.z || z); }
  function dictPool() { const z = isZero(); return LD().dictation.filter(x => z ? (x.z || x.lvl > 1) : !x.z); }
  function effLevel() {
    const lvl = getLevel();
    if (!isBeginner()) return lvl;
    const st = (S.lang().lessons) || {};
    const done = lessons().filter(l => st[l.id] && st[l.id].done).length;
    return Math.min(lvl, 1 + Math.floor(done / 4));
  }

  // ---------- סרגל אותיות מיוחדות (á é ñ ç...) למחשב ----------
  let lastInput = null;
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('input[type=text], textarea')) lastInput = e.target; });
  function accentBarHtml() {
    const a = LD().accents;
    if (!a || !a.length) return '';
    return `<div class="accent-bar" title="אותיות מיוחדות">${a.map(c => `<button type="button" class="acc" data-c="${c}">${c}</button>`).join('')}</div>`;
  }
  document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('.accent-bar .acc')) e.preventDefault(); });
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.accent-bar .acc');
    if (!b) return;
    const card = b.closest('.card') || document;
    const inp = (lastInput && card.contains(lastInput)) ? lastInput : card.querySelector('input[type=text], textarea');
    if (!inp || inp.readOnly) return;
    const st = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
    const en = inp.selectionEnd != null ? inp.selectionEnd : st;
    inp.value = inp.value.slice(0, st) + b.dataset.c + inp.value.slice(en);
    inp.focus();
    inp.setSelectionRange(st + b.dataset.c.length, st + b.dataset.c.length);
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  });

  // ---------- עזרים ----------
  function LD() { return window.LANG_DATA[S.settings().lang] || window.LANG_DATA.en; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function wordInfo(word) {
    const lw = word.toLowerCase();
    return LD().words.find(x => x.w.toLowerCase() === lw) || null;
  }
  function ruleById(id) { return LD().rules.find(r => r.id === id) || null; }
  function patternInfo(p) { return LD().patterns[p] || LD().patterns.other; }
  function patternName(key) {
    if (LD().patterns[key]) return LD().patterns[key].name;
    const r = ruleById(key);
    return r ? r.title : key;
  }
  function patternRule(key) {
    if (LD().patterns[key]) return LD().patterns[key].rule;
    return ruleById(key) ? key : null;
  }

  let toastTimer = null;
  function toast(msg) {
    toastEl.innerHTML = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }

  function openSheet(html) {
    sheet.innerHTML = html;
    sheet.hidden = false;
    sheetBackdrop.hidden = false;
  }
  function closeSheet() {
    sheet.hidden = true;
    sheetBackdrop.hidden = true;
  }
  sheetBackdrop.addEventListener('click', closeSheet);

  function points(n) {
    if (n <= 0) return;
    S.addPoints(n);
    updateTop();
    toast(`<span class="points-pop">+${n}</span> נקודות`);
  }

  // ---------- הקראה ----------
  let voices = [];
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice(langCode) {
    const exact = voices.filter(v => v.lang && v.lang.replace('_', '-').toLowerCase() === langCode.toLowerCase());
    const prefix = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(langCode.slice(0, 2)));
    const pool = exact.length ? exact : prefix;
    return pool.find(v => /natural|google|online|siri|samantha|aria|jenny/i.test(v.name)) || pool[0] || null;
  }
  function speak(text, slow, onEnd) {
    if (!window.speechSynthesis) { toast('הדפדפן הזה לא תומך בהקראה'); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LD().ttsLang;
    const v = pickVoice(LD().ttsLang);
    if (v) u.voice = v;
    const rate = S.settings().rate || 0.9;
    u.rate = slow ? Math.max(0.4, rate * 0.6) : rate;
    if (onEnd) u.onend = onEnd;
    speechSynthesis.speak(u);
  }
  function stopSpeaking() { if (window.speechSynthesis) speechSynthesis.cancel(); }

  // ---------- סרגל עליון ----------
  function setTitle(t, showBack) {
    titleEl.textContent = t;
    backBtn.hidden = !showBack;
  }
  backBtn.addEventListener('click', () => {
    stopSpeaking();
    if (history.length > 1) history.back(); else location.hash = '#home';
  });
  function updateTop() {
    if (!S.profile()) { topStats.innerHTML = ''; return; }
    const L = S.lang();
    topStats.innerHTML = `<span>🔥 ${S.currentStreak()}</span><span>⭐ ${L.points}</span>`;
  }

  // ---------- ניווט ----------
  const routes = {
    home: renderHome,
    profiles: renderProfiles,
    course: renderCourse,
    lesson: renderLesson,
    lessonrun: renderLessonRun,
    lessontest: renderLessonTest,
    speak: renderSpeak,
    daily: renderDaily,
    placement: renderPlacement,
    method: renderMethod,
    speaklesson: renderSpeakLesson,
    write: renderWrite,
    dictation: renderDictation,
    cards: renderCards,
    rules: renderRules,
    rule: renderRule,
    quiz: renderQuiz,
    practice: renderPracticePattern,
    drill: renderRuleDrill,
    reading: renderReadingList,
    read: renderRead,
    map: renderMap,
    settings: renderSettings,
    board: renderBoard
  };

  function router() {
    stopSpeaking();
    closeSheet();
    const hash = location.hash.replace(/^#/, '') || 'home';
    const [name, ...rest] = hash.split('/');
    if (!S.profile() && name !== 'profiles') { location.hash = '#profiles'; return; }
    const fn = routes[name] || renderHome;
    view.innerHTML = '';
    window.scrollTo(0, 0);
    fn(...rest.map(decodeURIComponent));
    updateTop();
  }
  window.addEventListener('hashchange', router);

  // ===================================================================
  // פרופילים
  // ===================================================================
  function renderProfiles() {
    const st = S.state;
    setTitle('מי מתרגל?', st.profiles.length > 0);
    if (!st.profiles.length) {
      view.innerHTML = `
        <div class="card center">
          <div style="font-size:54px">✍️</div>
          <h2>ברוכים הבאים ל"כותבים נכון"</h2>
          <p class="muted">אפליקציה שמלמדת <b>איך</b> לכתוב נכון: מזהה את סוג השגיאה, מסבירה את הכלל, ומתרגלת עד שזה נכנס לראש.</p>
        </div>
        <div class="card">
          <h3>איך קוראים לך?</h3>
          <input type="text" id="pname" placeholder="השם שלך" maxlength="20">
          <div style="height:12px"></div>
          <button class="btn-wide" id="pcreate">יאללה, מתחילים</button>
        </div>`;
    } else {
      view.innerHTML = `
        <div class="card">
          <h2>בחר פרופיל</h2>
          <div class="profile-pick">
            ${st.profiles.map(p => `
              <button data-id="${p.id}" class="${p.id === st.current ? 'on' : ''}">
                <span class="avatar">${p.emoji}</span>${esc(p.name)}
              </button>`).join('')}
          </div>
        </div>
        <div class="card">
          <h3>הוספת פרופיל (למשל לילדים)</h3>
          <div class="row">
            <input type="text" id="pname" placeholder="שם" maxlength="20" style="flex:1">
            <button id="pcreate">הוסף</button>
          </div>
          <p class="muted small">לכל פרופיל יש שגיאות, כרטיסיות ונקודות משלו.</p>
        </div>
        <div class="card">
          <h3>מחיקת פרופיל</h3>
          <div class="chips">
            ${st.profiles.map(p => `<button class="chip" data-del="${p.id}">🗑️ ${esc(p.name)}</button>`).join('')}
          </div>
        </div>`;
      view.querySelectorAll('[data-id]').forEach(b => b.addEventListener('click', () => {
        S.selectProfile(b.dataset.id);
        location.hash = '#home';
      }));
      view.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
        const p = st.profiles.find(x => x.id === b.dataset.del);
        if (confirm(`למחוק את הפרופיל של ${p.name}? כל ההתקדמות שלו תימחק.`)) {
          S.removeProfile(p.id);
          router();
        }
      }));
    }
    const input = view.querySelector('#pname');
    const create = () => {
      const name = input.value.trim();
      if (!name) { input.focus(); return; }
      S.addProfile(name);
      location.hash = '#home';
    };
    view.querySelector('#pcreate').addEventListener('click', create);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') create(); });
  }

  // ===================================================================
  // בית
  // ===================================================================
  function renderHome() {
    const p = S.profile();
    const set = S.settings();
    const L = S.lang();
    setTitle('כותבים נכון', false);
    const due = S.dueCards().length;
    const goal = set.goal || 50;
    const pct = Math.min(100, Math.round(L.todayPoints / goal * 100));

    // המלצה: כרטיסיות לחזרה, או הדפוס שבו טועים הכי הרבה
    let reco = '';
    const dailyDoneToday = L.dailyDone === S.today();
    const anyLesson = Object.keys(L.lessons || {}).length > 0;
    const topPattern = Object.entries(L.patterns).sort((a, b) => (b[1].errors - b[1].fixed) - (a[1].errors - a[1].fixed))[0];
    if (isBeginner() && !anyLesson) {
      const fl = lessons()[0];
      reco = `<div class="card reco"><h3>${LD().flag} מתחילים ${esc(LD().nameHe)} מאפס</h3><p class="muted">${esc(begText('welcome') || '')}</p><button data-go="#lesson/${fl.id}">לשיעור הראשון: ${esc(fl.title)}</button> <a href="#placement" style="color:#fff;margin-inline-start:10px">כבר יודע קצת? מבחן רמה</a></div>`;
    } else if (!L.placed && !anyLesson) {
      reco = `<div class="card reco"><h3>🧭 בוא נמצא את הרמה שלך</h3><p class="muted">מבחן רמה קצר (5-7 דקות): הבנת מילים והכתבה. לפי התוצאה כל התרגילים יותאמו לך. לא יודע ${esc(LD().nameHe)} בכלל? יש גם מסלול מאפס.</p><button data-go="#placement">למבחן הרמה</button> <a href="#" id="zeroLink" style="color:#fff;margin-inline-start:10px">אני מתחיל מאפס</a></div>`;
    } else if (!dailyDoneToday) {
      reco = `<div class="card reco"><h3>▶ השיעור היומי (כ-15 דקות)</h3><p class="muted">חזרה, לימוד חדש, קריאה בקול והכתבה, בסדר שהכי עוזר לזכור.</p><button data-go="#daily">התחל את השיעור היומי</button></div>`;
    } else if (due > 0) {
      reco = `<div class="card reco"><h3>🔁 יש לך ${due} מילים לחזרה</h3><p class="muted">מילים שטעית בהן בעבר. חזרה עכשיו תקבע אותן בזיכרון.</p><button data-go="#cards">לחזרה</button></div>`;
    } else if (topPattern) {
      reco = `<div class="card reco"><h3>🎯 הדפוס שהכי מכשיל אותך: ${esc(patternName(topPattern[0]))}</h3><p class="muted">תרגול ממוקד יעזור לסגור את הפער.</p><button data-go="#practice/${encodeURIComponent(topPattern[0])}">לתרגול ממוקד</button></div>`;
    } else {
      const nl = nextLesson();
      reco = nl
        ? `<div class="card reco"><h3>🏫 השיעור הבא שלך: ${esc(nl.title)}</h3><p class="muted">לומדים איך כל צליל נכתב, צעד אחרי צעד, כמו בבית ספר.</p><button data-go="#lesson/${nl.id}">לשיעור</button></div>`
        : `<div class="card reco"><h3>👋 מה עכשיו?</h3><p class="muted">סיימת את המסלול! המשך בהכתבה ובכתיבה חופשית.</p><button data-go="#dictation">להכתבה</button></div>`;
    }

    view.innerHTML = `
      <div class="card">
        <div class="hello">
          <div class="avatar">${p.emoji}</div>
          <div class="spacer">
            <h2 style="margin:0">שלום ${esc(p.name)}</h2>
            <a href="#profiles" class="small">החלף פרופיל</a> <span class="small muted">· רמה: ${isZero() ? 'מאפס' : LEVELS[getLevel()]} (<a href="#placement">מבחן רמה</a>)</span>
          </div>
          <select id="langSel" style="width:auto">
            ${LANGS.map(l => `<option value="${l.code}" ${l.code === set.lang ? 'selected' : ''} ${window.LANG_DATA[l.code] ? '' : 'disabled'}>${l.label}</option>`).join('')}
          </select>
        </div>
        <div class="stats">
          <div class="stat"><b>🔥 ${S.currentStreak()}</b><span>ימים ברצף</span></div>
          <div class="stat"><b>⭐ ${L.points}</b><span>נקודות</span></div>
          <div class="stat"><b>📚 ${S.allCards().filter(c => c.mastered).length}</b><span>מילים שנכבשו</span></div>
        </div>
        <div style="margin-top:14px">
          <div class="row small"><span>היעד היומי</span><span class="spacer"></span><span class="muted">${L.todayPoints} / ${goal}</span></div>
          <div class="progress"><div style="width:${pct}%"></div></div>
          ${pct >= 100 ? '<p class="small" style="margin:6px 0 0">🎉 עמדת ביעד היומי!</p>' : ''}
        </div>
      </div>
      ${reco}
      <div class="tiles">
        <a class="tile" href="#course" style="grid-column:1/-1;background:linear-gradient(135deg,#fef3c7,#fde68a)"><div class="ic">🏫</div><b>מסלול לימוד – כמו בבית ספר</b><span>${courseProgressText()}</span></a>
        ${LD().board ? `<a class="tile" href="#board" style="grid-column:1/-1;background:linear-gradient(135deg,#dbeafe,#bfdbfe)"><div class="ic">🧑‍🏫</div><b>אנגלית ללוח – לעבודה</b><span>כותבים בביטחון בישיבה: ביטויים, מילים מקצועיות, סימולציית לוח</span></a>` : ''}
        <a class="tile" href="#dictation"><div class="ic">🎧</div><b>הכתבה</b><span>שומעים וכותבים</span></a>
        <a class="tile" href="#speak"><div class="ic">🎤</div><b>קריאה בקול</b><span>קוראים, והאפליקציה מתקנת</span></a>
        <a class="tile" href="#write"><div class="ic">📝</div><b>כתיבה חופשית</b><span>בדיקה והסבר</span></a>
        <a class="tile" href="#cards">${due ? `<span class="badge">${due}</span>` : ''}<div class="ic">🃏</div><b>המילים שלי</b><span>חזרה על שגיאות</span></a>
        <a class="tile" href="#rules"><div class="ic">📖</div><b>שיעורי כללים</b><span>איות ודקדוק</span></a>
        <a class="tile" href="#reading"><div class="ic">📰</div><b>קריאה</b><span>קטעים ושאלות</span></a>
        <a class="tile" href="#map"><div class="ic">🗺️</div><b>מפת השגיאות</b><span>איפה אני טועה</span></a>
        <a class="tile" href="#method"><div class="ic">🧠</div><b>על השיטה</b><span>איך לומדים כאן</span></a>
        <a class="tile" href="#settings"><div class="ic">⚙️</div><b>הגדרות</b><span>רמה, הקראה, גיבוי</span></a>
      </div>`;

    view.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { location.hash = b.dataset.go; }));
    const zl = view.querySelector('#zeroLink');
    if (zl) zl.addEventListener('click', e => { e.preventDefault(); startFromZero(); });
    view.querySelector('#langSel').addEventListener('change', e => {
      if (!window.LANG_DATA[e.target.value]) { toast('השפה הזו תתווסף בקרוב'); e.target.value = set.lang; return; }
      S.setSetting('lang', e.target.value);
      router();
    });
  }

  // ===================================================================
  // תרגול מילים (משותף להכתבה, כרטיסיות, כללים ומפה) עם רמזים מדורגים
  // ===================================================================
  // ---------- "תלמד אותי איך כותבים" ----------
  // מציג את המילה מפורקת לצלילים: אילו אותיות, איך נשמעות, ולמה. חלקים שבהם טעית מסומנים.
  function teachHtml(user, word, pattern) {
    const info = wordInfo(word) || lessonWordInfo(word) || {};
    const parts = E.soundParts(word, LD());
    const diff = parts ? E.partsDiff(user || '', word, parts) : null;
    const pinfo = pattern ? patternInfo(pattern) : null;
    const r = pinfo ? ruleById(pinfo.rule) : null;
    let html = `<div class="row"><h3 style="margin:0">📚 איך כותבים</h3><span class="spacer"></span><button class="btn-plain btn-sm" data-say="${esc(word)}">🔊</button><button class="btn-plain btn-sm" data-sayslow="${esc(word)}">🐢</button></div>`;
    html += `<div class="word-big">${user ? E.markAnswer(user, word) : esc(word)}</div>`;
    if (diff) {
      html += `<p class="small muted center" style="margin:4px 0">המילה מפורקת לצלילים. מתחת לכל חלק: איך הוא נשמע${user ? ', ובאדום: מה כתבת' : ''}.</p>`;
      html += `<div class="parts">${diff.map(p => `
        <div class="part ${p.wrong ? 'wrong' : ''}">
          <div class="pg">${esc(p.g)}</div>
          <div class="ps">${esc(p.s)}</div>
          ${p.wrong && user ? `<div class="pu">${p.user ? esc(p.user) : '∅'}</div>` : ''}
        </div>`).join('')}</div>`;
      const seen = new Set();
      const notes = diff.filter(p => p.n && (p.wrong || /שקטה|קסם|כפולה|נשמע/.test(p.n)))
        .filter(p => { if (seen.has(p.n)) return false; seen.add(p.n); return true; })
        .sort((a, b) => (b.wrong ? 1 : 0) - (a.wrong ? 1 : 0));
      if (notes.length) {
        html += `<ul class="part-notes">${notes.map(p => `<li class="${p.wrong ? 'hot' : ''}"><b class="ltr">${esc(p.g)}</b>: ${esc(p.n)}</li>`).join('')}</ul>`;
      }
    }
    if (info.syl) html += `<p class="small muted center" style="margin:8px 0 0">הברות:</p><div class="syl">${E.renderSyllables(info.syl)}</div>`;
    if (info.tip) html += `<p class="tip">💡 ${esc(info.tip)}</p>`;
    if (pinfo && pattern !== 'other') html += `<p><span class="pattern-tag">${esc(pinfo.name)}</span> ${esc(pinfo.hint)}</p>`;
    const lesson = lessonForWord(word, diff);
    const links = [];
    if (lesson) links.push(`<a href="#lesson/${lesson.id}" class="btn btn-plain btn-sm">🏫 ${esc(lesson.title)}</a>`);
    if (r && r.id !== 'r_method') links.push(`<a href="#rule/${r.id}" class="btn btn-plain btn-sm">📖 ${esc(r.title)}</a>`);
    if (links.length) html += `<div class="center">${links.join(' ')}</div>`;
    return html;
  }

  function bindSay(root) {
    root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
    root.querySelectorAll('[data-sayslow]').forEach(b => b.addEventListener('click', () => speak(b.dataset.sayslow, true)));
  }

  function phonicsLessons() { return (LD().phonics && LD().phonics.lessons) || []; }
  function lessons() { return isZero() ? LD().zero.lessons.concat(phonicsLessons()) : phonicsLessons(); }
  function lessonWordInfo(word) {
    const lw = word.toLowerCase();
    for (const l of lessons()) { const x = l.words.find(y => y.w.toLowerCase() === lw); if (x) return x; }
    return null;
  }
  // השיעור במסלול שמלמד את החלק שבו טעית
  function lessonForWord(word, diff) {
    const lw = word.toLowerCase();
    const direct = lessons().find(l => l.words.some(x => x.w.toLowerCase() === lw));
    if (direct) return direct;
    if (!diff) return null;
    const byId = id => lessons().find(ls => ls.id === id);
    // עדיפות: עיצורים וצירופים לפני תנועה בודדת (שאת רובה צריך פשוט לזכור)
    const wrongParts = diff.filter(p => p.wrong).sort((a, b) => (/^[aeiou]$/i.test(a.g) ? 1 : 0) - (/^[aeiou]$/i.test(b.g) ? 1 : 0));
    for (const p of wrongParts) {
      const g = p.g.toLowerCase();
      if ((g === 'c' || g === 'g') && /רכה|נשמעת "ס"|ג׳/.test(p.s + p.n)) return byId('p_soft_cg');
      if (g === 'e' && p === diff[diff.length - 1]) return byId('p_magic_e');
      if (/^(.)\1$/.test(g)) return byId('p_syllables');
      if (/^[aeiou]$/.test(g) && lw.length > 5) continue;
      const l = lessons().find(ls => (ls.focus || []).indexOf(g) !== -1);
      if (l) return l;
    }
    return null;
  }

  function startWordSession(items, opts) {
    opts = opts || {};
    let idx = 0;
    let attempt = 1;
    let stage = 'answer'; // answer | retype | done
    let firstWrongInput = null;
    let lastWrong = '';
    const results = [];
    let earned = 0;

    function current() { return items[idx]; }

    function draw() {
      const it = current();
      const info = wordInfo(it.word) || {};
      const he = it.he || info.he;
      const ctx = it.ctx;
      view.innerHTML = `
        <div class="session-top">
          <span class="small muted">${idx + 1} / ${items.length}</span>
          <div class="progress"><div style="width:${(idx / items.length) * 100}%"></div></div>
        </div>
        <div class="card">
          <p class="center muted small" style="margin:0">הקשב וכתוב את המילה</p>
          <div class="speak-row">
            <button class="speak-btn" id="say" aria-label="השמע">🔊</button>
            <button class="speak-btn slow" id="saySlow" aria-label="השמע לאט">🐢</button>
          </div>
          ${he ? `<div class="meaning">${esc(he)}</div>` : ''}
          ${ctx ? `<div class="ctx ltr muted">${esc(ctx)}</div>` : ''}
          <input type="text" id="ans" class="answer-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="type here">
          ${accentBarHtml()}
          <div style="height:12px"></div>
          <button class="btn-wide" id="check">בדוק</button>
          <div id="fb"></div>
        </div>`;
      const ans = view.querySelector('#ans');
      view.querySelector('#say').addEventListener('click', () => { speak(it.word); ans.focus(); });
      view.querySelector('#saySlow').addEventListener('click', () => { speak(it.word, true); ans.focus(); });
      view.querySelector('#check').addEventListener('click', onCheck);
      ans.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); onCheck(); } });
      setTimeout(() => { speak(it.word); ans.focus(); }, 250);
    }

    function fb(html) { view.querySelector('#fb').innerHTML = html; }

    function onCheck() {
      const it = current();
      const ans = view.querySelector('#ans');
      const val = E.normalizeText(ans.value);
      if (stage === 'done') { next(); return; }
      if (!val) { ans.focus(); return; }

      if (stage === 'retype') {
        if (E.isCorrectWord(val, it.word)) {
          fb(`<div class="feedback good"><h3>✅ מעולה, עכשיו זה מהזיכרון!</h3></div>`);
          stage = 'done';
          setNextButton();
        } else {
          fb(`<div class="feedback bad"><h3>עוד לא...</h3><div class="word-big">${E.markAnswer(val, it.word)}</div><p class="center small">הסתכל טוב, ונסה שוב לכתוב מהזיכרון.</p></div>`);
          ans.value = '';
          ans.focus();
        }
        return;
      }

      const info = wordInfo(it.word) || {};
      if (E.isCorrectWord(val, it.word)) {
        const pts = attempt === 1 ? 10 : attempt === 2 ? 5 : 2;
        earned += pts;
        points(pts);
        results.push({ word: it.word, attempt, ok: true });
        if (opts.cards) S.cardResult(it.word, attempt === 1);
        fb(`<div class="feedback good">
            <h3>✅ נכון${attempt === 1 ? '!' : ' (בניסיון ' + attempt + ')'}</h3>
            ${info.syl ? `<div class="syl">${E.renderSyllables(info.syl)}</div>` : ''}
            ${info.tip ? `<p class="tip">💡 ${esc(info.tip)}</p>` : ''}
          </div>`);
        stage = 'done';
        setNextButton();
        return;
      }

      // תשובה שגויה
      const pattern = E.classify(val, it.word, LD()) || 'other';
      const pinfo = patternInfo(pattern);
      lastWrong = val;
      if (opts.test) {
        S.recordError(it.word, val, pattern, { he: it.he || info.he });
        results.push({ word: it.word, attempt: 4, ok: false });
        fb(`<div class="feedback info"><p class="center" style="margin:0">לא נורא, זה בדיוק מה שהמבחן מחפש. הנכון:</p><div class="word-big">${E.markAnswer(val, it.word)}</div></div>`);
        stage = 'done';
        setNextButton();
        return;
      }
      if (attempt === 1) {
        firstWrongInput = val;
        S.recordError(it.word, val, pattern, { he: it.he || info.he, ctx: it.ctx });
        if (opts.cards) S.cardResult(it.word, false);
        fb(`<div class="feedback bad">
            <h3>❌ לא בדיוק</h3>
            <div class="word-big">${E.markPositions(val, it.word)}</div>
            <p class="center small muted">האותיות באדום שגויות. <b>_</b> = חסרה אות. קו חוצה = אות מיותרת.</p>
            <div class="row">
              <button class="btn-ghost" style="flex:1" id="hintBtn">💡 רמז, ואנסה שוב</button>
              <button style="flex:1" id="teachBtn">📚 תלמד אותי איך כותבים</button>
            </div>
          </div>`);
        attempt = 2;
        view.querySelector('#teachBtn').addEventListener('click', () => teach(pattern));
        view.querySelector('#hintBtn').addEventListener('click', () => {
          const sylCount = info.syl ? info.syl.split('·').length : null;
          fb(`<div class="feedback warn">
              <h3>💡 רמז</h3>
              <div class="word-big">${E.markPositions(val, it.word)}</div>
              <p><span class="pattern-tag">${esc(pinfo.name)}</span></p>
              <p>${esc(pinfo.hint)}</p>
              ${sylCount > 1 ? `<p class="small muted">למילה יש ${sylCount} הברות. אמור כל אחת לאט.</p>` : ''}
              <p class="small muted">${it.word.length} אותיות, מתחילה ב-<b class="ltr">${esc(it.word[0])}</b></p>
            </div>`);
          ans.select();
        });
      } else {
        teach(pattern);
      }
    }

    // "תלמד אותי": פירוק לצלילים, הסבר, ואז כתיבה מהזיכרון
    function teach(pattern) {
      const it = current();
      const ans = view.querySelector('#ans');
      if (!results.find(r => r.word === it.word)) results.push({ word: it.word, attempt: 4, ok: false });
      fb(`<div class="feedback info">
          ${teachHtml(lastWrong, it.word, pattern)}
          <p class="center"><b>עכשיו: אמור את המילה בקול, חלק אחרי חלק, ולחץ "הסתר".</b> אחר כך תכתוב אותה מהזיכרון, ותגיד כל צליל בקול בזמן שאתה מקליד אותו.</p>
          <button class="btn-wide" id="hideAns">🙈 הסתר וכתוב מהזיכרון</button>
        </div>`);
      bindSay(view.querySelector('#fb'));
      view.querySelector('#hideAns').addEventListener('click', () => {
        stage = 'retype';
        fb(`<div class="feedback info"><p class="center" style="margin:0">כתוב את המילה מהזיכרון 👆</p></div>`);
        ans.readOnly = false;
        ans.value = '';
        ans.focus();
      });
      view.querySelector('#check').textContent = 'בדוק';
    }

    function setNextButton() {
      const btn = view.querySelector('#check');
      btn.textContent = idx + 1 < items.length ? 'הבא ←' : 'סיום';
      btn.classList.add('btn-good');
      view.querySelector('#ans').readOnly = true;
      btn.focus();
    }

    function next() {
      idx++;
      attempt = 1;
      stage = 'answer';
      firstWrongInput = null;
      if (idx >= items.length) { finish(); return; }
      draw();
    }

    function finish() {
      if (opts.onFinish) { opts.onFinish(results, earned); return; }
      const first = results.filter(r => r.ok && r.attempt === 1).length;
      const missed = results.filter(r => !(r.ok && r.attempt === 1));
      S.logActivity(opts.kind || 'words', { total: items.length, first });
      view.innerHTML = `
        <div class="card center">
          <div style="font-size:54px">${first === items.length ? '🏆' : first >= items.length / 2 ? '💪' : '🌱'}</div>
          <h2>סיימת!</h2>
          <p>${first} מתוך ${items.length} נכון בניסיון הראשון · <span class="points-pop">+${earned}</span> נקודות</p>
        </div>
        ${missed.length ? `<div class="card"><h3>מילים לחזרה</h3><p class="muted small">הן נשמרו ב"המילים שלי" ויחזרו לתרגול.</p>
          <div class="chips">${missed.map(r => `<span class="chip ltr">${esc(r.word)}</span>`).join('')}</div></div>` : ''}
        <div class="row">
          <button class="btn-ghost" style="flex:1" id="again">שוב</button>
          <button style="flex:1" id="homeBtn">לבית</button>
        </div>`;
      view.querySelector('#homeBtn').addEventListener('click', () => { location.hash = '#home'; });
      view.querySelector('#again').addEventListener('click', () => { if (opts.again) opts.again(); else router(); });
    }

    if (!items.length) {
      view.innerHTML = `<div class="card center"><p>אין מילים לתרגול כרגע.</p><a class="btn" href="#home">לבית</a></div>`;
      return;
    }
    draw();
  }


  // ===================================================================
  // מסלול לימוד (Phonics) – כמו בבית ספר
  // ===================================================================
  function lessonState() {
    const L = S.lang();
    if (!L.lessons) L.lessons = {};
    return L.lessons;
  }
  function nextLesson() {
    const st = lessonState();
    return lessons().find(l => !(st[l.id] && st[l.id].done)) || null;
  }
  function courseProgressText() {
    const all = lessons();
    if (!all.length) return '';
    const done = all.filter(l => lessonState()[l.id] && lessonState()[l.id].done).length;
    return done ? `${done} מתוך ${all.length} שלבים הושלמו` : 'מתחילים מהבסיס: איך כל צליל נכתב';
  }

  function renderCourse() {
    setTitle('מסלול לימוד', true);
    const st = lessonState();
    const nl = nextLesson();
    const spelling = LD().rules.filter(r => r.group === 'spelling' && r.id !== 'r_method');
    view.innerHTML = `
      <div class="card">
        <h2>🏫 מסלול לימוד ${LD().flag}</h2>
        ${begText('courseIntro') ? `<p class="muted" style="margin:0">${begText('courseIntro')}</p>` : `<p class="muted" style="margin:0">כאן לומדים את מה שלומדים בבית ספר: <b>איך כל צליל ב${LD().nameHe} נכתב באותיות</b>. בכל שלב יש הסבר קצר, טבלת צלילים, ותרגול בשלושה חלקים: שמע ובחר, השלם את הצליל, הכתבה.</p>`}
        <p class="small muted">יודע כבר שלב מסוים? בכל שיעור יש "מבחן קצר". מי שעובר אותו מדלג לשלב הבא. אפשר גם לעשות <a href="#placement">מבחן רמה</a> לכל המסלול.</p>
        ${LD().zero ? `<p class="small" style="margin-bottom:0">🌱 מסלול מאפס: <b>${isZero() ? 'פעיל' : 'כבוי'}</b> · <a href="#" id="zeroToggle">${isZero() ? 'עבור למסלול הרגיל' : 'הפעל (למי שלא יודע אנגלית בכלל)'}</a></p>` : ''}
      </div>
      <h3>חלק א: ${isBeginner() ? 'צלילים, מילים ומשפטים ראשונים' : 'הצלילים והאותיות'}</h3>
      ${lessons().map(l => {
        const x = st[l.id];
        const isNext = nl && nl.id === l.id;
        const sep = isZero() && l === phonicsLessons()[0] ? `<p class="small muted" style="margin:14px 4px 6px">⬇ אחרי המילים הראשונות: לומדים איך כל צליל נכתב</p>` : '';
        return sep + `<a class="list-item" href="#lesson/${l.id}" ${isNext ? 'style="outline:3px solid var(--primary)"' : ''}>
          <span class="ic">${x && x.done ? '✅' : l.icon}</span>
          <span class="grow"><b>${esc(l.title)}</b>${isNext ? '<br><span class="small" style="color:var(--primary)">◀ השלב הבא שלך</span>' : ''}</span>
          ${x && x.best != null ? `<span class="small muted">${x.best}%</span>` : ''}<span class="muted">‹</span></a>`;
      }).join('')}
      <h3>חלק ב: כללי איות מתקדמים</h3>
      ${spelling.map(r => `<a class="list-item" href="#rule/${r.id}"><span class="ic">${r.icon}</span><span class="grow"><b>${esc(r.title)}</b></span><span class="muted">‹</span></a>`).join('')}
      <h3>חלק ג: דקדוק</h3>
      ${LD().rules.filter(r => r.group === 'grammar').map(r => `<a class="list-item" href="#rule/${r.id}"><span class="ic">${r.icon}</span><span class="grow"><b>${esc(r.title)}</b></span><span class="muted">‹</span></a>`).join('')}`;
    const zt = view.querySelector('#zeroToggle');
    if (zt) zt.addEventListener('click', e => {
      e.preventDefault();
      const L = S.lang();
      L.zero = !L.zero;
      if (L.zero) setLevel(1); else S.save();
      toast(L.zero ? 'המסלול מאפס הופעל' : 'עברת למסלול הרגיל');
      renderCourse();
    });
  }

  function renderLesson(id) {
    const l = lessons().find(x => x.id === id);
    if (!l) { location.hash = '#course'; return; }
    setTitle(l.title, true);
    const st = lessonState()[id];
    const idx = lessons().indexOf(l);
    const nextL = lessons()[idx + 1];
    view.innerHTML = `
      <div class="card">
        <h2>${l.icon} ${esc(l.title)}</h2>
        <div class="rule-body">${l.body}</div>
      </div>
      ${l.sounds && l.sounds.length ? `<div class="card"><h3>🔊 טבלת צלילים</h3>
        <table class="snd-table">
          <tr><th>אותיות</th><th>נשמע</th><th>דוגמאות</th></tr>
          ${l.sounds.map(([g, he, ex]) => `<tr><td class="ltr"><b style="font-size:20px">${esc(g)}</b></td><td>${esc(he)}</td>
            <td class="ltr">${ex.split(',').map(w => w.trim()).map(w => `<button class="chip" data-say="${esc(w.replace(/·/g, ''))}">${esc(w)} 🔊</button>`).join(' ')}</td></tr>`).join('')}
        </table></div>` : ''}
      <div class="card"><h3>מילים בשיעור</h3>
        <div class="chips">${l.words.map(w => `<button class="chip ltr" data-say="${esc(w.w)}">${esc(w.w)} <span class="muted small">${esc(w.he)}</span></button>`).join('')}</div>
      </div>
      ${st && st.done ? `<div class="feedback good" style="margin-bottom:14px">✅ השלב הושלם (${st.best}%). אפשר לתרגל שוב או להמשיך.</div>` : ''}
      <div class="row">
        <a class="btn" style="flex:2" href="#lessonrun/${l.id}">✍️ התחל תרגול</a>
        <a class="btn btn-ghost" style="flex:1" href="#lessontest/${l.id}">⚡ כבר יודע? מבחן קצר</a>
      </div>
      <div style="height:10px"></div>
      <a class="btn btn-ghost btn-wide" href="#speaklesson/${l.id}">🎤 קרא בקול את מילות השיעור</a>
      ${nextL ? `<p class="center"><a href="#lesson/${nextL.id}">לשלב הבא: ${esc(nextL.title)} ←</a></p>` : ''}`;
    bindSay(view);
  }

  function finishLesson(l, pct, earned, extraHtml, onDone) {
    const st = lessonState();
    const prev = st[l.id] || {};
    const passed = pct >= 70;
    st[l.id] = { best: Math.max(prev.best || 0, pct), done: prev.done || passed, t: Date.now() };
    S.save();
    S.logActivity('lesson', { id: l.id, pct });
    const nextL = lessons()[lessons().indexOf(l) + 1];
    if (passed && !prev.done) points(20);
    view.innerHTML = `
      <div class="card center">
        <div style="font-size:54px">${pct >= 90 ? '🏆' : passed ? '🎉' : '🌱'}</div>
        <h2>${pct}%</h2>
        <p>${passed ? 'עברת את השלב!' : 'כמעט. כדאי לקרוא שוב את ההסבר ולתרגל עוד פעם (צריך 70%).'} ${earned ? `· <span class="points-pop">+${earned}</span> נקודות` : ''}</p>
      </div>
      ${extraHtml || ''}
      <div class="row">
        <a class="btn btn-ghost" style="flex:1" href="#lesson/${l.id}">חזרה להסבר</a>
        ${onDone ? `<button style="flex:1" id="cont">המשך ←</button>` : passed && nextL ? `<a class="btn" style="flex:1" href="#lesson/${nextL.id}">לשלב הבא ←</a>` : `<button style="flex:1" id="retry">תרגל שוב</button>`}
      </div>`;
    const rt = view.querySelector('#retry');
    if (rt) rt.addEventListener('click', () => renderLessonRun(l.id));
    const ct = view.querySelector('#cont');
    if (ct) ct.addEventListener('click', onDone);
  }

  // יוצר כתיבים שגויים "סבירים" לבחירה
  function distractorsFor(l, wd) {
    if (wd.d) return wd.d.slice(0, 2);
    const w = wd.w;
    const out = [];
    const g = wd.g;
    if (g && l.alts && l.alts[g]) {
      const idx = w.toLowerCase().indexOf(g);
      if (idx !== -1) l.alts[g].forEach(a => out.push(w.slice(0, idx) + a + w.slice(idx + g.length)));
    }
    if (out.length < 2 && /(.)\1/.test(w)) out.push(w.replace(/(.)\1/, '$1'));
    if (out.length < 2) out.push(w.replace(/[aeiou]/, v => ({ a: 'e', e: 'i', i: 'e', o: 'a', u: 'o' }[v])));
    return Array.from(new Set(out.filter(x => x.toLowerCase() !== w.toLowerCase()))).slice(0, 2);
  }

  function graphemeNote(g) {
    const P = LD().phonics;
    const x = P && P.graphemes.find(y => y.g === g);
    return x ? x.n : '';
  }

  function renderLessonRun(id, onDone) {
    const l = lessons().find(x => x.id === id);
    if (!l) { location.hash = '#course'; return; }
    if (!onDone) setTitle('תרגול: ' + l.title, true);
    let score = 0, total = 0, earned = 0;
    const wordsA = shuffle(l.words).slice(0, 6);
    const fillable = l.focus ? l.words.filter(w => w.g && w.w.toLowerCase().indexOf(w.g) !== -1 && l.alts && l.alts[w.g]) : [];
    const wordsB = shuffle(fillable).slice(0, 6);
    const wordsC = shuffle(l.words).slice(0, 6);
    const stages = [{ name: 'שמע ובחר', items: wordsA, kind: 'choose' }];
    if (wordsB.length >= 3) stages.push({ name: 'השלם את הצליל', items: wordsB, kind: 'fill' });
    stages.push({ name: 'הכתבה', items: wordsC, kind: 'dictate' });
    let si = 0, qi = 0;

    function header() {
      const st = stages[si];
      return `<div class="session-top"><span class="small muted">חלק ${si + 1}/${stages.length}: ${st.name} · ${qi + 1}/${st.items.length}</span>
        <div class="progress"><div style="width:${((si + qi / st.items.length) / stages.length) * 100}%"></div></div></div>`;
    }

    function nextQ() {
      qi++;
      if (qi >= stages[si].items.length) { si++; qi = 0; }
      if (si >= stages.length) {
        finishLesson(l, total ? Math.round(score / total * 100) : 0, earned, '', onDone);
        return;
      }
      draw();
    }

    function draw() {
      const st = stages[si];
      if (st.kind === 'dictate') {
        // הכתבה: משתמשים בתרגול המילים הרגיל (עם "תלמד אותי")
        startWordSession(st.items.map(w => ({ word: w.w, he: w.he })), {
          kind: 'lesson:' + l.id,
          onFinish: (results, e) => {
            earned += e;
            results.forEach(r => { total++; if (r.ok && r.attempt === 1) score++; });
            si++; qi = 0;
            if (si >= stages.length) finishLesson(l, total ? Math.round(score / total * 100) : 0, earned, '', onDone);
            else draw();
          }
        });
        const top = view.querySelector('.session-top .small');
        if (top) top.textContent = `חלק ${si + 1}/${stages.length}: הכתבה · ` + top.textContent;
        return;
      }
      const wd = st.items[qi];
      let opts, prompt;
      if (st.kind === 'choose') {
        opts = shuffle([wd.w].concat(distractorsFor(l, wd)));
        prompt = `<p class="center muted small" style="margin:0">שמע ובחר את הכתיב הנכון</p>`;
      } else {
        const idx = wd.w.toLowerCase().indexOf(wd.g);
        const gapWord = `${esc(wd.w.slice(0, idx))}<span class="gap">?</span>${esc(wd.w.slice(idx + wd.g.length))}`;
        opts = shuffle(Array.from(new Set([wd.g].concat(l.alts[wd.g]))));
        prompt = `<p class="center muted small" style="margin:0">איזה צירוף אותיות חסר?</p><div class="word-big">${gapWord}</div>`;
      }
      view.innerHTML = `${header()}
        <div class="card">
          ${prompt}
          <div class="speak-row"><button class="speak-btn" id="say">🔊</button><button class="speak-btn slow" id="saySlow">🐢</button></div>
          <div class="meaning">${esc(wd.he || '')}</div>
          <div class="options">${opts.map(o => `<button class="opt ${st.kind === 'fill' ? 'opt-big' : ''}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
          <div id="fb"></div>
        </div>`;
      view.querySelector('#say').addEventListener('click', () => speak(wd.w));
      view.querySelector('#saySlow').addEventListener('click', () => speak(wd.w, true));
      setTimeout(() => speak(wd.w), 250);
      let answered = false;
      view.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        total++;
        const correct = st.kind === 'choose' ? wd.w : wd.g;
        const ok = b.dataset.o === correct;
        view.querySelectorAll('.opt').forEach(x => { if (x.dataset.o === correct) x.classList.add('right'); });
        let fbHtml;
        if (ok) {
          score++; earned += 3; points(3);
          const note = st.kind === 'fill' ? graphemeNote(wd.g) : '';
          fbHtml = `<div class="feedback good"><h3>✅ נכון!</h3><div class="word-big">${esc(wd.w)}</div>${note ? `<p class="center">${esc(note)}</p>` : ''}</div>`;
        } else {
          b.classList.add('wrong');
          const chosenWord = st.kind === 'choose' ? b.dataset.o : (() => { const i2 = wd.w.toLowerCase().indexOf(wd.g); return wd.w.slice(0, i2) + b.dataset.o + wd.w.slice(i2 + wd.g.length); })();
          S.recordError(wd.w, chosenWord, E.classify(chosenWord, wd.w, LD()) || 'other', { he: wd.he });
          fbHtml = `<div class="feedback info">${teachHtml(chosenWord, wd.w, null)}</div>`;
        }
        view.querySelector('#fb').innerHTML = fbHtml + `<div style="height:10px"></div><button class="btn-wide btn-good" id="nx">הבא ←</button>`;
        bindSay(view.querySelector('#fb'));
        view.querySelector('#nx').addEventListener('click', nextQ);
        view.querySelector('#nx').focus();
      }));
    }
    draw();
  }

  // מבחן קצר: 6 מילים בהכתבה. כולן נכונות בניסיון ראשון = השלב עובר
  function renderLessonTest(id) {
    const l = lessons().find(x => x.id === id);
    if (!l) { location.hash = '#course'; return; }
    setTitle('מבחן קצר: ' + l.title, true);
    const items = shuffle(l.words).slice(0, 6).map(w => ({ word: w.w, he: w.he }));
    startWordSession(items, {
      kind: 'lessontest:' + id,
      onFinish: (results, e) => {
        const first = results.filter(r => r.ok && r.attempt === 1).length;
        const pct = Math.round(first / items.length * 100);
        finishLesson(l, pct, e, pct >= 70 ? '' : `<div class="card"><p style="margin:0">כדאי לעבור על השיעור ולתרגל אותו. המילים שטעית בהן נשמרו לחזרה.</p></div>`);
      }
    });
  }



  // ===================================================================
  // מבחן רמה (מבחן מיקום): הבנת מילים + הכתבה. קובע רמה (1-3) לשפה,
  // מסמן שלבים שכבר יושבים, ובאנגלית ממליץ על "מסלול מאפס" כשצריך.
  // ===================================================================
  function startFromZero() {
    const L = S.lang();
    if (LD().zero) L.zero = true;
    L.placed = true;
    setLevel(1);
    const fl = lessons()[0];
    location.hash = fl ? '#lesson/' + fl.id : '#course';
  }

  function renderPlacement() {
    setTitle('מבחן רמה', true);
    const hasZero = !!LD().zero;
    const L = S.lang();
    view.innerHTML = `
      <div class="card">
        <h2>🧭 מבחן רמה ${LD().flag}</h2>
        <p>המבחן בודק מה אתה כבר יודע ב${esc(LD().nameHe)}, ולפי התוצאה כל התרגילים מותאמים לרמה שלך: הכתבה, קריאה בקול, השיעור היומי והמסלול.</p>
        <ul>
          <li><b>חלק 1 – הבנה (8 שאלות):</b> רואים ושומעים מילה ובוחרים מה הפירוש שלה.</li>
          <li><b>חלק 2 – הכתבה (כ-15 מילים):</b> שומעים וכותבים. אין רמזים. לא יודע? <b>כתוב איך שזה נשמע לך</b>.</li>
          <li>מי שמתקשה בחלק 1 לא ממשיך לחלק 2. אין טעם להכתיב לו מילים שהוא עוד לא מכיר.</li>
        </ul>
        <p class="small muted">לוקח כ-5-7 דקות. אפשר לחזור על המבחן מתי שרוצים, למשל אחרי חודש של תרגול.</p>
        ${L.placeResult ? `<p class="small">התוצאה האחרונה שלך: רמה <b>${LEVELS[L.placeResult.level]}</b>${L.placeResult.zero ? ' (מסלול מאפס)' : ''}.</p>` : ''}
        <button class="btn-wide" id="go">התחל מבחן ▶</button>
      </div>
      <div class="card">
        <h3>🌱 לא יודע ${esc(LD().nameHe)} בכלל?</h3>
        <p class="muted" style="margin-top:0">${hasZero ? 'אפשר לדלג על המבחן ולהתחיל במסלול מאפס: מילים ראשונות עם תרגום ואיך אומרים אותן, ומשם בהדרגה לכתיב.' : 'אפשר לדלג על המבחן ולהתחיל מהשלב הראשון במסלול.'}</p>
        <button class="btn-ghost btn-wide" id="zero">מתחיל מאפס${hasZero ? ' – למסלול מאפס' : ' – לשלב הראשון'}</button>
      </div>`;
    view.querySelector('#zero').addEventListener('click', startFromZero);
    view.querySelector('#go').addEventListener('click', runPlacement);
  }

  function runPlacement() {
    const hasText = w => w.he && !/^\d+$/.test(w.he) && w.w.indexOf(' ') === -1;
    const regular = LD().words.filter(w => !w.z && hasText(w));
    const basicSrc = (LD().zero ? [].concat(...LD().zero.lessons.map(l => l.words)) : phonicsLessons().slice(0, 4).reduce((a, l) => a.concat(l.words), [])).filter(hasText);
    const byLvl = lv => regular.filter(w => w.lvl === lv);
    const used = new Set();
    const pick = (arr, n) => shuffle(arr.filter(w => !used.has(w.w.toLowerCase()))).slice(0, n).map(w => { used.add(w.w.toLowerCase()); return w; });
    const allHe = basicSrc.concat(regular);
    const mkQ = (w, lv) => {
      const wrong = shuffle(allHe.filter(x => x.he !== w.he && x.w.toLowerCase() !== w.w.toLowerCase())).map(x => x.he)
        .filter((h, i, a) => a.indexOf(h) === i).slice(0, 3);
      const opts = shuffle([w.he].concat(wrong));
      return { w: w.w, lv, opts, a: opts.indexOf(w.he) };
    };
    const qs = pick(basicSrc, 3).map(w => mkQ(w, 1)).concat(pick(byLvl(2), 3).map(w => mkQ(w, 2)), pick(byLvl(3), 2).map(w => mkQ(w, 3)));
    const mc = { 1: 0, 2: 0, 3: 0 };
    let i = 0, answered = false;

    function drawQ() {
      const q = qs[i];
      answered = false;
      view.innerHTML = `
        <div class="session-top"><span class="small muted">חלק 1 · ${i + 1} / ${qs.length}</span><div class="progress"><div style="width:${i / qs.length * 100}%"></div></div></div>
        <div class="card center">
          <p class="small muted" style="margin:0">מה פירוש המילה?</p>
          <div class="word-big ltr">${esc(q.w)}</div>
          <button class="btn-plain btn-sm" id="say">🔊 שמע</button>
          <div class="options" style="margin-top:12px">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}
            <button class="opt" data-k="-1" style="opacity:.75">🤷 לא יודע</button></div>
        </div>`;
      view.querySelector('#say').addEventListener('click', () => speak(q.w));
      setTimeout(() => speak(q.w), 200);
      view.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const k = +b.dataset.k;
        const btns = view.querySelectorAll('.opt');
        btns[q.a].classList.add('right');
        if (k === q.a) mc[q.lv]++; else if (k >= 0) b.classList.add('wrong');
        setTimeout(() => { i++; i < qs.length ? drawQ() : afterMc(); }, 650);
      }));
    }

    function afterMc() {
      const total = mc[1] + mc[2] + mc[3];
      // מתקשה בהבנה בסיסית → אין טעם בהכתבה
      if (mc[1] <= 1 || total <= 2) return finish({ mc, total, skipped: true });
      const ph = phonicsLessons().map(l => { const w = pick(l.words.filter(x => x.w.indexOf(' ') === -1), 1)[0]; return w ? { word: w.w, he: w.he, kind: 'ph', lesson: l.id } : null; }).filter(Boolean);
      const d2 = pick(byLvl(2), 3).map(w => ({ word: w.w, he: w.he, kind: 'd2' }));
      const d3 = pick(byLvl(3), 3).map(w => ({ word: w.w, he: w.he, kind: 'd3' }));
      const map = ph.concat(d2, d3);
      view.innerHTML = `<div class="card center"><div style="font-size:48px">✍️</div><h2>חלק 2: הכתבה</h2>
        <p>הבנת ${total} מתוך ${qs.length}. עכשיו ${map.length} מילים בהכתבה, מהקל לקשה.</p>
        <p class="small muted">שומעים את המילה (אפשר לשמוע שוב, גם לאט) וכותבים. לא בטוח? כתוב איך שזה נשמע לך.</p>
        <button class="btn-wide" id="go2">המשך ▶</button></div>`;
      view.querySelector('#go2').addEventListener('click', () => {
        startWordSession(map.map(x => ({ word: x.word, he: x.he })), {
          test: true, kind: 'placement',
          onFinish: results => {
            const ok = x => { const r = results.find(rr => rr.word === x.word); return !!(r && r.ok && r.attempt === 1); };
            const cnt = arr => arr.filter(ok).length;
            finish({ mc, total, ph, d2, d3, phOk: cnt(ph), d2Ok: cnt(d2), d3Ok: cnt(d3), okFn: ok });
          }
        });
      });
    }

    function finish(r) {
      const L = S.lang();
      const st = lessonState();
      let level = 1, zeroRec = false;
      if (r.skipped) {
        zeroRec = true;
      } else {
        const phAcc = r.ph.length ? r.phOk / r.ph.length : 0;
        if (phAcc >= 0.6 && r.d2Ok >= 2 && r.mc[2] >= 2) level = 2;
        if (level === 2 && phAcc >= 0.75 && r.d3Ok >= 2 && r.mc[3] >= 1) level = 3;
        if (phAcc < 0.35 && r.total < 5) zeroRec = true;
        // שלבים שהמילה שלהם נכתבה נכון – מסומנים כ"עברת"
        if (!zeroRec) r.ph.forEach(x => { if (r.okFn(x) && !(st[x.lesson] && st[x.lesson].done)) st[x.lesson] = { best: 100, done: true, placed: true, t: Date.now() }; });
      }
      L.placed = true;
      L.placeResult = { level, zero: zeroRec && !!LD().zero, date: S.today(), mc: r.total, ph: r.ph ? `${r.phOk}/${r.ph.length}` : null };
      if (LD().zero) L.zero = zeroRec;
      setLevel(level);
      points(20);
      S.logActivity('placement', { level, zero: zeroRec });
      const nl = nextLesson();
      const bar = (label, a, b) => `<div class="example"><span class="grow">${label}</span><span class="small muted">${a} / ${b}</span></div>`;
      const whatNext = zeroRec
        ? (LD().zero
          ? `<p>נראה שכדאי להתחיל את ${esc(LD().nameHe)} <b>מאפס</b>. זה בסדר גמור, ככה זה הכי מהיר. הפעלתי לך את <b>המסלול מאפס</b>: מילים ראשונות עם תרגום ואיך אומרים אותן, ואחר כך הכתיב.</p>`
          : `<p>מתחילים מהשלב הראשון במסלול. ככה זה הכי מהיר.</p>`)
        : `<p>התרגילים בהכתבה, בקריאה בקול ובשיעור היומי מותאמים עכשיו לרמה <b>${LEVELS[level]}</b>.${nl ? ` במסלול הלימוד ממשיכים מ<b>${esc(nl.title)}</b>.` : ''}</p>`;
      view.innerHTML = `
        <div class="card center"><div style="font-size:54px">${zeroRec ? '🌱' : level === 3 ? '🏆' : level === 2 ? '💪' : '🧭'}</div>
          <h2>${zeroRec && LD().zero ? 'מתחילים מאפס' : 'הרמה שלך: ' + LEVELS[level]}</h2>${whatNext}</div>
        <div class="card"><h3>פירוט</h3>
          ${bar('הבנת מילים – בסיסיות', r.mc[1], 3)}${bar('הבנת מילים – בינוניות', r.mc[2], 3)}${bar('הבנת מילים – מתקדמות', r.mc[3], 2)}
          ${r.skipped ? '<p class="small muted">דילגנו על ההכתבה. קודם מכירים את המילים, ורק אחר כך כותבים אותן.</p>' :
            bar('הכתבה – צלילים ואותיות', r.phOk, r.ph.length) + bar('הכתבה – מילים בינוניות', r.d2Ok, r.d2.length) + bar('הכתבה – מילים מתקדמות', r.d3Ok, r.d3.length)}
        </div>
        ${!r.skipped ? '<p class="small muted center">המילים שטעית בהן נכנסו לחזרה ב"המילים שלי".</p>' : ''}
        <button class="btn-wide" id="next">${zeroRec ? '▶ לצעד הראשון' : '▶ לשיעור היומי'}</button>
        ${zeroRec && LD().zero ? '<p class="center"><a href="#" id="noZero">אני מעדיף את המסלול הרגיל</a></p>' : ''}
        ${!zeroRec && LD().zero && level === 1 ? '<p class="center small"><a href="#" id="yesZero">מרגיש שזה קשה מדי? עבור למסלול מאפס</a></p>' : ''}`;
      view.querySelector('#next').addEventListener('click', () => {
        if (zeroRec) { const fl = lessons()[0]; location.hash = fl ? '#lesson/' + fl.id : '#course'; } else location.hash = '#daily';
      });
      const nz = view.querySelector('#noZero');
      if (nz) nz.addEventListener('click', e => { e.preventDefault(); L.zero = false; L.placeResult.zero = false; S.save(); toast('עברת למסלול הרגיל'); location.hash = '#course'; });
      const yz = view.querySelector('#yesZero');
      if (yz) yz.addEventListener('click', e => { e.preventDefault(); startFromZero(); });
    }

    drawQ();
  }

  // ===================================================================
  // השיעור היומי: שגרה קבועה לפי עקרונות Structured Literacy
  // ===================================================================
  function showLessonIntro(l, cont) {
    view.innerHTML = `
      <div class="card">
        <p class="small muted" style="margin:0">לימוד חדש</p>
        <h2>${l.icon} ${esc(l.title)}</h2>
        <div class="rule-body">${l.body}</div>
      </div>
      ${l.sounds && l.sounds.length ? `<div class="card"><h3>🔊 הקשב וחזור בקול על כל דוגמה</h3>
        <table class="snd-table">${l.sounds.map(([g, he, ex]) => `<tr><td class="ltr"><b style="font-size:20px">${esc(g)}</b></td><td>${esc(he)}</td>
          <td class="ltr">${ex.split(',').map(w => w.trim()).map(w => `<button class="chip" data-say="${esc(w)}">${esc(w)} 🔊</button>`).join(' ')}</td></tr>`).join('')}</table></div>` : ''}
      <button class="btn-wide" id="cont">הבנתי, לתרגול ←</button>`;
    bindSay(view);
    view.querySelector('#cont').addEventListener('click', cont);
  }

  function renderDaily() {
    const L = S.lang();
    const level = effLevel();
    const nl = nextLesson();
    const steps = [];
    const due = S.dueCards();

    if (due.length) steps.push({
      icon: '🔁', name: 'חזרה', why: 'שליפה מהזיכרון של מילים שטעית בהן. החזרה מעורבבת מכמה סוגי שגיאות, כי ככה המוח לומד להבחין ביניהן.',
      run: next => startWordSession(shuffle(due).slice(0, 8).map(c => ({ word: c.word, he: c.he || (wordInfo(c.word) || {}).he, ctx: c.ctx })), { cards: true, kind: 'daily-review', onFinish: () => next() })
    });
    if (nl) steps.push({
      icon: '🏫', name: 'לימוד חדש', why: `שלב "${nl.title}": הסבר מפורש של הקשר בין צליל לאותיות, ותרגול מיד אחריו.`,
      run: next => showLessonIntro(nl, () => renderLessonRun(nl.id, () => next()))
    });
    else {
      const top = Object.entries(L.patterns).sort((a, b) => (b[1].errors - (b[1].fixed || 0)) - (a[1].errors - (a[1].fixed || 0)))[0];
      if (top) steps.push({
        icon: '🎯', name: 'תרגול ממוקד', why: `הדפוס שהכי מכשיל אותך: ${patternName(top[0])}.`,
        run: next => {
          const items = shuffle(LD().words.filter(w => w.p === top[0])).slice(0, 8).map(w => ({ word: w.w, he: w.he }));
          if (!items.length) return next();
          startWordSession(items, { kind: 'daily-focus', onFinish: () => next() });
        }
      });
    }
    const speakPool = [];
    const srcLesson = nl || lessons()[lessons().length - 1];
    if (srcLesson) shuffle(srcLesson.words).slice(0, 4).forEach(w => speakPool.push({ text: w.w, he: w.he }));
    Object.entries(L.speakErr || {}).sort((a, b) => b[1] - a[1]).slice(0, 2).forEach(([w]) => speakPool.push({ text: w, he: (wordInfo(w) || lessonWordInfo(w) || {}).he }));
    if (speakPool.length < 6) shuffle(wordsPool().filter(w => w.lvl === level)).slice(0, 6 - speakPool.length).forEach(w => speakPool.push({ text: w.w, he: w.he }));
    if (SR) steps.push({
      icon: '🎤', name: 'קריאה בקול', why: 'רואים מילה וקוראים אותה בקול. ככה מתחזק החיבור בין האותיות לצליל, בכיוון ההפוך מהכתיבה.',
      run: next => startSpeakSession(speakPool, { onFinish: () => next() })
    });
    const sents = shuffle(dictPool().filter(x => x.lvl === level)).slice(0, 2).map(x => ({ s: x.s, he: isBeginner() ? x.he : undefined }));
    steps.push({
      icon: '✍️', name: 'הכתבת משפטים', why: 'מיישמים את הכול בתוך משפט שלם, כמו בכתיבה אמיתית.',
      run: next => startSentenceSession(sents, null, () => next())
    });

    setTitle('השיעור היומי', true);
    view.innerHTML = `
      <div class="card">
        <h2>▶ השיעור היומי</h2>
        <p class="muted">שגרה קבועה של כ-15 דקות. כל יום אותו סדר, כי הסדר הזה הכי עוזר לזכור:</p>
        ${steps.map((st, i) => `<div class="example"><span style="font-size:26px">${st.icon}</span><span class="grow"><b>${i + 1}. ${esc(st.name)}</b><br><span class="small muted">${esc(st.why)}</span></span></div>`).join('')}
        <div style="height:14px"></div>
        <button class="btn-wide" id="go">התחל ▶</button>
        <p class="center small"><a href="#method">למה דווקא ככה? על השיטה</a></p>
      </div>`;
    let k = 0;
    const go = () => {
      if (k >= steps.length) return done();
      setTitle(`השיעור היומי · ${k + 1}/${steps.length} ${steps[k].name}`, true);
      steps[k].run(() => {
        k++;
        if (k >= steps.length) return done();
        view.innerHTML = `<div class="card center"><div style="font-size:48px">✅</div><h2>${esc(steps[k - 1].name)}: הושלם</h2>
          <p>הבא: ${steps[k].icon} <b>${esc(steps[k].name)}</b></p><p class="small muted">${esc(steps[k].why)}</p>
          <button class="btn-wide" id="nx">המשך ←</button></div>`;
        view.querySelector('#nx').addEventListener('click', go);
      });
    };
    const done = () => {
      const first = L.dailyDone !== S.today();
      L.dailyDone = S.today();
      S.save();
      if (first) points(30);
      const read = LD().reading.find(r => r.lvl === level && !L.readDone[r.id]);
      setTitle('השיעור היומי', true);
      view.innerHTML = `
        <div class="card center"><div style="font-size:60px">🎉</div><h2>השיעור היומי הושלם!</h2>
          <p>🔥 רצף: ${S.currentStreak()} ימים${first ? ' · <span class="points-pop">+30</span> בונוס' : ''}</p>
          <p class="muted">הכי חשוב זה לחזור מחר. 15 דקות כל יום עדיפות על שעתיים פעם בשבוע.</p></div>
        ${read ? `<div class="card"><h3>📰 בונוס: קטע קריאה ברמה שלך</h3><p class="muted small">קריאה של טקסט מובן היא הדרך שבה המוח קולט שפה באופן טבעי.</p><a class="btn btn-ghost" href="#read/${read.id}">${esc(read.title)}</a></div>` : ''}
        <a class="btn btn-wide" href="#home">לבית</a>`;
    };
    view.querySelector('#go').addEventListener('click', go);
  }

  // ===================================================================
  // אנגלית ללוח: כתיבה בביטחון בישיבות עבודה
  // ===================================================================
  function renderBoard(sub) {
    const B = LD().board;
    if (!B) { location.hash = '#home'; return; }
    if (sub === 'sheet') return renderBoardSheet();
    setTitle('אנגלית ללוח', true);
    let mode = 'sim', cat = 'all', level = getLevel();
    const L = S.lang();
    function draw() {
      const cats = B.cats;
      view.innerHTML = `
        <div class="card">
          <h2>🧑‍🏫 אנגלית ללוח</h2>
          <p class="muted" style="margin-top:0">${B.intro}</p>
          <h3>מה מתרגלים?</h3>
          <div class="chips" id="modeChips">
            <button class="chip ${mode === 'sim' ? 'on' : ''}" data-v="sim">🧑‍🏫 סימולציית לוח (עברית ← אנגלית)</button>
            <button class="chip ${mode === 'phr' ? 'on' : ''}" data-v="phr">🎧 הכתבת ביטויי לוח</button>
            <button class="chip ${mode === 'safe' ? 'on' : ''}" data-v="safe">🛡️ מילים בטוחות לעבודה</button>
          </div>
          ${mode === 'safe' ? '' : `
          <h3 style="margin-top:14px">רמה</h3>
          <div class="chips" id="lvlChips">${[1, 2, 3].map(l => `<button class="chip ${level === l ? 'on' : ''}" data-v="${l}">${LEVELS[l]}</button>`).join('')}</div>
          <h3 style="margin-top:14px">נושא</h3>
          <div class="chips" id="catChips"><button class="chip ${cat === 'all' ? 'on' : ''}" data-v="all">הכול</button>${Object.keys(cats).map(k => `<button class="chip ${cat === k ? 'on' : ''}" data-v="${k}">${cats[k]}</button>`).join('')}</div>`}
          <p class="small muted" style="margin-top:12px">${mode === 'sim' ? 'רואים משפט בעברית, כמו שהיית חושב אותו בישיבה, וכותבים אותו באנגלית "של לוח": קצר, בלי מילים מיותרות. יש כמה ניסוחים נכונים, והאפליקציה משווה לקרוב ביותר.' : mode === 'phr' ? 'שומעים ביטוי באנגלית וכותבים אותו. ככה הביטויים הקבועים נכנסים ליד.' : 'המילים המקצועיות שהכי קשה לאיית. מתרגלים עד שהן יוצאות בלי לחשוב, ומתחילים ממה שעוד לא נכבש.'}</p>
          <div style="height:10px"></div>
          <button class="btn-wide" id="start">התחל ▶</button>
        </div>
        <a class="list-item" href="#board/sheet"><span class="ic">📋</span><span class="grow"><b>דף עזר: תבניות לוח וקיצורים</b><br><span class="small muted">Agenda, Action items, Root cause, Pros/Cons, ASAP, TBD, w/o...</span></span><span class="muted">‹</span></a>`;
      view.querySelectorAll('#modeChips .chip').forEach(b => b.addEventListener('click', () => { mode = b.dataset.v; draw(); }));
      view.querySelectorAll('#lvlChips .chip').forEach(b => b.addEventListener('click', () => { level = +b.dataset.v; draw(); }));
      view.querySelectorAll('#catChips .chip').forEach(b => b.addEventListener('click', () => { cat = b.dataset.v; draw(); }));
      view.querySelector('#start').addEventListener('click', start);
    }
    function pool() {
      const fit = x => cat === 'all' || x.c === cat;
      let p = B.items.filter(x => x.lvl === level && fit(x));
      if (p.length < 6) p = p.concat(B.items.filter(x => x.lvl !== level && fit(x) && Math.abs(x.lvl - level) === 1));
      if (p.length < 6) p = p.concat(B.items.filter(x => fit(x) && p.indexOf(x) === -1));
      return p;
    }
    function start() {
      if (mode === 'sim') {
        const items = shuffle(pool()).slice(0, 6).map(x => ({ s: x.s, alts: x.alts, he: x.he, why: x.why, board: true }));
        startSentenceSession(items, start);
      } else if (mode === 'phr') {
        startSentenceSession(shuffle(pool()).slice(0, 6).map(x => ({ s: x.s, he: x.he })), start);
      } else {
        const work = LD().words.filter(w => w.t === 'work');
        const notYet = work.filter(w => !(L.cards[w.w.toLowerCase()] && L.cards[w.w.toLowerCase()].mastered));
        const items = shuffle(notYet.length >= 10 ? notYet : work).slice(0, 10).map(w => ({ word: w.w, he: w.he }));
        startWordSession(items, { kind: 'board-safe', again: start });
      }
    }
    draw();
  }

  function renderBoardSheet() {
    setTitle('דף עזר ללוח', true);
    const B = LD().board;
    view.innerHTML = `
      ${B.sheet.map(sec => `<div class="card"><h3>${sec.icon} ${esc(sec.title)}</h3>
        ${sec.note ? `<p class="small muted">${esc(sec.note)}</p>` : ''}
        ${sec.board ? `<pre class="board-demo ltr">${esc(sec.board)}</pre>` : ''}
        ${sec.rows ? `<table class="snd-table">${sec.rows.map(([a, b]) => `<tr><td class="ltr"><b>${esc(a)}</b> <button class="btn-plain btn-sm" data-say="${esc(a.replace(/[\/()]/g, ' '))}">🔊</button></td><td>${esc(b)}</td></tr>`).join('')}</table>` : ''}
      </div>`).join('')}
      <a class="btn btn-wide" href="#board">לתרגול ▶</a>`;
    bindSay(view);
  }

  // ===================================================================
  // על השיטה
  // ===================================================================
  function renderMethod() {
    setTitle('השיטה', true);
    view.innerHTML = `
      <div class="card rule-body">
        <h2>🧠 איך האפליקציה מלמדת</h2>
        <p>השיטה בנויה מעקרונות שנבדקו במחקר ומשמשים את שיטות הלימוד המתקדמות לקריאה וכתיבה, גם למבוגרים שלמדו שפה בעיקר מהשמיעה.</p>

        <h3>1. לימוד מפורש ומדורג (Structured Literacy)</h3>
        <p>לא מנחשים ולא "סופגים". לומדים במפורש <b>איך כל צליל נכתב</b>, שלב אחרי שלב, מהפשוט למורכב, וכל שלב נבנה על הקודם. זו הגישה של שיטת <b>אורטון-גילינגהם</b> ושל מה שנקרא "מדע הקריאה" (Science of Reading).</p>

        <h3>2. חיבור צליל ↔ אות (Orthographic Mapping)</h3>
        <p>כדי שמילה תישמר בזיכרון לתמיד, המוח צריך לחבר כל <b>צליל</b> שהוא שומע ל<b>אותיות</b> שמייצגות אותו. "צילום" של מילה שלמה הוא שביר. לכן כשטועים, המילה מתפרקת לצלילים ("תלמד אותי איך כותבים").</p>

        <h3>3. כמה חושים ביחד</h3>
        <p><b>שומעים</b> (הכתבה), <b>רואים</b> (פירוק לצלילים), <b>אומרים</b> (קריאה בקול) ו<b>כותבים</b>. כל ערוץ מחזק את האחרים. טיפ: <b>אמור כל צליל בקול בזמן שאתה מקליד אותו.</b></p>

        <h3>4. שליפה מהזיכרון (Retrieval Practice)</h3>
        <p>לקרוא שוב את התשובה כמעט לא מלמד. <b>לנסות להיזכר</b> מלמד מאוד. לכן אחרי שמראים לך את התשובה, היא מוסתרת ואתה כותב מהזיכרון.</p>

        <h3>5. חזרה מרווחת (Spaced Repetition)</h3>
        <p>כל מילה שטעית בה חוזרת בדיוק כשאתה מתחיל לשכוח אותה: אחרי יום, 2, 4, 8 ו-16 ימים. אחרי 5 הצלחות ברצף היא "נכבשה".</p>

        <h3>6. ערבוב (Interleaving)</h3>
        <p>בחזרה היומית המילים מעורבבות מכמה סוגי שגיאות. זה מרגיש קשה יותר, אבל מלמד להבחין <b>מתי</b> להשתמש בכל כלל.</p>

        <h3>7. שליטה לפני התקדמות (Mastery)</h3>
        <p>עוברים לשלב הבא רק אחרי 70% ומעלה. מבחן המיקום מאפשר לדלג על מה שכבר יושב טוב.</p>

        <h3>8. קלט מובן (Comprehensible Input)</h3>
        <p>שפה נקלטת הכי טוב מטקסטים שמבינים <b>כמעט</b> הכול. לכן קטעי הקריאה מותאמים לרמה, ואפשר ללחוץ על כל מילה.</p>

        <h3>9. מעט, אבל כל יום</h3>
        <p>15 דקות ביום עדיפות על שעתיים פעם בשבוע. לכן יש <b>שיעור יומי</b> קבוע, רצף ימים ויעד יומי.</p>
      </div>
      <a class="btn btn-wide" href="#daily">▶ לשיעור היומי</a>`;
  }

  // ===================================================================
  // קריאה בקול: מציגים מילה/משפט, המשתמש קורא, זיהוי דיבור בודק ומתקן
  // ===================================================================
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const NUMS = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve' };

  function speechNorm(t) {
    return E.normalizeText(t).toLowerCase()
      .replace(/\b(\d+)\b/g, d => NUMS[d] || d)
      .replace(/[^\p{L}\p{N}' ]+/gu, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  // האם מה שנשמע מתאים למילה (כולל מילים שנשמעות אותו דבר: there/their)
  function heardMatchesWord(heard, word) {
    const w = speechNorm(word);
    const h = speechNorm(heard);
    if (!h) return false;
    if (h === w || h.split(' ').indexOf(w) !== -1) return true;
    for (const g of LD().homophones || []) {
      if (g.indexOf(w) !== -1 && h.split(' ').some(x => g.indexOf(x) !== -1)) return true;
    }
    return false;
  }

  function micHelpHtml() {
    return `<div class="card feedback warn">
      <h3>🎤 הדפדפן הזה לא תומך בזיהוי דיבור</h3>
      <p style="margin:0">פתח את האפליקציה ב-<b>Chrome</b> (במחשב או באנדרואיד) או ב-<b>Safari</b> באייפון, ואשר גישה למיקרופון.</p>
    </div>`;
  }

  function renderSpeak() {
    setTitle('קריאה בקול', true);
    let mode = 'words', topic = 'all', level = effLevel();
    function draw() {
      view.innerHTML = `
        ${SR ? '' : micHelpHtml()}
        <div class="card">
          <h2>🎤 קריאה בקול</h2>
          <p class="muted">מופיעה מילה או משפט ב${LD().nameHe}. לוחצים על המיקרופון וקוראים בקול. אם קראת לא נכון, תראה מה האפליקציה שמעה, תשמע את ההגייה הנכונה, ותקבל את המילה מפורקת לצלילים.</p>
          <h3>מה קוראים?</h3>
          <div class="chips" id="modeChips">
            <button class="chip ${mode === 'words' ? 'on' : ''}" data-v="words">מילים (10)</button>
            <button class="chip ${mode === 'sentences' ? 'on' : ''}" data-v="sentences">משפטים (5)</button>
            <button class="chip ${mode === 'mine' ? 'on' : ''}" data-v="mine">המילים שלי</button>
          </div>
          <h3 style="margin-top:14px">רמה</h3>
          <div class="chips" id="lvlChips">${[1, 2, 3].map(l => `<button class="chip ${level === l ? 'on' : ''}" data-v="${l}">${LEVELS[l]}</button>`).join('')}</div>
          <h3 style="margin-top:14px">נושא</h3>
          <div class="chips" id="topicChips">
            ${topicChipsHtml(topic)}
          </div>
          <div style="height:18px"></div>
          <button class="btn-wide" id="start">התחל ▶</button>
        </div>`;
      view.querySelectorAll('#modeChips .chip').forEach(b => b.addEventListener('click', () => { mode = b.dataset.v; draw(); }));
      view.querySelectorAll('#lvlChips .chip').forEach(b => b.addEventListener('click', () => { level = +b.dataset.v; setLevel(level); draw(); }));
      view.querySelectorAll('#topicChips .chip').forEach(b => b.addEventListener('click', () => { topic = b.dataset.v; draw(); }));
      view.querySelector('#start').addEventListener('click', start);
    }
    function start() {
      const fit = x => topic === 'all' || x.t === topic;
      let items;
      if (mode === 'sentences') {
        items = shuffle(dictPool().filter(x => x.lvl === level && fit(x))).slice(0, 5).map(x => ({ text: x.s, sentence: true, he: isBeginner() ? x.he : undefined }));
      } else if (mode === 'mine') {
        items = shuffle(S.allCards().filter(c => !c.mastered)).slice(0, 10).map(c => ({ text: c.word, he: c.he || (wordInfo(c.word) || {}).he }));
        if (!items.length) { toast('אין עדיין מילים ברשימה שלך'); return; }
      } else {
        let pool = wordsPool().filter(x => x.lvl === level && fit(x));
        items = shuffle(pool).slice(0, 10).map(x => ({ text: x.w, he: x.he }));
      }
      startSpeakSession(items, { again: start });
    }
    draw();
  }

  function renderSpeakLesson(id) {
    const l = lessons().find(x => x.id === id);
    if (!l) { location.hash = '#course'; return; }
    setTitle('קריאה בקול: ' + l.title, true);
    const run = () => startSpeakSession(shuffle(l.words).slice(0, 10).map(w => ({ text: w.w, he: w.he })), { again: run });
    run();
  }

  function startSpeakSession(items, opts) {
    opts = opts || {};
    let idx = 0, attempt = 1, done = false, earned = 0, firstOk = 0;
    let rec = null, listening = false;
    const missed = [];

    function draw() {
      const it = items[idx];
      done = false;
      view.innerHTML = `
        <div class="session-top"><span class="small muted">${idx + 1} / ${items.length}</span>
          <div class="progress"><div style="width:${idx / items.length * 100}%"></div></div></div>
        ${SR ? '' : micHelpHtml()}
        <div class="card center">
          <p class="muted small" style="margin:0">קרא בקול</p>
          <div class="${it.sentence ? 'sentence-view center' : 'word-big'}" id="target" style="${it.sentence ? 'font-size:24px' : 'font-size:40px'}">${it.sentence ? it.text.split(' ').map((w, i) => `<span class="sw" data-i="${i}">${esc(w)}</span>`).join(' ') : esc(it.text)}</div>
          ${it.he ? `<div class="meaning muted small">${esc(it.he)}</div>` : ''}
          <button class="mic-btn" id="mic" ${SR ? '' : 'disabled'}>🎤</button>
          <p class="small muted" id="micState">לחץ ודבר</p>
          <div id="fb" style="text-align:right"></div>
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn-plain btn-sm" id="skip">דלג ←</button>
          </div>
        </div>`;
      view.querySelector('#mic').addEventListener('click', toggleMic);
      view.querySelector('#skip').addEventListener('click', () => { stopMic(); missed.push(it.text); next(); });
    }

    function stopMic() {
      if (rec) { try { rec.abort(); } catch (e) { /* ignore */ } }
      rec = null; listening = false;
      const m = view.querySelector('#mic'); if (m) m.classList.remove('on');
    }

    function toggleMic() {
      if (done) { next(); return; }
      if (listening) { stopMic(); return; }
      stopSpeaking();
      rec = new SR();
      rec.lang = LD().ttsLang;
      rec.interimResults = false;
      rec.continuous = false;
      rec.maxAlternatives = 5;
      rec.onresult = e => {
        const alts = [];
        for (let k = 0; k < e.results[0].length; k++) alts.push(e.results[0][k].transcript);
        handleHeard(alts);
      };
      rec.onerror = e => {
        const st = view.querySelector('#micState');
        if (!st) return;
        st.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed'
          ? 'אין גישה למיקרופון. אשר גישה בהגדרות הדפדפן.'
          : e.error === 'no-speech' ? 'לא שמעתי כלום. לחץ ונסה שוב.' : 'הייתה בעיה בזיהוי. נסה שוב.';
      };
      rec.onend = () => {
        listening = false;
        const m = view.querySelector('#mic'); if (m) m.classList.remove('on');
        const st = view.querySelector('#micState');
        if (st && st.textContent === 'מקשיב...') st.textContent = 'לחץ ודבר';
      };
      try {
        rec.start();
        listening = true;
        view.querySelector('#mic').classList.add('on');
        view.querySelector('#micState').textContent = 'מקשיב...';
      } catch (e) { toast('לא הצלחתי להפעיל את המיקרופון'); }
    }

    function fb(html) { view.querySelector('#fb').innerHTML = html; bindSay(view.querySelector('#fb')); }

    function handleHeard(alts) {
      const it = items[idx];
      const st = view.querySelector('#micState');
      if (st) st.textContent = 'לחץ ודבר';
      if (it.sentence) return handleSentence(alts, it);
      const ok = alts.some(a => heardMatchesWord(a, it.text));
      const heard = alts[0] || '';
      if (ok) return success(heard);
      // שגוי
      const parts = E.soundParts(it.text, LD());
      const P = S.lang();
      if (!P.speakErr) P.speakErr = {};
      if (attempt === 1) { P.speakErr[it.text.toLowerCase()] = (P.speakErr[it.text.toLowerCase()] || 0) + 1; S.save(); }
      const partsHtml = parts ? `<p class="small muted center" style="margin:6px 0">קרא חלק אחרי חלק:</p>
        <div class="parts">${parts.map(p => `<div class="part"><div class="pg">${esc(p.g)}</div><div class="ps">${esc(p.s)}</div></div>`).join('')}</div>
        ${parts.filter(p => p.n && /שקטה|קסם|נשמע/.test(p.n)).map(p => `<p class="small" style="margin:4px 0"><b class="ltr">${esc(p.g)}</b>: ${esc(p.n)}</p>`).join('')}` : '';
      const info = wordInfo(it.text) || lessonWordInfo(it.text) || {};
      if (attempt < 3) {
        fb(`<div class="feedback bad">
            <h3>❌ שמעתי: <span class="ltr">"${esc(heard)}"</span></h3>
            ${attempt === 1 ? `<p style="margin:4px 0">נסה שוב. קרא לאט, צליל אחרי צליל.</p>${partsHtml}`
              : `<p style="margin:4px 0">הקשב איך אומרים את זה, וחזור אחרי:</p>
                 <div class="row" style="justify-content:center"><button class="btn-ghost" data-say="${esc(it.text)}">🔊 רגיל</button><button class="btn-ghost" data-sayslow="${esc(it.text)}">🐢 לאט</button></div>${partsHtml}
                 ${info.syl ? `<div class="syl">${E.renderSyllables(info.syl)}</div>` : ''}`}
          </div>`);
        if (attempt === 2) speak(it.text, true);
        attempt++;
      } else {
        missed.push(it.text);
        fb(`<div class="feedback info">
            <h3>כך אומרים את זה:</h3>
            <div class="row" style="justify-content:center"><button class="btn-ghost" data-say="${esc(it.text)}">🔊 רגיל</button><button class="btn-ghost" data-sayslow="${esc(it.text)}">🐢 לאט</button></div>
            ${partsHtml}
            <p class="small muted">שמעתי: <span class="ltr">"${esc(heard)}"</span>. המילה תחזור בתרגול הבא.</p>
          </div>`);
        speak(it.text);
        finishItem();
      }
    }

    function handleSentence(alts, it) {
      // בוחרים את האפשרות שהכי קרובה למשפט
      let best = null;
      for (const a of alts) {
        const r = E.compareSentence(speechNorm(a), speechNorm(it.text));
        const bad = r.items.filter(x => x.t !== 'eq').length;
        if (!best || bad < best.bad) best = { r, bad, a };
      }
      const targetWords = it.text.split(' ');
      if (best.bad === 0) return success(best.a);
      // מסמנים במשפט את המילים שלא נקראו נכון
      const okSet = new Set();
      let j = 0;
      best.r.items.forEach(x => { if (x.t === 'eq') okSet.add(j); if (x.t !== 'extra') j++; });
      view.querySelectorAll('#target .sw').forEach((sp, i) => {
        sp.classList.toggle('sw-bad', !okSet.has(i));
        sp.style.cursor = 'pointer';
        sp.onclick = () => speak(sp.textContent.replace(/[^\p{L}']/gu, ''));
      });
      const wrongWords = targetWords.filter((w, i) => !okSet.has(i)).map(w => w.replace(/[^\p{L}']/gu, '')).filter(Boolean);
      if (attempt < 3) {
        fb(`<div class="feedback bad">
            <h3>❌ כמעט. המילים המסומנות לא נקראו נכון</h3>
            <p class="small muted">שמעתי: <span class="ltr">"${esc(best.a)}"</span></p>
            <p class="small">לחץ על מילה מסומנת כדי לשמוע אותה, ואז קרא את המשפט שוב.</p>
            ${attempt === 2 ? `<div class="row" style="justify-content:center"><button class="btn-ghost" data-say="${esc(it.text)}">🔊 כל המשפט</button><button class="btn-ghost" data-sayslow="${esc(it.text)}">🐢 לאט</button></div>` : ''}
          </div>`);
        attempt++;
      } else {
        wrongWords.forEach(w => missed.push(w));
        fb(`<div class="feedback info">
            <h3>הקשב וקרא יחד:</h3>
            <div class="row" style="justify-content:center"><button class="btn-ghost" data-say="${esc(it.text)}">🔊 כל המשפט</button><button class="btn-ghost" data-sayslow="${esc(it.text)}">🐢 לאט</button></div>
            <p class="small">מילים לתרגל: ${wrongWords.map(w => `<button class="chip ltr" data-say="${esc(w)}">${esc(w)} 🔊</button>`).join(' ')}</p>
          </div>`);
        finishItem();
      }
    }

    function success(heard) {
      const pts = attempt === 1 ? 10 : attempt === 2 ? 5 : 2;
      if (attempt === 1) firstOk++;
      earned += pts;
      points(pts);
      view.querySelectorAll('#target .sw').forEach(sp => sp.classList.remove('sw-bad'));
      fb(`<div class="feedback good"><h3>✅ ${attempt === 1 ? 'מצוין!' : 'נכון, הפעם זה יצא!'}</h3><p class="small muted" style="margin:0">שמעתי: <span class="ltr">"${esc(heard)}"</span></p></div>`);
      finishItem();
    }

    function finishItem() {
      done = true;
      const m = view.querySelector('#mic');
      m.disabled = false;
      m.textContent = idx + 1 < items.length ? '←' : '🏁';
      m.classList.add('next');
      view.querySelector('#micState').textContent = idx + 1 < items.length ? 'לחץ למילה הבאה' : 'לחץ לסיום';
      view.querySelector('#skip').hidden = true;
    }

    function next() {
      idx++; attempt = 1;
      if (idx >= items.length) {
        S.logActivity('speak', { total: items.length, first: firstOk });
        if (opts.onFinish) { opts.onFinish(earned); return; }
        view.innerHTML = `
          <div class="card center">
            <div style="font-size:54px">${firstOk === items.length ? '🏆' : '💪'}</div>
            <h2>סיימת!</h2>
            <p>${firstOk} מתוך ${items.length} נקראו נכון בניסיון הראשון · <span class="points-pop">+${earned}</span> נקודות</p>
          </div>
          ${missed.length ? `<div class="card"><h3>כדאי לתרגל שוב</h3><div class="chips">${missed.map(w => `<button class="chip ltr" data-say="${esc(w)}">${esc(w)} 🔊</button>`).join('')}</div></div>` : ''}
          <div class="row"><button class="btn-ghost" style="flex:1" id="again">שוב</button><button style="flex:1" id="homeBtn">לבית</button></div>`;
        bindSay(view);
        view.querySelector('#homeBtn').addEventListener('click', () => { location.hash = '#home'; });
        view.querySelector('#again').addEventListener('click', () => opts.again ? opts.again() : router());
        return;
      }
      draw();
    }

    // לבדיקות: מדמה תוצאת זיהוי דיבור
    window.__speakSim = alts => handleHeard(alts);
    if (!items.length) { view.innerHTML = '<div class="card center">אין מה לקרוא כרגע.</div>'; return; }
    draw();
  }

  // ===================================================================
  // הכתבה
  // ===================================================================
  function renderDictation() {
    setTitle('הכתבה', true);
    const set = S.settings();
    let mode = 'words';
    let topic = 'all';
    let level = effLevel();

    function draw() {
      view.innerHTML = `
        <div class="card">
          <h2>🎧 הכתבה</h2>
          <p class="muted">האפליקציה מקריאה, ואתה כותב. אם טעית תקבל קודם <b>מיקום</b> השגיאה, אחר כך <b>רמז לכלל</b>, ורק בסוף את התשובה.</p>
          <h3>מה מתרגלים?</h3>
          <div class="chips" id="modeChips">
            <button class="chip ${mode === 'words' ? 'on' : ''}" data-v="words">מילים בודדות (10)</button>
            <button class="chip ${mode === 'sentences' ? 'on' : ''}" data-v="sentences">משפטים (5)</button>
          </div>
          <h3 style="margin-top:14px">רמה</h3>
          <div class="chips" id="lvlChips">
            ${[1, 2, 3].map(l => `<button class="chip ${level === l ? 'on' : ''}" data-v="${l}">${LEVELS[l]}</button>`).join('')}
          </div>
          <h3 style="margin-top:14px">נושא</h3>
          <div class="chips" id="topicChips">
            ${topicChipsHtml(topic)}
          </div>
          <div style="height:18px"></div>
          <button class="btn-wide" id="start">התחל ▶</button>
        </div>`;
      view.querySelectorAll('#modeChips .chip').forEach(b => b.addEventListener('click', () => { mode = b.dataset.v; draw(); }));
      view.querySelectorAll('#lvlChips .chip').forEach(b => b.addEventListener('click', () => { level = +b.dataset.v; setLevel(level); draw(); }));
      view.querySelectorAll('#topicChips .chip').forEach(b => b.addEventListener('click', () => { topic = b.dataset.v; draw(); }));
      view.querySelector('#start').addEventListener('click', start);
    }

    function start() {
      const fit = x => (topic === 'all' || x.t === topic);
      if (mode === 'words') {
        let pool = wordsPool().filter(x => x.lvl === level && fit(x));
        if (pool.length < 10) pool = pool.concat(wordsPool().filter(x => x.lvl !== level && fit(x) && Math.abs(x.lvl - level) === 1));
        const items = shuffle(pool).slice(0, 10).map(x => ({ word: x.w, he: x.he }));
        startWordSession(items, { kind: 'dictation-words', again: start });
      } else {
        const pool = dictPool().filter(x => x.lvl === level && fit(x));
        startSentenceSession(shuffle(pool).slice(0, 5).map(x => ({ s: x.s, he: isBeginner() ? x.he : undefined })), start);
      }
    }
    draw();
  }

  // משפט = מחרוזת, או אובייקט { s, he, alts, board }
  // board = "סימולציית לוח": רואים עברית וכותבים באנגלית (בלי הקראה מראש)
  function startSentenceSession(sentencesIn, again, onFinish) {
    const sentences = sentencesIn.map(x => typeof x === 'string' ? { s: x } : x);
    let idx = 0, attempt = 1, done = false, earned = 0, firstOk = 0;
    const recorded = new Set();
    // הנוסח הקרוב ביותר למה שכתבו (בלוח יש כמה ניסוחים נכונים)
    function bestTarget(val, it) {
      const opts = [it.s].concat(it.alts || []);
      let best = null;
      opts.forEach(o => {
        // על הלוח לא מחמירים על אותיות גדולות
        const r = it.board ? E.compareSentence(val.toLowerCase(), o.toLowerCase()) : E.compareSentence(val, o);
        const bad = r.items.filter(x => x.t !== 'eq').length;
        if (!best || bad < best.bad) best = { s: o, res: r, bad };
      });
      return best;
    }

    function draw() {
      const it = sentences[idx];
      const s = it.s;
      const board = !!it.board;
      done = false;
      view.innerHTML = `
        <div class="session-top">
          <span class="small muted">${idx + 1} / ${sentences.length}</span>
          <div class="progress"><div style="width:${(idx / sentences.length) * 100}%"></div></div>
        </div>
        <div class="card">
          ${board ? `<p class="center muted small" style="margin:0">כתוב את זה על "הלוח" באנגלית, קצר וברור</p>
          <div class="board-he">${esc(it.he)}</div>
          ${it.note ? `<p class="center small muted">${esc(it.note)}</p>` : ''}` : `<p class="center muted small" style="margin:0">הקשב וכתוב את כל המשפט</p>
          <div class="speak-row">
            <button class="speak-btn" id="say">🔊</button>
            <button class="speak-btn slow" id="saySlow">🐢</button>
          </div>
          ${it.he ? `<div class="meaning">${esc(it.he)}</div>` : ''}`}
          <textarea id="ans" class="ltr ${board ? 'board-input' : ''}" style="min-height:90px;font-size:19px" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${board ? 'Write it on the board...' : 'Type the sentence...'}"></textarea>
          ${accentBarHtml()}
          <div style="height:12px"></div>
          <button class="btn-wide" id="check">בדוק</button>
          <div id="fb"></div>
        </div>`;
      const ans = view.querySelector('#ans');
      if (!board) {
        view.querySelector('#say').addEventListener('click', () => { speak(s); ans.focus(); });
        view.querySelector('#saySlow').addEventListener('click', () => { speak(s, true); ans.focus(); });
      }
      view.querySelector('#check').addEventListener('click', onCheck);
      ans.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onCheck(); } });
      setTimeout(() => { if (!board) speak(s); ans.focus(); }, 250);
    }

    function fb(html) { view.querySelector('#fb').innerHTML = html; }

    function renderCompare(res, reveal) {
      return res.items.map(x => {
        if (x.t === 'eq') return `<span>${esc(x.correct)}</span>`;
        if (x.t === 'wrong') return reveal ? `<span class="sw-fix">${E.markAnswer(x.user.toLowerCase() === x.correct.toLowerCase() ? x.user : x.user, x.correct)}</span>` : `<span class="sw-bad">${E.markPositions(x.user, x.correct)}</span>`;
        if (x.t === 'missing') return reveal ? `<span class="sw-fix">${esc(x.correct)}</span>` : `<span class="sw-missing">___</span>`;
        return reveal ? '' : `<span class="sw-extra">${esc(x.user)}</span>`;
      }).join(' ');
    }

    function onCheck() {
      if (done) { next(); return; }
      const it = sentences[idx];
      const ans = view.querySelector('#ans');
      const val = ans.value.trim();
      if (!val) { ans.focus(); return; }
      const bt = bestTarget(val, it);
      const s = bt.s;
      const res = bt.res;

      if (res.ok) {
        const pts = attempt === 1 ? 20 : attempt === 2 ? 10 : 4;
        if (attempt === 1) firstOk++;
        earned += pts;
        points(pts);
        fb(`<div class="feedback good"><h3>✅ מושלם${attempt > 1 ? ' (בניסיון ' + attempt + ')' : '!'}</h3><div class="sentence-view">${esc(s)} <button class="btn-plain btn-sm" data-say="${esc(s)}">🔊</button></div>
          ${it.board && it.alts && it.alts.length ? `<p class="small muted">אפשר גם: <span class="ltr">${[it.s].concat(it.alts).filter(x => x !== s).map(esc).join(' · ')}</span></p>` : ''}</div>`);
        bindSay(view.querySelector('#fb'));
        done = true;
        setNext();
        return;
      }

      // רישום שגיאות כתיב של מילים
      const wrongs = res.items.filter(x => x.t === 'wrong');
      wrongs.forEach(x => {
        const key = x.correct.toLowerCase() + '|' + x.user.toLowerCase();
        if (recorded.has(key)) return;
        recorded.add(key);
        const pat = E.classify(x.user, x.correct, LD());
        if (pat && pat !== 'other' || E.distance(x.user.toLowerCase(), x.correct.toLowerCase()) <= 3) {
          const info = wordInfo(x.correct) || {};
          S.recordError(x.correct, x.user, pat || 'other', { he: info.he, ctx: it.board ? undefined : s.replace(new RegExp('\\b' + x.correct.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'), '____') });
        }
      });

      if (attempt === 1) {
        fb(`<div class="feedback bad">
            <h3>❌ יש טעויות. תקן ונסה שוב</h3>
            <div class="sentence-view">${renderCompare(res, false)}</div>
            <p class="small muted">באדום: אותיות שגויות. <b>_</b> = אות חסרה. <b>___</b> = מילה חסרה. קו חוצה = מיותר.</p>
            <p class="small">תקן ולחץ "בדוק" שוב, או:</p>
            <button class="btn-ghost btn-wide" id="teachAll">📚 תלמד אותי איך כותבים</button>
          </div>`);
        attempt = 2;
      } else if (attempt === 2) {
        const hints = wrongs.map(x => {
          const pat = E.classify(x.user, x.correct, LD()) || 'other';
          const pi = patternInfo(pat);
          return `<li><b class="ltr">${esc(x.user)}</b>: <span class="pattern-tag">${esc(pi.name)}</span> ${esc(pi.hint)}</li>`;
        }).join('');
        const missingCount = res.items.filter(x => x.t === 'missing').length;
        // בלוח: רמז של אות ראשונה בכל מילה
        const skeleton = it.board ? E.tokenize(s).map(w => w[0] + w.slice(1).replace(/[\p{L}]/gu, '_')).join(' ') : '';
        fb(`<div class="feedback warn">
            <h3>💡 רמזים</h3>
            <div class="sentence-view">${renderCompare(res, false)}</div>
            ${skeleton ? `<p class="small">שלד התשובה:</p><div class="sentence-view ltr" style="letter-spacing:2px">${esc(skeleton)}</div>` : ''}
            <ul>${hints}${missingCount ? `<li>חסרות ${missingCount} מילים.${it.board ? '' : ' הקשב שוב 🔊'}</li>` : ''}</ul>
            <button class="btn-ghost btn-wide" id="teachAll">📚 תלמד אותי איך כותבים</button>
          </div>`);
        attempt = 3;
      } else {
        reveal(res, wrongs);
      }
      const tb = view.querySelector('#teachAll');
      if (tb) tb.addEventListener('click', () => reveal(res, wrongs));
    }

    // מציג את המשפט הנכון, ולכל מילה שגויה: פירוק לצלילים והסבר
    function reveal(res, wrongs) {
      const cards = wrongs.map(x => {
        const pat = E.classify(x.user, x.correct, LD()) || 'other';
        return `<div class="card" style="margin:10px 0 0">${teachHtml(x.user, x.correct, pat)}</div>`;
      }).join('');
      const cur = sentences[idx];
      fb(`<div class="feedback info">
          <h3>כך כותבים את המשפט:</h3>
          <div class="sentence-view">${renderCompare(res, true)} <button class="btn-plain btn-sm" data-say="${esc(cur.s)}">🔊</button></div>
          ${cur.board ? `<div class="sentence-view ltr"><b>${esc(cur.s)}</b></div>${cur.alts && cur.alts.length ? `<p class="small muted">אפשר גם: <span class="ltr">${cur.alts.map(esc).join(' · ')}</span></p>` : ''}${cur.why ? `<p class="tip">💡 ${esc(cur.why)}</p>` : ''}` : ''}
          ${cards}
          <p class="small muted">המילים שטעית בהן נשמרו ב"המילים שלי" לחזרה.</p>
        </div>`);
      bindSay(view.querySelector('#fb'));
      done = true;
      setNext();
    }

    function setNext() {
      const btn = view.querySelector('#check');
      btn.textContent = idx + 1 < sentences.length ? 'הבא ←' : 'סיום';
      btn.classList.add('btn-good');
      view.querySelector('#ans').readOnly = true;
      btn.focus();
    }

    function next() {
      idx++; attempt = 1;
      if (idx >= sentences.length) {
        if (onFinish) { S.logActivity('dictation-sentences', { total: sentences.length, first: firstOk }); onFinish(earned); return; }
        S.logActivity('dictation-sentences', { total: sentences.length, first: firstOk });
        view.innerHTML = `
          <div class="card center">
            <div style="font-size:54px">${firstOk === sentences.length ? '🏆' : '💪'}</div>
            <h2>סיימת!</h2>
            <p>${firstOk} מתוך ${sentences.length} משפטים מושלמים בניסיון הראשון · <span class="points-pop">+${earned}</span> נקודות</p>
          </div>
          <div class="row">
            <button class="btn-ghost" style="flex:1" id="again">שוב</button>
            <button style="flex:1" id="homeBtn">לבית</button>
          </div>`;
        view.querySelector('#homeBtn').addEventListener('click', () => { location.hash = '#home'; });
        view.querySelector('#again').addEventListener('click', () => again ? again() : router());
        return;
      }
      draw();
    }

    if (!sentences.length) {
      view.innerHTML = `<div class="card center"><p>אין משפטים ברמה ובנושא האלה.</p></div>`;
      return;
    }
    draw();
  }

  // ===================================================================
  // כרטיסיות: המילים שלי
  // ===================================================================
  function renderCards() {
    setTitle('המילים שלי', true);
    const due = S.dueCards();
    const all = S.allCards();
    const active = all.filter(c => !c.mastered);
    const mastered = all.filter(c => c.mastered);

    const fmtDue = c => {
      const days = Math.ceil((c.due - Date.now()) / 86400000);
      return days <= 0 ? 'עכשיו' : days === 1 ? 'מחר' : `בעוד ${days} ימים`;
    };

    view.innerHTML = `
      <div class="card">
        <h2>🃏 המילים שלי</h2>
        <p class="muted">כל מילה שטעית בה נכנסת לכאן. כל תשובה נכונה בניסיון ראשון מרחיקה את החזרה הבאה (יום, יומיים, 4, 8, 16). אחרי 5 הצלחות ברצף המילה <b>נכבשה</b> 🏆.</p>
        <div class="stats">
          <div class="stat"><b>${due.length}</b><span>לחזרה עכשיו</span></div>
          <div class="stat"><b>${active.length}</b><span>בתהליך</span></div>
          <div class="stat"><b>${mastered.length}</b><span>נכבשו</span></div>
        </div>
        <div style="height:14px"></div>
        <button class="btn-wide" id="startCards" ${due.length ? '' : 'disabled'}>${due.length ? `התחל חזרה (${Math.min(due.length, 15)})` : 'אין מילים לחזרה כרגע 👌'}</button>
      </div>
      ${active.length ? `
      <div class="card">
        <h3>בתהליך</h3>
        ${active.sort((a, b) => b.wrong - a.wrong).map(c => `
          <div class="example">
            <span class="ex-word">${esc(c.word)}</span>
            <span class="grow small">
              ${c.attempts && c.attempts.length ? `<span class="muted">כתבת: </span><span class="ltr strike">${esc(c.attempts[0])}</span>` : ''}
              ${c.pattern ? ` <span class="pattern-tag">${esc(patternName(c.pattern))}</span>` : ''}
              <br><span class="muted">טעויות: ${c.wrong} · קופסה ${c.box}/5 · חזרה: ${fmtDue(c)}</span>
            </span>
            <button class="btn-plain" data-say="${esc(c.word)}">🔊</button>
          </div>`).join('')}
      </div>` : ''}
      ${mastered.length ? `<div class="card"><h3>🏆 נכבשו</h3><div class="chips">${mastered.map(c => `<span class="chip ltr">${esc(c.word)}</span>`).join('')}</div></div>` : ''}`;

    view.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
    const startBtn = view.querySelector('#startCards');
    startBtn.addEventListener('click', () => {
      const items = shuffle(due.slice(0, 15)).map(c => ({ word: c.word, he: c.he || (wordInfo(c.word) || {}).he, ctx: c.ctx }));
      startWordSession(items, { cards: true, kind: 'cards', again: () => { location.hash = '#cards'; router(); } });
    });
  }

  // ===================================================================
  // שיעורי כללים
  // ===================================================================
  function errorsForRule(ruleId) {
    const L = S.lang();
    let n = 0;
    for (const [key, v] of Object.entries(L.patterns)) {
      if (patternRule(key) === ruleId) n += Math.max(0, v.errors - (v.fixed || 0));
    }
    return n;
  }

  function renderRules() {
    setTitle('שיעורי כללים', true);
    const rules = LD().rules;
    const item = r => {
      const n = errorsForRule(r.id);
      return `<a class="list-item" href="#rule/${r.id}"><span class="ic">${r.icon}</span><span class="grow"><b>${esc(r.title)}</b></span>${n ? `<span class="count">${n}</span>` : ''}<span class="muted">‹</span></a>`;
    };
    view.innerHTML = `
      <div class="card"><h2>📖 שיעורי כללים</h2><p class="muted" style="margin:0">כל שיעור: הסבר קצר בעברית, דוגמאות, טריקים לזכירה ותרגול. המספר האדום = כמה שגיאות היו לך מהסוג הזה.</p></div>
      <h3>✍️ איות</h3>
      ${rules.filter(r => r.group === 'spelling').map(item).join('')}
      <h3>🧩 דקדוק</h3>
      ${rules.filter(r => r.group === 'grammar').map(item).join('')}`;
  }

  function renderRule(id) {
    const r = ruleById(id);
    if (!r) { location.hash = '#rules'; return; }
    setTitle(r.title, true);
    view.innerHTML = `
      <div class="card">
        <h2>${r.icon} ${esc(r.title)}</h2>
        <div class="rule-body">${r.body}</div>
      </div>
      ${r.examples ? `<div class="card"><h3>דוגמאות</h3>${r.examples.map(([w, ex]) => `
        <div class="example"><button class="btn-plain" data-say="${esc(w)}">🔊</button><span class="ex-word">${esc(w)}</span><span class="small">${esc(ex)}</span></div>`).join('')}</div>` : ''}
      ${r.exceptions ? `<div class="card"><h3>⚠️ יוצאים מן הכלל</h3><p style="margin:0">${esc(r.exceptions)}</p></div>` : ''}
      <div class="row">
        ${r.words ? `<a class="btn" style="flex:1" href="#drill/${r.id}">✍️ תרגל את הכלל (הכתבה)</a>` : ''}
        ${r.quiz ? `<a class="btn ${r.words ? 'btn-ghost' : ''}" style="flex:1" href="#quiz/${r.id}">❓ חידון</a>` : ''}
      </div>`;
    view.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
  }

  function renderRuleDrill(id) {
    const r = ruleById(id);
    if (!r || !r.words) { location.hash = '#rules'; return; }
    setTitle('תרגול: ' + r.title, true);
    const run = () => {
      const items = shuffle(r.words).slice(0, 10).map(w => { const i = wordInfo(w); return { word: w, he: i ? i.he : '' }; });
      startWordSession(items, { kind: 'rule:' + id, again: run });
    };
    run();
  }

  function renderQuiz(id) {
    const r = ruleById(id);
    if (!r || !r.quiz) { location.hash = '#rules'; return; }
    setTitle('חידון: ' + r.title, true);
    const qs = shuffle(r.quiz);
    let i = 0, score = 0, answered = false;
    function draw() {
      const q = qs[i];
      answered = false;
      view.innerHTML = `
        <div class="session-top"><span class="small muted">${i + 1} / ${qs.length}</span><div class="progress"><div style="width:${i / qs.length * 100}%"></div></div></div>
        <div class="card">
          <div class="quiz-q">${esc(q.q).replace('___', '<b>_____</b>')}</div>
          <div class="options">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>
          <div id="fb"></div>
        </div>`;
      view.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => choose(+b.dataset.k, b)));
    }
    function choose(k, btn) {
      if (answered) return;
      answered = true;
      const q = qs[i];
      const btns = view.querySelectorAll('.opt');
      btns[q.a].classList.add('right');
      if (k === q.a) { score++; points(5); }
      else {
        btn.classList.add('wrong');
        S.recordPattern(r.group === 'grammar' ? r.id : 'homophone');
      }
      speak(q.q.replace('___', q.opts[q.a]));
      view.querySelector('#fb').innerHTML = `<div style="height:12px"></div><button class="btn-wide ${k === q.a ? 'btn-good' : ''}" id="nx">${i + 1 < qs.length ? 'הבא ←' : 'סיום'}</button>`;
      view.querySelector('#nx').addEventListener('click', () => {
        i++;
        if (i < qs.length) draw();
        else {
          const L = S.lang();
          L.quizBest[id] = Math.max(L.quizBest[id] || 0, score);
          S.logActivity('quiz', { id, score, total: qs.length });
          view.innerHTML = `<div class="card center"><div style="font-size:54px">${score === qs.length ? '🏆' : '💪'}</div><h2>${score} / ${qs.length}</h2>
            <div class="row" style="justify-content:center"><a class="btn btn-ghost" href="#rule/${id}">חזרה לכלל</a><button id="again">שוב</button></div></div>`;
          view.querySelector('#again').addEventListener('click', () => renderQuiz(id));
        }
      });
    }
    draw();
  }

  // ===================================================================
  // תרגול ממוקד לפי דפוס (ממפת השגיאות)
  // ===================================================================
  function renderPracticePattern(key) {
    setTitle('תרגול ממוקד: ' + patternName(key), true);
    const ruleId = patternRule(key);
    const r = ruleById(ruleId);
    if (r && r.group === 'grammar' && r.quiz) { location.replace('#quiz/' + r.id); return; }
    if (key === 'homophone') { location.replace('#quiz/r_homophones'); return; }
    const run = () => {
      const mine = S.allCards().filter(c => !c.mastered && c.pattern === key).map(c => ({ word: c.word, he: c.he || (wordInfo(c.word) || {}).he, ctx: c.ctx }));
      const bank = LD().words.filter(w => w.p === key).map(w => ({ word: w.w, he: w.he }));
      const fromRule = r && r.words ? r.words.map(w => ({ word: w, he: (wordInfo(w) || {}).he })) : [];
      const seen = new Set();
      const items = [];
      for (const it of shuffle(mine).concat(shuffle(bank), shuffle(fromRule))) {
        const k = it.word.toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k); items.push(it);
        if (items.length >= 10) break;
      }
      startWordSession(items, { kind: 'practice:' + key, again: run });
    };
    run();
  }

  // ===================================================================
  // כתיבה חופשית עם LanguageTool
  // ===================================================================
  let lastWriteText = '';
  function renderWrite() {
    setTitle('כתיבה חופשית', true);
    const level = getLevel();
    const prompts = LD().writePrompts;
    let prompt = shuffle(prompts.filter(p => p.lvl === level).concat(prompts))[0];

    view.innerHTML = `
      <div class="card">
        <h2>📝 כתיבה חופשית</h2>
        <p class="muted small" style="margin-top:0">כתוב ב${LD().nameHe}, ולחץ "בדוק". כל שגיאה תקבל הסבר ותקושר לכלל, ומילים שגויות יישמרו לחזרה.</p>
        <div class="feedback info" style="margin:0 0 12px">
          <div class="row"><b>נושא לכתיבה:</b><span class="spacer"></span><button class="btn-plain btn-sm" id="newPrompt">🔄 נושא אחר</button></div>
          <div class="ltr" id="promptText">${esc(prompt.p)}</div>
        </div>
        <textarea id="txt" class="ltr" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" placeholder="Start writing here...">${esc(lastWriteText)}</textarea>
        ${accentBarHtml()}
        <div class="row small muted" style="margin-top:6px"><span id="wc">0 מילים</span></div>
        <div style="height:10px"></div>
        <button class="btn-wide" id="checkBtn">🔍 בדוק</button>
      </div>
      <div id="results"></div>
      <p class="small muted center">הבדיקה נעשית על ידי LanguageTool. הטקסט נשלח לשרת שלהם לבדיקה.</p>`;

    const txt = view.querySelector('#txt');
    const wc = view.querySelector('#wc');
    const countWords = () => { const n = (txt.value.match(/\S+/g) || []).length; wc.textContent = `${n} מילים`; return n; };
    txt.addEventListener('input', () => { lastWriteText = txt.value; countWords(); });
    countWords();
    view.querySelector('#newPrompt').addEventListener('click', () => {
      prompt = shuffle(prompts)[0];
      view.querySelector('#promptText').textContent = prompt.p;
    });
    view.querySelector('#checkBtn').addEventListener('click', () => checkText(txt, countWords));
  }

  let lastCheckedText = null;
  async function checkText(txt, countWords) {
    const text = txt.value;
    const resultsEl = view.querySelector('#results');
    const btn = view.querySelector('#checkBtn');
    if (text.trim().length < 3) { txt.focus(); return; }
    btn.disabled = true;
    btn.textContent = 'בודק...';
    resultsEl.innerHTML = '';
    let data;
    try {
      const body = new URLSearchParams({ text, language: LD().ltLang });
      const res = await fetch('https://api.languagetool.org/v2/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body
      });
      if (res.status === 429) throw new Error('rate');
      if (!res.ok) throw new Error('http ' + res.status);
      data = await res.json();
    } catch (e) {
      btn.disabled = false;
      btn.textContent = '🔍 בדוק';
      resultsEl.innerHTML = `<div class="card feedback bad">${e.message === 'rate'
        ? 'יותר מדי בדיקות בדקה האחרונה. חכה רגע ונסה שוב.'
        : 'הבדיקה נכשלה. בדוק שיש חיבור לאינטרנט ונסה שוב.'}</div>`;
      return;
    }
    btn.disabled = false;
    btn.textContent = '🔍 בדוק שוב';

    const matches = (data.matches || []).sort((a, b) => a.offset - b.offset);
    const isNewText = text !== lastCheckedText;
    lastCheckedText = text;

    const typeOf = m => {
      const cat = (m.rule && m.rule.category && m.rule.category.id) || '';
      const it = (m.rule && m.rule.issueType) || '';
      if (cat === 'TYPOS' || it === 'misspelling') return 'spell';
      if (cat === 'STYLE' || cat === 'REDUNDANCY' || cat === 'TYPOGRAPHY' || it === 'style' || it === 'whitespace') return 'style';
      return 'grammar';
    };
    const grammarRuleFor = m => {
      const cat = (m.rule && m.rule.category && m.rule.category.id) || '';
      const rid = (m.rule && m.rule.id) || '';
      if (cat === 'CASING') return 'r_capital';
      if (cat === 'CONFUSED_WORDS' || /CONFUSION|_ITS_|YOUR_YOU|THEIR|THAN_THEN/.test(rid)) return 'r_homophones';
      if (/A_VS_AN|ARTICLE|DT_/.test(rid)) return 'g_articles';
      if (/AGREEMENT|HE_VERB|DOES_|THERE_IS|PERS_PRON|NON3PRS|_SVA|SINGULAR|PLURAL/.test(rid)) return 'g_agreement';
      if (/TENSE|PAST|IRREGULAR|PARTICIPLE|DID_BASEFORM|VBD|VBN/.test(rid)) return 'g_tense';
      if (/PREP|_IN_|_ON_|_AT_/.test(rid)) return 'g_prepositions';
      if (cat === 'PUNCTUATION' || cat === 'TYPOGRAPHY' || /COMMA|APOS|WHITESPACE/.test(rid)) return 'g_punctuation';
      return null;
    };

    // טקסט מסומן
    let html = '', pos = 0;
    matches.forEach((m, i) => {
      if (m.offset < pos) return;
      html += esc(text.slice(pos, m.offset));
      html += `<span class="m-${typeOf(m)}" data-i="${i}">${esc(text.substr(m.offset, m.length)) || '&nbsp;'}</span>`;
      pos = m.offset + m.length;
    });
    html += esc(text.slice(pos));

    const words = countWords();
    if (isNewText && words >= 15) points(Math.min(30, 10 + Math.floor(words / 10) * 2));

    if (!matches.length) {
      resultsEl.innerHTML = `<div class="card feedback good"><h3>✅ לא נמצאו שגיאות!</h3><p style="margin:0">כל הכבוד. נסה נושא קשה יותר, או רמה גבוהה יותר.</p></div>`;
      S.logActivity('write', { words, errors: 0 });
      return;
    }

    const issues = matches.map((m, i) => {
      const type = typeOf(m);
      const wrong = text.substr(m.offset, m.length);
      const sug = m.replacements && m.replacements[0] ? m.replacements[0].value : '';
      let pattern = null, ruleId = null;
      if (type === 'spell' && sug) {
        pattern = E.classify(wrong, sug, LD()) || 'other';
        ruleId = patternInfo(pattern).rule;
        if (isNewText && (pattern === 'capital' || pattern === 'homophone')) {
          S.recordPattern(pattern);
        } else if (isNewText && /^[\p{L}']+$/u.test(sug)) {
          const sentence = text.slice(Math.max(0, text.lastIndexOf('.', m.offset) + 1), (text.indexOf('.', m.offset) + 1) || text.length).trim();
          const info = wordInfo(sug) || {};
          S.recordError(sug, wrong, pattern, { he: info.he, ctx: sentence.replace(wrong, '____') });
        }
      } else {
        ruleId = grammarRuleFor(m);
        if (isNewText && ruleId) {
          S.recordPattern(ruleId === 'r_homophones' ? 'homophone' : ruleId === 'r_capital' ? 'capital' : ruleId);
        }
      }
      const r = ruleId ? ruleById(ruleId) : null;
      const pinfo = pattern ? patternInfo(pattern) : null;
      const info = sug ? wordInfo(sug) : null;
      return `
        <div class="card issue ${type === 'spell' ? '' : type}">
          <div class="row">
            <span class="pattern-tag">${type === 'spell' ? '✍️ ' + esc(pinfo.name) : type === 'style' ? '🎨 סגנון / פיסוק' : '🧩 ' + (r ? esc(r.title) : 'דקדוק')}</span>
          </div>
          <div class="fix-line" style="margin:8px 0">
            <span class="strike">${esc(wrong) || '␣'}</span>
            ${sug ? ` → <b>${type === 'spell' ? E.markAnswer(wrong.toLowerCase() === sug.toLowerCase() ? wrong : wrong, sug) : esc(sug)}</b>` : ''}
          </div>
          ${info && info.syl ? `<div class="syl" style="text-align:left">${E.renderSyllables(info.syl)}</div>` : ''}
          ${pinfo ? `<p style="margin:6px 0">${esc(pinfo.hint)}</p>` : ''}
          ${info && info.tip ? `<p style="margin:6px 0">💡 ${esc(info.tip)}</p>` : ''}
          <p class="ltr small muted" style="margin:6px 0">${esc(m.message)}</p>
          ${type === 'spell' && sug && E.soundParts(sug, LD()) ? `<details class="teach-details"><summary>📚 תלמד אותי איך כותבים את <b class="ltr">${esc(sug)}</b></summary>${teachHtml(wrong, sug, pattern)}</details>` : ''}
          <div class="row">
            ${sug ? `<button class="btn-sm btn-ghost" data-apply="${i}">החל תיקון</button>` : ''}
            ${r ? `<a class="btn btn-plain btn-sm" href="#rule/${r.id}">📖 ${esc(r.title)}</a>` : ''}
            ${sug && type === 'spell' ? `<button class="btn-plain btn-sm" data-say="${esc(sug)}">🔊</button>` : ''}
          </div>
        </div>`;
    }).join('');

    const counts = { spell: 0, grammar: 0, style: 0 };
    matches.forEach(m => counts[typeOf(m)]++);
    if (isNewText) S.logActivity('write', { words, errors: matches.length });

    resultsEl.innerHTML = `
      <div class="card">
        <h3>נמצאו ${matches.length} הערות</h3>
        <p class="small" style="margin-top:0">
          <span class="m-spell">&nbsp;כתיב: ${counts.spell}&nbsp;</span>
          <span class="m-grammar">&nbsp;דקדוק: ${counts.grammar}&nbsp;</span>
          <span class="m-style">&nbsp;סגנון: ${counts.style}&nbsp;</span>
        </p>
        <div class="write-text">${html}</div>
      </div>
      ${issues}`;

    bindSay(resultsEl);
    resultsEl.querySelectorAll('[data-apply]').forEach(b => b.addEventListener('click', () => {
      const m = matches[+b.dataset.apply];
      const sug = m.replacements[0].value;
      // מחילים רק אם הטקסט לא השתנה מאז הבדיקה
      if (txt.value !== text) { toast('הטקסט השתנה. לחץ "בדוק" שוב'); return; }
      txt.value = text.slice(0, m.offset) + sug + text.slice(m.offset + m.length);
      lastWriteText = txt.value;
      lastCheckedText = txt.value;
      checkText(txt, countWords);
    }));
    resultsEl.querySelectorAll('.write-text [data-i]').forEach(sp => sp.addEventListener('click', () => {
      const cards = resultsEl.querySelectorAll('.issue');
      const target = cards[+sp.dataset.i];
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  }

  // ===================================================================
  // קריאה
  // ===================================================================
  function renderReadingList() {
    setTitle('קריאה', true);
    const level = getLevel();
    const L = S.lang();
    const list = LD().reading.slice().sort((a, b) => (a.lvl === level ? -1 : 0) - (b.lvl === level ? -1 : 0) || a.lvl - b.lvl);
    view.innerHTML = `
      <div class="card"><h2>📰 קטעי קריאה</h2><p class="muted" style="margin:0">לחץ על מילה כדי לראות תרגום ולשמוע אותה. בסוף כל קטע יש שאלות הבנה.</p></div>
      ${list.map(r => `
        <a class="list-item" href="#read/${r.id}">
          <span class="ic">${L.readDone[r.id] ? '✅' : '📄'}</span>
          <span class="grow"><b class="ltr">${esc(r.title)}</b><br><span class="level-tag">${LEVELS[r.lvl]}</span> <span class="small muted">${r.t === 'work' ? 'עבודה' : 'יומיומי'}</span></span>
          ${L.readDone[r.id] ? `<span class="small muted">${L.readDone[r.id]}/${r.questions.length}</span>` : ''}
          <span class="muted">‹</span>
        </a>`).join('')}`;
  }

  function renderRead(id) {
    const r = LD().reading.find(x => x.id === id);
    if (!r) { location.hash = '#reading'; return; }
    setTitle(r.title, true);
    const tokens = r.text.split(/(\s+)/);
    const glossKey = w => {
      const g = r.gloss;
      const lw = w.toLowerCase();
      if (g[lw]) return lw;
      for (const suf of ['s', 'es', 'ed', 'd', 'ing', 'ly']) {
        if (lw.endsWith(suf) && g[lw.slice(0, -suf.length)]) return lw.slice(0, -suf.length);
      }
      return null;
    };
    const textHtml = tokens.map(t => {
      if (/^\s+$/.test(t)) return t;
      const m = t.match(/^([^\p{L}']*)([\p{L}'’]+)([^\p{L}']*)$/u);
      if (!m) return esc(t);
      const word = m[2].replace(/^'|'$/g, '');
      const g = glossKey(word);
      return `${esc(m[1])}<span class="w ${g ? 'g' : ''}" data-w="${esc(word)}">${esc(m[2])}</span>${esc(m[3])}`;
    }).join('');

    view.innerHTML = `
      <div class="card">
        <div class="row"><span class="level-tag">${LEVELS[r.lvl]}</span><span class="spacer"></span>
          <button class="btn-sm btn-ghost" id="readAll">🔊 הקרא</button>
          <button class="btn-sm btn-ghost" id="readSlow">🐢 לאט</button>
          <button class="btn-sm btn-ghost" id="stop">⏹</button>
        </div>
        <h2 class="ltr" style="margin-top:10px">${esc(r.title)}</h2>
        <div class="reading-text">${textHtml}</div>
        <p class="small muted">מילים עם קו מנוקד: יש להן תרגום מוכן. אפשר ללחוץ על כל מילה.</p>
      </div>
      <div class="card">
        <h3>שאלות הבנה</h3>
        ${r.questions.map((q, qi) => `
          <div style="margin-bottom:16px">
            <div class="quiz-q" style="font-size:18px;margin-bottom:8px">${qi + 1}. ${esc(q.q)}</div>
            <div class="options">${q.opts.map((o, k) => `<button class="opt" data-q="${qi}" data-k="${k}">${esc(o)}</button>`).join('')}</div>
          </div>`).join('')}
        <div id="readResult"></div>
      </div>`;

    view.querySelector('#readAll').addEventListener('click', () => speak(r.text));
    view.querySelector('#readSlow').addEventListener('click', () => speak(r.text, true));
    view.querySelector('#stop').addEventListener('click', stopSpeaking);

    view.querySelectorAll('.reading-text .w').forEach(sp => sp.addEventListener('click', () => {
      view.querySelectorAll('.reading-text .w.active').forEach(x => x.classList.remove('active'));
      sp.classList.add('active');
      const w = sp.dataset.w;
      const g = glossKey(w);
      const tr = g ? r.gloss[g] : null;
      const info = wordInfo(w);
      speak(w);
      const gt = `https://translate.google.com/?sl=${LD().translateCode}&tl=iw&text=${encodeURIComponent(w)}&op=translate`;
      openSheet(`
        <div class="row"><span class="word-big" style="margin:0">${esc(w)}</span><span class="spacer"></span><button class="btn-plain" id="sw">🔊</button></div>
        <p style="font-size:20px;margin:6px 0">${tr ? esc(tr) : (info ? esc(info.he) : '<span class="muted">אין תרגום במילון של הקטע</span>')}</p>
        ${info && info.syl ? `<div class="syl" style="text-align:left">${E.renderSyllables(info.syl)}</div>` : ''}
        <div class="row" style="margin-top:12px">
          <button class="btn-ghost" id="addCard">➕ הוסף למילים שלי</button>
          <a class="btn btn-plain" href="${gt}" target="_blank" rel="noopener">Google Translate ↗</a>
          <span class="spacer"></span>
          <button class="btn-plain" id="closeSheet">סגור</button>
        </div>`);
      sheet.querySelector('#sw').addEventListener('click', () => speak(w));
      sheet.querySelector('#closeSheet').addEventListener('click', closeSheet);
      sheet.querySelector('#addCard').addEventListener('click', () => {
        S.recordError(w, null, (info && info.p) || null, { he: tr || (info && info.he) });
        toast('נוספה למילים שלי');
        closeSheet();
      });
    }));

    const answers = {};
    view.querySelectorAll('.opt[data-q]').forEach(b => b.addEventListener('click', () => {
      const qi = +b.dataset.q, k = +b.dataset.k;
      if (answers[qi] !== undefined) return;
      answers[qi] = k;
      const q = r.questions[qi];
      const group = view.querySelectorAll(`.opt[data-q="${qi}"]`);
      group[q.a].classList.add('right');
      if (k !== q.a) b.classList.add('wrong'); else points(5);
      if (Object.keys(answers).length === r.questions.length) {
        const score = r.questions.filter((qq, i) => answers[i] === qq.a).length;
        const L = S.lang();
        L.readDone[r.id] = Math.max(L.readDone[r.id] || 0, score);
        S.save();
        S.logActivity('reading', { id: r.id, score });
        view.querySelector('#readResult').innerHTML = `<div class="feedback ${score === r.questions.length ? 'good' : 'info'}"><b>${score} / ${r.questions.length} נכונות</b></div>`;
      }
    }));
  }

  // ===================================================================
  // מפת השגיאות
  // ===================================================================
  function renderMap() {
    setTitle('מפת השגיאות שלי', true);
    const L = S.lang();
    const entries = Object.entries(L.patterns).map(([k, v]) => ({ k, errors: v.errors, fixed: v.fixed || 0, open: Math.max(0, v.errors - (v.fixed || 0)) }))
      .sort((a, b) => b.errors - a.errors);
    const total = entries.reduce((s, e) => s + e.errors, 0);
    const cards = S.allCards();
    const hardest = cards.filter(c => !c.mastered).sort((a, b) => b.wrong - a.wrong).slice(0, 10);

    if (!total) {
      view.innerHTML = `<div class="card center"><div style="font-size:54px">🗺️</div><h2>המפה עוד ריקה</h2>
        <p class="muted">אחרי כמה תרגולים תראה כאן באילו סוגי שגיאות אתה טועה הכי הרבה, ותקבל תרגול ממוקד לכל סוג.</p>
        <a class="btn" href="#dictation">להכתבה</a></div>`;
      return;
    }
    const max = entries[0].errors;
    view.innerHTML = `
      <div class="card">
        <h2>🗺️ איפה אני טועה</h2>
        <div class="stats">
          <div class="stat"><b>${total}</b><span>שגיאות שנרשמו</span></div>
          <div class="stat"><b>${cards.filter(c => !c.mastered).length}</b><span>מילים בתהליך</span></div>
          <div class="stat"><b>${cards.filter(c => c.mastered).length}</b><span>נכבשו</span></div>
        </div>
      </div>
      <div class="card">
        <h3>לפי סוג שגיאה</h3>
        ${entries.map(e => {
          const rid = patternRule(e.k);
          return `
          <div class="bar-row">
            <div class="row"><b>${esc(patternName(e.k))}</b><span class="spacer"></span><span class="small muted">${Math.round(e.errors / total * 100)}% · ${e.errors} שגיאות${e.fixed ? ` · ${e.fixed} תוקנו` : ''}</span></div>
            <div class="bar"><div style="width:${e.errors / max * 100}%"></div></div>
            <div class="row">
              <a class="btn btn-sm" href="#practice/${encodeURIComponent(e.k)}">✍️ תרגל</a>
              ${rid ? `<a class="btn btn-sm btn-ghost" href="#rule/${rid}">📖 הכלל</a>` : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
      ${hardest.length ? `<div class="card"><h3>המילים הכי קשות לי</h3>
        ${hardest.map(c => `<div class="example"><span class="ex-word">${esc(c.word)}</span>
          <span class="grow small">${c.attempts && c.attempts.length ? `כתבת: <span class="ltr strike">${c.attempts.map(esc).join(', ')}</span>` : ''}</span>
          <span class="count" style="background:var(--bad-soft);color:var(--bad);border-radius:20px;padding:1px 9px;font-weight:700;font-size:13px">${c.wrong}×</span></div>`).join('')}
      </div>` : ''}`;
  }

  // ===================================================================
  // הגדרות
  // ===================================================================
  function renderSettings() {
    setTitle('הגדרות', true);
    const set = S.settings();
    view.innerHTML = `
      <div class="card">
        <h3>רמה</h3>
        <div class="chips" id="lvl">${[1, 2, 3].map(l => `<button class="chip ${getLevel() === l ? 'on' : ''}" data-v="${l}">${LEVELS[l]}</button>`).join('')}</div>
      </div>
      <div class="card">
        <h3>מהירות הקראה</h3>
        <div class="row"><span>🐢</span><input type="range" id="rate" min="0.5" max="1.2" step="0.05" value="${set.rate || 0.9}" style="flex:1"><span>🐇</span></div>
        <button class="btn-ghost btn-sm" id="testVoice">🔊 נסה</button>
      </div>
      <div class="card">
        <h3>יעד יומי (נקודות)</h3>
        <div class="chips" id="goal">${[30, 50, 100, 150].map(g => `<button class="chip ${(set.goal || 50) === g ? 'on' : ''}" data-v="${g}">${g}</button>`).join('')}</div>
      </div>
      <div class="card">
        <h3>🤖 חיבור AI (אופציונלי)</h3>
        <p class="muted small">חיבור ל-Claude יוסיף הסבר אישי בעברית לכל שגיאה ותרגילים מותאמים. הכפתור יופעל בגרסה הבאה.</p>
        <button class="btn-ghost" disabled>חבר AI (בקרוב)</button>
      </div>
      <div class="card">
        <h3>פרופילים</h3>
        <a class="btn btn-ghost" href="#profiles">ניהול פרופילים</a>
      </div>
      <div class="card">
        <h3>גיבוי</h3>
        <p class="muted small">כרגע הנתונים נשמרים רק במכשיר הזה. סנכרון בין מכשירים יתווסף בהמשך. בינתיים אפשר לייצא ולייבא גיבוי.</p>
        <div class="row">
          <button class="btn-ghost" id="exp">⬇️ ייצוא גיבוי</button>
          <label class="btn btn-ghost">⬆️ ייבוא גיבוי<input type="file" id="imp" accept=".json,application/json" hidden></label>
        </div>
      </div>
      <div class="card">
        <h3>איפוס</h3>
        <button class="btn-bad btn-sm" id="reset">איפוס ההתקדמות בשפה הנוכחית</button>
      </div>
      <p class="center small muted">כותבים נכון · גרסה 0.5</p>`;

    view.querySelectorAll('#lvl .chip').forEach(b => b.addEventListener('click', () => { setLevel(+b.dataset.v); renderSettings(); }));
    view.querySelectorAll('#goal .chip').forEach(b => b.addEventListener('click', () => { S.setSetting('goal', +b.dataset.v); renderSettings(); }));
    view.querySelector('#rate').addEventListener('change', e => S.setSetting('rate', +e.target.value));
    view.querySelector('#testVoice').addEventListener('click', () => speak('This is how fast I will read.'));
    view.querySelector('#exp').addEventListener('click', () => {
      const blob = new Blob([S.exportData()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `kotvim-nachon-backup-${S.today()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    view.querySelector('#imp').addEventListener('change', e => {
      const f = e.target.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          if (!confirm('הייבוא יחליף את כל הנתונים במכשיר הזה. להמשיך?')) return;
          S.importData(rd.result);
          toast('הגיבוי שוחזר');
          location.hash = '#home'; router();
        } catch (err) { alert('הקובץ לא תקין'); }
      };
      rd.readAsText(f);
    });
    view.querySelector('#reset').addEventListener('click', () => {
      if (!confirm('למחוק את כל ההתקדמות, השגיאות והכרטיסיות בשפה הזו? אי אפשר לבטל.')) return;
      const d = S.pdata();
      delete d.langs[set.lang];
      S.save();
      toast('ההתקדמות אופסה');
      location.hash = '#home';
    });
  }

  // ---------- הפעלה ----------
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  router();
})();
