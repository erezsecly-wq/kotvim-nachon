// מסלול לימוד "כמו בבית ספר" (Phonics): איך כל צליל נכתב באותיות
// בנוסף: טבלת צלילים לפירוק כל מילה לחלקים ("תלמד אותי איך כותבים")
window.LANG_DATA = window.LANG_DATA || {};
window.LANG_DATA.en = window.LANG_DATA.en || {};

window.LANG_DATA.en.phonics = {
  // ---------- טבלת צירופי אותיות (מהארוך לקצר) ----------
  // g = האותיות, s = איך זה נשמע (בעברית), n = הסבר קצר, pos = רק בתחילת/סוף מילה
  graphemes: [
    { g: 'tion', s: 'שֶן', n: 'tion בסוף מילה נשמע "שֶן" (information, nation)' },
    { g: 'sion', s: 'ז׳ן / שֶן', n: 'sion בסוף מילה נשמע "ז׳ן" או "שֶן" (decision, mission)' },
    { g: 'cian', s: 'שֶן', n: 'cian = "שֶן" במקצועות של אנשים (musician)' },
    { g: 'ture', s: 'צ׳ר', n: 'ture בסוף מילה נשמע "צ׳ר" (picture, future)' },
    { g: 'ough', s: 'או / אַף / אוֹ', n: 'ough הוא הצירוף הכי מבלבל: through (או), enough (אַף), though (אוֹ), thought (או). צריך לזכור לכל מילה' },
    { g: 'augh', s: 'או', n: 'augh נשמע "או" (daughter, taught)' },
    { g: 'eigh', s: 'אֵיי', n: 'eigh נשמע "אֵיי" (eight, weight, neighbor)' },
    { g: 'igh', s: 'אַיי', n: 'igh נשמע "אַיי": ה-gh שקטות (night, light, high)' },
    { g: 'tch', s: 'צ׳', n: 'tch = "צ׳" אחרי תנועה קצרה (catch, watch)' },
    { g: 'dge', s: 'ג׳', n: 'dge = "ג׳" אחרי תנועה קצרה (bridge, edge). ה-d וה-e לא נשמעות לבד' },
    { g: 'air', s: 'אֶר', n: 'air נשמע "אֶר" (hair, chair)' },
    { g: 'ear', s: 'אִיר / אֶר', n: 'ear נשמע "אִיר" (hear) או "אֶר" (learn, early)' },
    { g: 'eau', s: 'יוּ / אוֹ', n: 'eau מהצרפתית (beautiful)' },
    { g: 'kn', s: 'נ', n: 'kn בתחילת מילה: ה-k שקטה (know, knife)', pos: 'start' },
    { g: 'wr', s: 'ר', n: 'wr בתחילת מילה: ה-w שקטה (write, wrong)', pos: 'start' },
    { g: 'mb', s: 'מ', n: 'mb בסוף מילה: ה-b שקטה (climb, thumb)', pos: 'end' },
    { g: 'gn', s: 'נ', n: 'gn: ה-g שקטה (sign, foreign)' },
    { g: 'gh', s: '— / פ', n: 'gh לרוב שקטה (night), ולפעמים נשמעת f (laugh)' },
    { g: 'sh', s: 'ש', n: 'sh = ש' },
    { g: 'ch', s: 'צ׳ / ק', n: 'ch נשמע "צ׳" (chip), ולפעמים "ק" במילים מיוונית (school, character)' },
    { g: 'th', s: 'ת׳', n: 'th = צליל שאין בעברית: הלשון בין השיניים (think, this)' },
    { g: 'ph', s: 'פ', n: 'ph = f (phone, photo) – מילים שהגיעו מיוונית' },
    { g: 'wh', s: 'ו', n: 'wh = w, ה-h כמעט לא נשמעת (what, which, when)' },
    { g: 'ck', s: 'ק', n: 'ck = k אחרי תנועה קצרה (back, duck)' },
    { g: 'ng', s: 'נג', n: 'ng = "נג" באף (sing, long)' },
    { g: 'qu', s: 'קוו', n: 'q תמיד מגיעה עם u: qu = "קוו" (quick, question)' },
    { g: 'ee', s: 'אִי', n: 'ee = "אִי" ארוכה (see, green)' },
    { g: 'ea', s: 'אִי / אֶ', n: 'ea לרוב "אִי" (sea, read), ולפעמים "אֶ" (bread, head)' },
    { g: 'ai', s: 'אֵיי', n: 'ai = "אֵיי" באמצע מילה (rain, wait)' },
    { g: 'ay', s: 'אֵיי', n: 'ay = "אֵיי" בסוף מילה (day, play)' },
    { g: 'oa', s: 'אוֹ', n: 'oa = "אוֹ" באמצע מילה (boat, road)' },
    { g: 'oo', s: 'אוּ', n: 'oo = "אוּ" (moon, book)' },
    { g: 'ou', s: 'אַאוּ / אוּ', n: 'ou לרוב "אַאוּ" (house, out). לפעמים אחרת (you, could)' },
    { g: 'ow', s: 'אַאוּ / אוֹ', n: 'ow בסוף מילה: "אַאוּ" (now, how) או "אוֹ" (snow, slow)' },
    { g: 'oi', s: 'אוֹי', n: 'oi = "אוֹי" באמצע מילה (coin)' },
    { g: 'oy', s: 'אוֹי', n: 'oy = "אוֹי" בסוף מילה (boy, enjoy)' },
    { g: 'au', s: 'או', n: 'au = "או" (because, August)' },
    { g: 'aw', s: 'או', n: 'aw = "או" (saw, draw)' },
    { g: 'ew', s: 'יוּ / אוּ', n: 'ew = "יוּ" (new, few)' },
    { g: 'ue', s: 'יוּ / אוּ', n: 'ue = "יוּ" בסוף מילה (blue, true)' },
    { g: 'ie', s: 'אִי / אַיי', n: 'ie = "אִי" (piece, believe) או "אַיי" (pie, tie)' },
    { g: 'ei', s: 'אִי / אֵיי', n: 'ei אחרי c = "אִי" (receive), אחרת לרוב "אֵיי" (eight)' },
    { g: 'ar', s: 'אָר', n: 'ar = "אָר" (car, start)' },
    { g: 'or', s: 'אוֹר', n: 'or = "אוֹר" (for, short)' },
    { g: 'er', s: 'אֶר', n: 'er = "אֶר" חלש. הכי נפוץ בסוף מילה (teacher, water)' },
    { g: 'ir', s: 'אֶר', n: 'ir נשמע בדיוק כמו er (bird, first) – צריך לזכור' },
    { g: 'ur', s: 'אֶר', n: 'ur נשמע בדיוק כמו er (turn, nurse) – צריך לזכור' },
    { g: 'ss', s: 'ס', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'll', s: 'ל', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'ff', s: 'פ', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'zz', s: 'ז', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'tt', s: 'ט', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'pp', s: 'פּ', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'rr', s: 'ר', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'mm', s: 'מ', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'nn', s: 'נ', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'dd', s: 'ד', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'bb', s: 'ב', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'gg', s: 'ג', n: 'אות כפולה נשמעת כמו אחת' },
    { g: 'cc', s: 'ק / קס', n: 'cc נשמע "ק" (accommodate) או "קס" לפני e/i (accept)' }
  ],
  // אותיות בודדות
  letters: {
    b: 'ב', d: 'ד', f: 'פ', h: 'ה', j: 'ג׳', k: 'ק', l: 'ל', m: 'מ', n: 'נ', p: 'פּ',
    q: 'ק', r: 'ר', s: 'ס', t: 'ט', v: 'ו (V)', w: 'ו (W)', x: 'קס', z: 'ז',
    a: 'אַ', e: 'אֶ', i: 'אִ', o: 'אָ', u: 'אַ'
  },
  longVowels: { a: 'אֵיי', e: 'אִי', i: 'אַיי', o: 'אוֹ', u: 'יוּ' },

  // ---------- מסלול הלימוד ----------
  // כל שיעור: הסבר, טבלת צלילים, ומילים לתרגול.
  // במילה: w=מילה, he=תרגום, g=הצירוף שעליו מתרגלים, d=כתיבים שגויים לבחירה (אם לא, נוצרים אוטומטית)
  lessons: [
    {
      id: 'p_short', icon: '🔤', title: 'שלב 1: התנועות הקצרות',
      body: `
        <p>באנגלית יש 5 אותיות תנועה: <b>a, e, i, o, u</b>. לכל אחת יש צליל <b>קצר</b> (הנפוץ ביותר) וצליל <b>ארוך</b> (כשהיא "אומרת את השם שלה").</p>
        <p>בשלב הזה לומדים את הצליל הקצר. הוא מופיע במילה קצרה של <b>עיצור, תנועה, עיצור</b>, כמו c<b>a</b>t או b<b>e</b>d.</p>
        <p><b>הטריק:</b> אמור את המילה לאט ושים לב לצליל באמצע. אַ = a, אֶ = e, אִ = i, אָ = o, ואַ "עמוקה" = u.</p>
        <p class="muted">שים לב: u ב-cup נשמעת כמו "אַ" קצרה, ולכן הכי קל להתבלבל בינה לבין a. צריך להקשיב טוב.</p>`,
      sounds: [['a', 'אַ', 'cat, map, hand'], ['e', 'אֶ', 'bed, ten, best'], ['i', 'אִ', 'sit, pig, milk'], ['o', 'אָ', 'hot, dog, stop'], ['u', 'אַ (עמוקה)', 'cup, bus, jump']],
      focus: ['a', 'e', 'i', 'o', 'u'],
      alts: { a: ['e', 'u'], e: ['i', 'a'], i: ['e', 'ee'], o: ['a', 'u'], u: ['a', 'o'] },
      words: [
        { w: 'map', he: 'מפה', g: 'a' }, { w: 'bag', he: 'תיק', g: 'a' }, { w: 'hand', he: 'יד', g: 'a' },
        { w: 'red', he: 'אדום', g: 'e' }, { w: 'ten', he: 'עשר', g: 'e' }, { w: 'best', he: 'הכי טוב', g: 'e' },
        { w: 'pig', he: 'חזיר', g: 'i' }, { w: 'milk', he: 'חלב', g: 'i' }, { w: 'list', he: 'רשימה', g: 'i' },
        { w: 'hot', he: 'חם', g: 'o' }, { w: 'stop', he: 'עצור', g: 'o' }, { w: 'job', he: 'עבודה', g: 'o' },
        { w: 'cup', he: 'כוס', g: 'u' }, { w: 'bus', he: 'אוטובוס', g: 'u' }, { w: 'jump', he: 'לקפוץ', g: 'u' }
      ]
    },
    {
      id: 'p_digraphs', icon: '🤝', title: 'שלב 2: שתי אותיות = צליל אחד',
      body: `
        <p>יש צלילים שאין להם אות משלהם, ולכן כותבים אותם עם <b>שתי אותיות ביחד</b>. חשוב לזכור אותם כ"חבילה":</p>
        <ul>
          <li><b>sh</b> = ש (ship, fish)</li>
          <li><b>ch</b> = צ׳ (chip, lunch)</li>
          <li><b>th</b> = ת׳. צליל שאין בעברית: הלשון בין השיניים (think, bath, this)</li>
          <li><b>ck</b> = ק, <b>בסוף</b> מילה קצרה אחרי תנועה קצרה (back, duck, black)</li>
          <li><b>wh</b> = ו, במילות שאלה (what, when, which, where)</li>
          <li><b>ph</b> = פ (phone, photo)</li>
          <li><b>ng</b> = "נג" באף (sing, long)</li>
        </ul>
        <p><b>טעות נפוצה:</b> לכתוב ס במקום sh (sip במקום ship), או k במקום ck (bak במקום back).</p>`,
      sounds: [['sh', 'ש', 'ship, fish'], ['ch', 'צ׳', 'chip, much'], ['th', 'ת׳', 'think, bath'], ['ck', 'ק', 'back, duck'], ['wh', 'ו', 'when, which'], ['ph', 'פ', 'phone'], ['ng', 'נג', 'sing, long']],
      focus: ['sh', 'ch', 'th', 'ck', 'wh', 'ph', 'ng'],
      alts: { sh: ['s', 'ch'], ch: ['sh', 'tch'], th: ['t', 'f'], ck: ['k', 'c'], wh: ['w', 'hw'], ph: ['f', 'p'], ng: ['n', 'gn'] },
      words: [
        { w: 'shop', he: 'חנות', g: 'sh' }, { w: 'fish', he: 'דג', g: 'sh' }, { w: 'wash', he: 'לשטוף', g: 'sh' },
        { w: 'chat', he: 'צ׳אט', g: 'ch' }, { w: 'much', he: 'הרבה', g: 'ch' }, { w: 'lunch', he: 'ארוחת צהריים', g: 'ch' },
        { w: 'think', he: 'לחשוב', g: 'th' }, { w: 'bath', he: 'אמבטיה', g: 'th' }, { w: 'thank', he: 'להודות', g: 'th' },
        { w: 'duck', he: 'ברווז', g: 'ck' }, { w: 'black', he: 'שחור', g: 'ck' }, { w: 'when', he: 'מתי', g: 'wh' },
        { w: 'which', he: 'איזה', g: 'wh' }, { w: 'phone', he: 'טלפון', g: 'ph' }, { w: 'long', he: 'ארוך', g: 'ng' }
      ]
    },
    {
      id: 'p_magic_e', icon: '🪄', title: 'שלב 3: E הקסם',
      body: `
        <p>כשמוסיפים <b>e בסוף</b> מילה קצרה, ה-e <b>לא נשמעת</b>, אבל היא "מכשפת" את התנועה שלפניה: התנועה הופכת ל<b>ארוכה</b> ו"אומרת את השם שלה".</p>
        <table class="snd-table">
          <tr><td class="ltr">cap → cap<b>e</b></td><td>אַ → <b>אֵיי</b></td></tr>
          <tr><td class="ltr">kit → kit<b>e</b></td><td>אִ → <b>אַיי</b></td></tr>
          <tr><td class="ltr">hop → hop<b>e</b></td><td>אָ → <b>אוֹ</b></td></tr>
          <tr><td class="ltr">cut → cut<b>e</b></td><td>אַ → <b>יוּ</b></td></tr>
        </table>
        <p><b>הכלל להכתבה:</b> אם שומעים תנועה ארוכה (אֵיי, אַיי, אוֹ, יוּ) במילה קצרה, כמעט תמיד צריך <b>e בסוף</b>. הסדר הוא תנועה, עיצור, e.</p>
        <p><b>דוגמה:</b> "טַיים" = <span class="ltr">t + i + m + <b>e</b> = time</span></p>`,
      sounds: [['a_e', 'אֵיי', 'cake, name'], ['i_e', 'אַיי', 'time, like'], ['o_e', 'אוֹ', 'home, note'], ['u_e', 'יוּ', 'cute, use']],
      words: [
        { w: 'cake', he: 'עוגה', d: ['cak', 'caik'] }, { w: 'name', he: 'שם', d: ['nam', 'naim'] },
        { w: 'late', he: 'מאוחר', d: ['lat', 'lait'] }, { w: 'make', he: 'לעשות', d: ['mak', 'maik'] },
        { w: 'time', he: 'זמן', d: ['tim', 'taim'] }, { w: 'like', he: 'לאהוב', d: ['lik', 'laik'] },
        { w: 'bike', he: 'אופניים', d: ['bik', 'baik'] }, { w: 'fine', he: 'בסדר', d: ['fin', 'fain'] },
        { w: 'home', he: 'בית', d: ['hom', 'houm'] }, { w: 'note', he: 'פתק', d: ['not', 'nout'] },
        { w: 'hope', he: 'תקווה', d: ['hop', 'houp'] }, { w: 'cute', he: 'חמוד', d: ['cut', 'kiut'] },
        { w: 'use', he: 'להשתמש', d: ['us', 'yuse'] }, { w: 'these', he: 'אלה', d: ['thes', 'theese'] }
      ]
    },
    {
      id: 'p_long_teams', icon: '👫', title: 'שלב 4: צוותי תנועות ארוכות',
      body: `
        <p>דרך נוספת לכתוב תנועה ארוכה: <b>שתי תנועות ביחד</b>. בדרך כלל שומעים רק את הראשונה, ובשמה.</p>
        <ul>
          <li><b>"אִי"</b> ארוכה: <b>ee</b> (see, green) או <b>ea</b> (sea, teach)</li>
          <li><b>"אֵיי"</b>: <b>ai</b> באמצע מילה (rain, wait), <b>ay</b> בסוף מילה (day, play)</li>
          <li><b>"אוֹ"</b>: <b>oa</b> באמצע מילה (boat, road), <b>ow</b> בסוף מילה (snow, slow)</li>
          <li><b>"אַיי"</b>: <b>igh</b> (night, light), או <b>y</b> בסוף מילה קצרה (my, fly)</li>
        </ul>
        <p><b>הכלל שעוזר הכי הרבה:</b> <b>ai / oa</b> באמצע מילה, <b>ay / ow</b> בסוף. לכן כותבים rain אבל day, ו-boat אבל snow.</p>
        <p><b>ee או ea?</b> אין כלל קבוע, וצריך לזכור. טריק: בזוגות של מילים שנשמעות אותו דבר, ea היא בדרך כלל המילה ה"גדולה": sea (ים) ⟵⟶ see (לראות), meat (בשר) ⟵⟶ meet (לפגוש).</p>`,
      sounds: [['ee / ea', 'אִי', 'green, teach'], ['ai / ay', 'אֵיי', 'rain, day'], ['oa / ow', 'אוֹ', 'boat, snow'], ['igh / y', 'אַיי', 'night, my']],
      focus: ['ee', 'ea', 'ai', 'ay', 'oa', 'ow', 'igh'],
      alts: { ee: ['ea', 'i'], ea: ['ee', 'e'], ai: ['ay', 'a'], ay: ['ai', 'ey'], oa: ['ow', 'o'], ow: ['oa', 'o'], igh: ['i', 'ie'] },
      words: [
        { w: 'green', he: 'ירוק', g: 'ee' }, { w: 'keep', he: 'לשמור', g: 'ee' }, { w: 'teach', he: 'ללמד', g: 'ea' },
        { w: 'clean', he: 'נקי', g: 'ea' }, { w: 'dream', he: 'חלום', g: 'ea' }, { w: 'wait', he: 'לחכות', g: 'ai' },
        { w: 'train', he: 'רכבת', g: 'ai' }, { w: 'play', he: 'לשחק', g: 'ay' }, { w: 'today', he: 'היום', g: 'ay' },
        { w: 'road', he: 'כביש', g: 'oa' }, { w: 'coat', he: 'מעיל', g: 'oa' }, { w: 'slow', he: 'איטי', g: 'ow' },
        { w: 'light', he: 'אור', g: 'igh' }, { w: 'night', he: 'לילה', g: 'igh' }, { w: 'high', he: 'גבוה', g: 'igh' }
      ]
    },
    {
      id: 'p_other_teams', icon: '🎶', title: 'שלב 5: עוד צוותי תנועות',
      body: `
        <ul>
          <li><b>oo</b> = "אוּ": moon, food, book, good</li>
          <li><b>"אַאוּ"</b>: <b>ou</b> באמצע מילה (house, out, sound), <b>ow</b> בסוף מילה (now, how, cow)</li>
          <li><b>"אוֹי"</b>: <b>oi</b> באמצע מילה (coin, point), <b>oy</b> בסוף מילה (boy, enjoy)</li>
          <li><b>"או"</b>: <b>au</b> באמצע מילה (because, August), <b>aw</b> בסוף מילה (saw, draw)</li>
          <li><b>"יוּ"</b>: <b>ew</b> (new, few) או <b>ue</b> (blue, true)</li>
        </ul>
        <p><b>שוב אותו כלל:</b> באמצע מילה כותבים עם <b>i / u</b> (oi, ou, au). בסוף מילה כותבים עם <b>y / w</b> (oy, ow, aw).</p>
        <p class="muted">למה? באנגלית מילה כמעט אף פעם לא נגמרת ב-i או u. לכן בסוף מילה הן מתחלפות ל-y ו-w.</p>`,
      sounds: [['oo', 'אוּ', 'moon, book'], ['ou / ow', 'אַאוּ', 'house, now'], ['oi / oy', 'אוֹי', 'coin, boy'], ['au / aw', 'או', 'because, saw'], ['ew / ue', 'יוּ', 'new, blue']],
      focus: ['oo', 'ou', 'ow', 'oi', 'oy', 'au', 'aw', 'ew', 'ue'],
      alts: { oo: ['u', 'ou'], ou: ['ow', 'au'], ow: ['ou', 'au'], oi: ['oy', 'oe'], oy: ['oi', 'oe'], au: ['aw', 'o'], aw: ['au', 'or'], ew: ['ue', 'oo'], ue: ['ew', 'oo'] },
      words: [
        { w: 'food', he: 'אוכל', g: 'oo' }, { w: 'book', he: 'ספר', g: 'oo' }, { w: 'good', he: 'טוב', g: 'oo' },
        { w: 'house', he: 'בית', g: 'ou' }, { w: 'sound', he: 'צליל', g: 'ou' }, { w: 'out', he: 'בחוץ', g: 'ou' },
        { w: 'how', he: 'איך', g: 'ow' }, { w: 'now', he: 'עכשיו', g: 'ow' }, { w: 'point', he: 'נקודה', g: 'oi' },
        { w: 'boy', he: 'ילד', g: 'oy' }, { w: 'enjoy', he: 'ליהנות', g: 'oy' }, { w: 'draw', he: 'לצייר', g: 'aw' },
        { w: 'August', he: 'אוגוסט', g: 'au' }, { w: 'new', he: 'חדש', g: 'ew' }, { w: 'blue', he: 'כחול', g: 'ue' }
      ]
    },
    {
      id: 'p_r_vowels', icon: '🏎️', title: 'שלב 6: תנועה + r',
      body: `
        <p>כשבא <b>r</b> אחרי תנועה, הוא משנה את הצליל שלה:</p>
        <ul>
          <li><b>ar</b> = "אָר": car, start, park</li>
          <li><b>or</b> = "אוֹר": for, short, morning</li>
          <li><b>er / ir / ur</b> = כולם "אֶר". <b>שלושתם נשמעים בדיוק אותו דבר!</b> her, bird, turn</li>
          <li><b>ear</b> = "אִיר" (hear, year) או "אֶר" (learn, early)</li>
          <li><b>air / are</b> = "אֶר": hair, chair, care, share</li>
        </ul>
        <p><b>איך יודעים אם er, ir או ur?</b></p>
        <ul>
          <li><b>er</b> הכי נפוץ, במיוחד <b>בסוף מילה</b>: teacher, water, after, never</li>
          <li><b>ir</b> נפוץ במילים קצרות: first, girl, bird, shirt, third</li>
          <li><b>ur</b> נפוץ במילים קצרות: turn, nurse, burn, Thursday</li>
        </ul>
        <p>אם לא בטוח, תנחש <b>er</b>. הוא נכון הכי הרבה פעמים.</p>`,
      sounds: [['ar', 'אָר', 'car, start'], ['or', 'אוֹר', 'for, short'], ['er / ir / ur', 'אֶר', 'her, bird, turn'], ['air / are', 'אֶר', 'hair, care']],
      focus: ['ar', 'or', 'er', 'ir', 'ur', 'air', 'are'],
      alts: { ar: ['er', 'or'], or: ['ar', 'our'], er: ['ir', 'ur'], ir: ['er', 'ur'], ur: ['er', 'ir'], air: ['are', 'ear'], are: ['air', 'ear'] },
      words: [
        { w: 'start', he: 'להתחיל', g: 'ar' }, { w: 'park', he: 'פארק', g: 'ar' }, { w: 'short', he: 'קצר', g: 'or' },
        { w: 'morning', he: 'בוקר', g: 'or' }, { w: 'teacher', he: 'מורה', g: 'er' }, { w: 'water', he: 'מים', g: 'er' },
        { w: 'never', he: 'אף פעם', g: 'er' }, { w: 'first', he: 'ראשון', g: 'ir' }, { w: 'girl', he: 'ילדה', g: 'ir' },
        { w: 'shirt', he: 'חולצה', g: 'ir' }, { w: 'turn', he: 'לפנות', g: 'ur' }, { w: 'nurse', he: 'אחות', g: 'ur' },
        { w: 'chair', he: 'כיסא', g: 'air' }, { w: 'share', he: 'לשתף', g: 'are' }, { w: 'learn', he: 'ללמוד', g: 'ear' }
      ]
    },
    {
      id: 'p_soft_cg', icon: '🧈', title: 'שלב 7: c ו-g רכות',
      body: `
        <p>לאותיות <b>c</b> ו-<b>g</b> יש שני צלילים. מה שקובע הוא <b>האות שבאה אחריהן</b>:</p>
        <table class="snd-table">
          <tr><td>לפני <b>e, i, y</b></td><td><b>c</b> = ס (city, nice, center) · <b>g</b> = ג׳ (gym, page, giant)</td></tr>
          <tr><td>לפני כל אות אחרת</td><td><b>c</b> = ק (cat, cup, clean) · <b>g</b> = ג (go, big, green)</td></tr>
        </table>
        <p><b>מה זה נותן בהכתבה?</b></p>
        <ul>
          <li>שומע "ס" <b>בסוף מילה</b> אחרי תנועה ארוכה? לרוב כותבים <b>ce</b>: nice, place, price, face</li>
          <li>שומע "ג׳" <b>בסוף מילה</b>? כותבים <b>ge</b> (page, large), או <b>dge</b> אחרי תנועה קצרה (bridge, edge)</li>
          <li>שומע "ק" לפני e/i? אי אפשר לכתוב c (זה ייקרא ס), אז כותבים <b>k</b>: keep, kid, kitchen</li>
        </ul>`,
      sounds: [['c + e/i/y', 'ס', 'city, nice'], ['c + אחר', 'ק', 'cat, cup'], ['g + e/i/y', 'ג׳', 'page, gym'], ['g + אחר', 'ג', 'go, big']],
      focus: ['ce', 'ci', 'cy', 'ge', 'dge', 'k'],
      alts: { ce: ['se', 'ss'], ci: ['si', 'ki'], cy: ['sy', 'ci'], ge: ['j', 'dge'], dge: ['ge', 'j'], k: ['c', 'ck'] },
      words: [
        { w: 'city', he: 'עיר', g: 'ci' }, { w: 'nice', he: 'נחמד', g: 'ce' }, { w: 'place', he: 'מקום', g: 'ce' },
        { w: 'price', he: 'מחיר', g: 'ce' }, { w: 'center', he: 'מרכז', g: 'ce' }, { w: 'page', he: 'עמוד', g: 'ge' },
        { w: 'large', he: 'גדול', g: 'ge' }, { w: 'bridge', he: 'גשר', g: 'dge' }, { w: 'edge', he: 'קצה', g: 'dge' },
        { w: 'keep', he: 'לשמור', g: 'k' }, { w: 'kitchen', he: 'מטבח', g: 'k' }, { w: 'bicycle', he: 'אופניים', g: 'cy' },
        { w: 'face', he: 'פנים', g: 'ce' }, { w: 'change', he: 'שינוי', g: 'ge' }
      ]
    },
    {
      id: 'p_syllables', icon: '✂️', title: 'שלב 8: לפרק מילה ארוכה להברות',
      body: `
        <p>מילה ארוכה היא כמה <b>מילים קטנות</b> (הברות) שמחוברות. במקום לזכור את כל המילה כצילום, כותבים <b>הברה אחרי הברה</b>.</p>
        <p><b>איך מוצאים הברות?</b> כל הברה כוללת <b>צליל תנועה אחד</b>. אפשר לשים יד מתחת לסנטר: בכל פעם שהסנטר יורד, זו הברה חדשה.</p>
        <p><b>שני הכללים החשובים:</b></p>
        <ul>
          <li><b>שני עיצורים באמצע</b>: חותכים ביניהם. <span class="ltr">nap·kin, but·ter, prob·lem, bas·ket</span>. ההברה הראשונה "סגורה", ולכן התנועה בה <b>קצרה</b>.</li>
          <li><b>עיצור אחד באמצע</b>: לרוב חותכים לפניו. <span class="ltr">ti·ger, pa·per, mu·sic, o·pen</span>. ההברה הראשונה "פתוחה", ולכן התנועה בה <b>ארוכה</b>.</li>
        </ul>
        <p><b>וזה גם ההסבר לאותיות הכפולות:</b> כדי שהתנועה תישאר קצרה צריך הברה סגורה, ולכן מכפילים: ha<b>pp</b>y, bu<b>tt</b>er, di<b>nn</b>er. בלי ההכפלה היה יוצא "הֵייפִּי".</p>
        <p><b>שיטת עבודה בהכתבה:</b> אמור את המילה לאט, הברה הברה, וכתוב כל הברה לפי הכללים מהשלבים הקודמים.</p>`,
      sounds: [['VC|CV', 'תנועה קצרה', 'nap·kin, but·ter'], ['V|CV', 'תנועה ארוכה', 'ti·ger, pa·per']],
      words: [
        { w: 'napkin', he: 'מפית', d: ['napkn', 'nappkin'] }, { w: 'butter', he: 'חמאה', d: ['buter', 'botter'] },
        { w: 'problem', he: 'בעיה', d: ['problim', 'proplem'] }, { w: 'basket', he: 'סל', d: ['baskit', 'bascket'] },
        { w: 'tiger', he: 'נמר', d: ['tigger', 'taiger'] }, { w: 'paper', he: 'נייר', d: ['papper', 'peiper'] },
        { w: 'music', he: 'מוזיקה', d: ['musik', 'muzic'] }, { w: 'open', he: 'פתוח', d: ['oppen', 'opan'] },
        { w: 'happy', he: 'שמח', d: ['hapy', 'happi'] }, { w: 'dinner', he: 'ארוחת ערב', d: ['diner', 'dinnar'] },
        { w: 'student', he: 'סטודנט', d: ['studant', 'stewdent'] }, { w: 'rabbit', he: 'ארנב', d: ['rabit', 'rabbet'] },
        { w: 'summer', he: 'קיץ', d: ['sumer', 'summar'] }, { w: 'yellow', he: 'צהוב', d: ['yelow', 'yello'] },
        { w: 'button', he: 'כפתור', d: ['buton', 'buttun'] }
      ]
    },
    {
      id: 'p_sight', icon: '📸', title: 'שלב 9: מילים "צילום" – לא לפי הכללים',
      body: `
        <p>יש מילים נפוצות מאוד שלא מתנהגות לפי הכללים. אותן באמת צריך לזכור כמו <b>צילום</b>. אתה כבר טוב בזה, אז נשתמש בזה בצורה מסודרת:</p>
        <ol>
          <li><b>תסתכל</b> על המילה, ושים לב לחלק ה"משוגע" (המודגש).</li>
          <li><b>תגיד</b> אותה בקול כמו שהיא כתובה, גם אם זה נשמע מוזר: "סַ-אִיד" (said), "בֶּה-קָאוּ-סֶה" (because).</li>
          <li><b>תכסה, תכתוב, תבדוק.</b></li>
        </ol>
        <table class="snd-table">
          <tr><td class="ltr">s<b>ai</b>d</td><td>נשמע "סֶד", אבל כתוב s-ai-d</td></tr>
          <tr><td class="ltr">w<b>a</b>s</td><td>נשמע "ווֹז", אבל כתוב עם a</td></tr>
          <tr><td class="ltr">bec<b>au</b>se</td><td>Big Elephants Can Always Understand Small Elephants</td></tr>
          <tr><td class="ltr">p<b>eo</b>ple</td><td>p-e-o-p-l-e: אמור "פֶּה-אוֹ-פְּל"</td></tr>
          <tr><td class="ltr"><b>o</b>ne</td><td>נשמע "וַואן", אבל כתוב o-n-e</td></tr>
          <tr><td class="ltr">d<b>oe</b>s</td><td>do + es</td></tr>
          <tr><td class="ltr">fr<b>ie</b>nd</td><td>a fri<b>end</b> till the <b>end</b></td></tr>
          <tr><td class="ltr">thei<b>r</b> / the<b>re</b></td><td>there כוללת here (מקום)</td></tr>
        </table>`,
      sounds: [],
      words: [
        { w: 'said', he: 'אמר', d: ['sed', 'sayd'], tip: 'say → said' },
        { w: 'was', he: 'היה', d: ['woz', 'wos'] },
        { w: 'were', he: 'היו', d: ['wer', 'whir'] },
        { w: 'because', he: 'כי', d: ['becouse', 'becuz'], tip: 'Big Elephants Can Always Understand Small Elephants' },
        { w: 'people', he: 'אנשים', d: ['peeple', 'pepole'], tip: 'פֶּה-אוֹ-פְּל' },
        { w: 'friend', he: 'חבר', d: ['frend', 'freind'], tip: 'a friend till the end' },
        { w: 'does', he: 'עושה', d: ['dose', 'duz'], tip: 'do + es' },
        { w: 'one', he: 'אחד', d: ['won', 'wan'] },
        { w: 'two', he: 'שתיים', d: ['tow', 'tu'] },
        { w: 'who', he: 'מי', d: ['hoo', 'whoo'] },
        { w: 'any', he: 'כלשהו', d: ['eny', 'enny'] },
        { w: 'many', he: 'הרבה', d: ['meny', 'menny'] },
        { w: 'again', he: 'שוב', d: ['agen', 'agian'] },
        { w: 'busy', he: 'עסוק', d: ['bizy', 'bisy'] },
        { w: 'women', he: 'נשים', d: ['wimen', 'wemen'] },
        { w: 'eyes', he: 'עיניים', d: ['ies', 'ayes'] },
        { w: 'buy', he: 'לקנות', d: ['bye', 'bay'] },
        { w: 'laugh', he: 'לצחוק', d: ['laf', 'lauf'] },
        { w: 'early', he: 'מוקדם', d: ['erly', 'urly'] },
        { w: 'answer', he: 'תשובה', d: ['anser', 'ansewr'] }
      ]
    }
  ]
};
