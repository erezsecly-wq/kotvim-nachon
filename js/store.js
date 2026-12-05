// שמירת נתונים: פרופילים, התקדמות, כרטיסיות. כרגע במכשיר (localStorage), בהמשך גם בענן (Firebase)
(function () {
  const KEY = 'lingua.v1';
  const DAY = 24 * 60 * 60 * 1000;
  // מרווחי חזרה לכרטיסיות (בימים) לפי "קופסה"
  const BOX_DAYS = [0, 1, 2, 4, 8, 16];
  const MASTERED_BOX = 5;

  const EMOJIS = ['🦊', '🐼', '🦁', '🐸', '🐙', '🦄', '🐧', '🐯', '🐨', '🦉'];

  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function yesterday() {
    const d = new Date(Date.now() - DAY);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { console.warn('load failed', e); }
    return { profiles: [], current: null, data: {} };
  }

  function save() {
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function newLangState() {
    return {
      points: 0, streak: 0, lastDay: null, todayPoints: 0, today: null,
      cards: {}, patterns: {}, history: [], readDone: {}, quizBest: {}
    };
  }

  function profile() {
    return state.profiles.find(p => p.id === state.current) || null;
  }

  function pdata() {
    const p = profile();
    if (!p) return null;
    if (!state.data[p.id]) state.data[p.id] = { settings: { lang: 'en', level: 2, rate: 0.9, goal: 50 }, langs: {} };
    return state.data[p.id];
  }

  function settings() { return pdata().settings; }

  function lang() {
    const d = pdata();
    const code = d.settings.lang;
    if (!d.langs[code]) d.langs[code] = newLangState();
    const L = d.langs[code];
    // איפוס נקודות יומיות ביום חדש
    if (L.today !== today()) { L.today = today(); L.todayPoints = 0; }
    return L;
  }

  function addProfile(name) {
    const id = 'p' + Date.now().toString(36);
    const emoji = EMOJIS[state.profiles.length % EMOJIS.length];
    state.profiles.push({ id, name: name.trim(), emoji });
    state.current = id;
    save();
    return id;
  }

  function removeProfile(id) {
    state.profiles = state.profiles.filter(p => p.id !== id);
    delete state.data[id];
    if (state.current === id) state.current = state.profiles[0] ? state.profiles[0].id : null;
    save();
  }

  function selectProfile(id) { state.current = id; save(); }

  function setSetting(k, v) { settings()[k] = v; save(); }

  // נקודות ורצף ימים
  function addPoints(n) {
    const L = lang();
    const t = today();
    if (L.lastDay !== t) {
      L.streak = L.lastDay === yesterday() ? L.streak + 1 : 1;
      L.lastDay = t;
    }
    L.points += n;
    L.todayPoints += n;
    save();
  }

  function currentStreak() {
    const L = lang();
    if (L.lastDay === today() || L.lastDay === yesterday()) return L.streak;
    return 0;
  }

  // רישום שגיאה: נכנסת לכרטיסיות ולמפת השגיאות
  function recordError(word, wrong, pattern, extra) {
    const L = lang();
    const key = word.toLowerCase();
    const c = L.cards[key] || { word, box: 0, due: 0, wrong: 0, right: 0, pattern, attempts: [] };
    c.word = word;
    c.box = 0;
    c.due = Date.now();
    c.wrong += 1;
    c.pattern = pattern || c.pattern;
    c.mastered = false;
    if (extra && extra.he) c.he = extra.he;
    if (extra && extra.ctx) c.ctx = extra.ctx;
    if (wrong) {
      c.attempts = [wrong].concat((c.attempts || []).filter(a => a !== wrong)).slice(0, 5);
    }
    L.cards[key] = c;
    if (pattern) {
      const ps = L.patterns[pattern] || { errors: 0, fixed: 0 };
      ps.errors += 1;
      L.patterns[pattern] = ps;
    }
    save();
  }

  // רישום סוג שגיאה במפה בלבד (בלי כרטיסייה), למשל דקדוק או אות גדולה
  function recordPattern(key) {
    const L = lang();
    const ps = L.patterns[key] || { errors: 0, fixed: 0 };
    ps.errors += 1;
    L.patterns[key] = ps;
    save();
  }

  // תוצאה בכרטיסייה: נכון בניסיון ראשון מקדם קופסה
  function cardResult(word, firstTry) {
    const L = lang();
    const key = word.toLowerCase();
    const c = L.cards[key];
    if (!c) return;
    if (firstTry) {
      c.box = Math.min(c.box + 1, MASTERED_BOX);
      c.right += 1;
      c.due = Date.now() + BOX_DAYS[c.box] * DAY;
      if (c.box >= MASTERED_BOX) {
        c.mastered = true;
        if (c.pattern && L.patterns[c.pattern]) L.patterns[c.pattern].fixed += 1;
      }
    } else {
      c.box = 0;
      c.due = Date.now();
    }
    save();
  }

  function dueCards() {
    const L = lang();
    const now = Date.now();
    return Object.values(L.cards).filter(c => !c.mastered && c.due <= now).sort((a, b) => a.due - b.due);
  }

  function allCards() { return Object.values(lang().cards); }

  function logActivity(type, detail) {
    const L = lang();
    L.history.unshift({ t: Date.now(), type, detail });
    L.history = L.history.slice(0, 200);
    save();
  }

  function exportData() { return JSON.stringify(state, null, 2); }
  function importData(json) {
    const obj = JSON.parse(json);
    if (!obj || !Array.isArray(obj.profiles) || typeof obj.data !== 'object') throw new Error('קובץ לא תקין');
    state = obj;
    save();
  }

  window.Store = {
    get state() { return state; },
    profile, pdata, settings, lang, addProfile, removeProfile, selectProfile, setSetting,
    addPoints, currentStreak, recordError, recordPattern, cardResult, dueCards, allCards, logActivity,
    exportData, importData, save, today
  };
})();
