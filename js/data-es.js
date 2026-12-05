// ספרדית מאפס: מסלול מתחילים, כללים, מילים, משפטים וקטעי קריאה
window.LANG_DATA = window.LANG_DATA || {};

(function () {
  const ES = {
    code: 'es',
    name: 'Español',
    nameHe: 'ספרדית',
    flag: '🇪🇸',
    ttsLang: 'es-ES',
    ltLang: 'es',
    translateCode: 'es',
    beginner: true,
    accents: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
    welcome: 'ספרדית היא שפה "הוגנת": כמעט תמיד כותבים בדיוק כמו ששומעים. מתחילים מהצלילים, ותוך כמה שיעורים כבר כותבים משפטים ראשונים.',
    courseIntro: 'מסלול מאפס: קודם <b>הצלילים והאותיות</b> (בספרדית כמעט כל אות נשמעת תמיד אותו דבר), ואחר כך <b>מילים ומשפטים</b> לפי נושאים: היכרות, מספרים, עבודה במפעל, זמנים ונסיעות. בכל שיעור שומעים, רואים את התרגום, מבטאים וכותבים.',

    patterns: {
      accent:    { name: 'סימן הטעמה (tilde)', hint: 'האותיות נכונות, אבל חסר (או מיותר) סימן ההטעמה: á é í ó ú או ñ.', rule: 'r_es_accent' },
      silent:    { name: 'h שקטה', hint: 'יש במילה h שלא שומעים בכלל. היא עדיין נכתבת!', rule: 'r_es_h' },
      sound:     { name: 'צליל עם כמה כתיבים', hint: 'הצליל נכון, אבל הוא נכתב באות אחרת: b/v, c/z/s, ll/y, j/g.', rule: 'r_es_sounds' },
      double:    { name: 'rr / ll / cc', hint: 'בדוק אם צריך אות כפולה: rr (ר מתגלגלת), ll (י), cc (קס).', rule: 'r_es_sounds' },
      vowel:     { name: 'תנועות', hint: 'אחת התנועות לא נכונה. בספרדית כל תנועה נשמעת תמיד אותו דבר: a=אַ, e=אֶ, i=אִי, o=אוֹ, u=אוּ.', rule: 'r_es_vowels' },
      homophone: { name: 'מילים שנשמעות אותו דבר', hint: 'יש מילה שנשמעת אותו דבר עם משמעות אחרת (tú/tu, sí/si, a/ha).', rule: 'r_es_accent' },
      capital:   { name: 'אות גדולה', hint: 'בספרדית ימים, חודשים ושפות נכתבים באות קטנה (lunes, enero, español).', rule: 'r_method' },
      swap:      { name: 'אותיות שהתחלפו', hint: 'שתי אותיות התחלפו במקום. קרא לאט אות-אות.', rule: 'r_method' },
      missing:   { name: 'אות חסרה', hint: 'חסרה אות. אמור את המילה לאט, הברה-הברה: בספרדית שומעים כמעט כל אות.', rule: 'r_method' },
      extra:     { name: 'אות מיותרת', hint: 'יש אות מיותרת. אמור את המילה לאט ובדוק כל הברה.', rule: 'r_method' },
      other:     { name: 'שגיאת כתיב', hint: 'אמור את המילה לאט, הברה-הברה, וכתוב כל צליל.', rule: 'r_method' },
      grammar:   { name: 'דקדוק', hint: '', rule: 'g_es_gender' }
    },
    homophones: [['tú', 'tu'], ['él', 'el'], ['sí', 'si'], ['más', 'mas'], ['té', 'te'], ['mí', 'mi'], ['a', 'ha'], ['hay', 'ahí', 'ay'], ['echo', 'hecho'], ['tubo', 'tuvo'], ['vaya', 'valla'], ['haber', 'a ver']],
    soundPairs: [['b', 'v'], ['ll', 'y'], ['c', 'z'], ['z', 's'], ['c', 's'], ['j', 'g'], ['qu', 'k'], ['c', 'k'], ['y', 'i']],
    // h שקטה בכל מקום
    silentAt: (c, i) => c[i] === 'h',

    rules: [
      {
        id: 'r_method', group: 'spelling', icon: '🧠', title: 'שיטה: איך לומדים מילה חדשה',
        body: `
          <p>לכל מילה חדשה עושים את חמשת הצעדים, כי ככה המוח קולט שפה הכי מהר:</p>
          <ol>
            <li><b>שומעים</b> אותה (🔊), פעמיים. פעם אחת לאט (🐢).</li>
            <li><b>אומרים</b> אותה בקול, הברה-הברה: <span class="ltr">gra·cias</span>.</li>
            <li><b>מבינים</b> אותה: רואים את התרגום ומדמיינים מצב שבו משתמשים בה.</li>
            <li><b>כותבים</b> אותה מהזיכרון, בלי להסתכל.</li>
            <li><b>חוזרים</b> עליה מחר, ושוב בעוד כמה ימים. את זה הכרטיסיות עושות בשבילך.</li>
          </ol>
          <p><b>החדשות הטובות:</b> בספרדית כמעט תמיד כותבים בדיוק כמו ששומעים. אם אמרת נכון, כנראה תכתוב נכון.</p>`,
        examples: [['gracias', 'gra-cias: תודה'], ['buenos días', 'בּוּאֶנוֹס דִיאַס: בוקר טוב']]
      },
      {
        id: 'r_es_vowels', group: 'spelling', icon: '🔤', title: 'חמש התנועות (תמיד אותו צליל)',
        body: `
          <p>בספרדית יש 5 תנועות, ו<b>כל אחת נשמעת תמיד אותו דבר</b> (לא כמו באנגלית!):</p>
          <table class="snd-table"><tr><td class="ltr"><b>a</b></td><td>אַ</td><td class="ltr">casa</td></tr><tr><td class="ltr"><b>e</b></td><td>אֶ</td><td class="ltr">mesa</td></tr><tr><td class="ltr"><b>i</b></td><td>אִי</td><td class="ltr">sí</td></tr><tr><td class="ltr"><b>o</b></td><td>אוֹ</td><td class="ltr">oro</td></tr><tr><td class="ltr"><b>u</b></td><td>אוּ</td><td class="ltr">uno</td></tr></table>
          <p>אין תנועות "בולעות" ואין e שקטה. כל תנועה נשמעת, ולכן כל תנועה נכתבת.</p>`,
        examples: [['casa', 'קַאסַה: בית'], ['mesa', 'מֶסַה: שולחן'], ['uno', 'אוּנוֹ: אחד']],
        words: ['casa', 'mesa', 'agua', 'uno', 'tres', 'noche']
      },
      {
        id: 'r_es_accent', group: 'spelling', icon: '´', title: 'סימן ההטעמה (tilde): á é í ó ú',
        body: `
          <p>הקו הקטן מעל תנועה (<b>tilde</b>) מסמן איפה ה<b>טעם</b> של המילה, כלומר איזו הברה אומרים חזק.</p>
          <p><b>הכלל הבסיסי:</b></p>
          <ul>
            <li>מילה שנגמרת ב<b>תנועה, n או s</b>: הטעם הרגיל הוא בהברה <b>הלפני אחרונה</b> (<span class="ltr">ca·sa, ha·blan</span>). אין צורך בסימן.</li>
            <li>מילה שנגמרת ב<b>עיצור אחר</b>: הטעם הרגיל הוא בהברה <b>האחרונה</b> (<span class="ltr">ha·blar, ciu·dad</span>). אין צורך בסימן.</li>
            <li>אם הטעם <b>לא במקום הרגיל</b>, כותבים סימן: <span class="ltr">ca·fé, a·quí, ár·bol, te·lé·fo·no</span>.</li>
          </ul>
          <p><b>טריק:</b> אמור את המילה בקול ושים לב איפה אתה "דופק". אם זה לא המקום הרגיל, צריך tilde.</p>
          <p><b>סימן שמבדיל משמעות:</b> <span class="ltr">tú</span> (אתה) / <span class="ltr">tu</span> (שלך), <span class="ltr">sí</span> (כן) / <span class="ltr">si</span> (אם), <span class="ltr">él</span> (הוא) / <span class="ltr">el</span> (ה-).</p>
          <p><b>מילות שאלה</b> תמיד עם סימן: <span class="ltr">¿qué? ¿cómo? ¿dónde? ¿cuándo?</span></p>
          <p class="small muted">במחשב: יש סרגל אותיות מיוחדות מתחת לתיבת הכתיבה. בטלפון: לחיצה ארוכה על האות.</p>`,
        examples: [['café', 'קַפֶה: הטעם בסוף, למרות שנגמר בתנועה'], ['teléfono', 'טֶלֶפוֹנוֹ: הטעם על לֶ'], ['inglés', 'אִינְגְלֶס: נגמר ב-s אבל הטעם בסוף']],
        words: ['café', 'teléfono', 'inglés', 'también', 'aquí', 'árbol', 'miércoles', 'reunión', 'máquina', 'sábado'],
        quiz: [
          { q: '¿___ eres? (מי אתה?)', opts: ['Quién', 'Quien'], a: 0 },
          { q: '___ tienes razón. (אתה צודק)', opts: ['Tú', 'Tu'], a: 0 },
          { q: 'Es ___ coche. (זה הרכב שלך)', opts: ['tú', 'tu'], a: 1 },
          { q: '___, gracias. (כן, תודה)', opts: ['Sí', 'Si'], a: 0 },
          { q: '___ llueve, no salgo. (אם יורד גשם...)', opts: ['Sí', 'Si'], a: 1 },
          { q: 'Un ___ con leche. (קפה עם חלב)', opts: ['café', 'cafe'], a: 0 }
        ]
      },
      {
        id: 'r_es_h', group: 'spelling', icon: '🤫', title: 'h שקטה',
        body: `
          <p>בספרדית ה-<b>h אף פעם לא נשמעת</b>. אומרים "אוֹלַה" וכותבים <b>h</b>ola.</p>
          <p>אין כלל שמגלה מתי יש h, ולכן לומדים את המילים האלה כ"צילום". הנפוצות: <span class="ltr">hola, hoy, hora, hacer, hablar, hay, hotel, hermano, hijo, ahora, hecho</span>.</p>
          <p><b>ch</b> זה סיפור אחר: ch = צ׳ (<span class="ltr">mucho, noche</span>).</p>`,
        examples: [['hola', 'אוֹלַה: שלום'], ['hoy', 'אוֹי: היום'], ['ahora', 'אַאוֹרַה: עכשיו']],
        words: ['hola', 'hoy', 'hora', 'hablar', 'hermano', 'ahora', 'hacer', 'hijo']
      },
      {
        id: 'r_es_sounds', group: 'spelling', icon: '🎶', title: 'צלילים עם שני כתיבים: b/v, c/z/s, ll/y, j/g',
        body: `
          <ul>
            <li><b>b ו-v</b> נשמעות <b>אותו דבר</b> (ב רכה). צריך לזכור לכל מילה: <span class="ltr">bueno, vino, trabajo, nuevo</span>.</li>
            <li><b>c לפני e/i</b> וגם <b>z</b> נשמעות "ת׳" בספרד ו"ס" באמריקה הלטינית: <span class="ltr">cinco, gracias, zapato</span>. לפני a/o/u כותבים z: <span class="ltr">zapato</span>, לפני e/i כותבים c: <span class="ltr">cero</span>.</li>
            <li><b>c לפני a/o/u</b> = ק: <span class="ltr">casa, cosa</span>. לפני e/i כותבים <b>qu</b> לצליל ק: <span class="ltr">que, quince</span> (ה-u לא נשמעת).</li>
            <li><b>ll ו-y</b> נשמעות "י" (או "ז׳" בארגנטינה): <span class="ltr">llamar, yo, calle</span>.</li>
            <li><b>j</b> תמיד ח, ו-<b>g לפני e/i</b> גם ח: <span class="ltr">jefe, gente</span>. לפני a/o/u: g = ג (<span class="ltr">gato</span>). gue/gui = גֶ/גִי (<span class="ltr">guitarra</span>).</li>
            <li><b>ñ</b> = ני: <span class="ltr">España, mañana</span>.</li>
            <li><b>rr</b> = ר מתגלגלת חזקה (<span class="ltr">perro</span>). r בתחילת מילה גם מתגלגלת (<span class="ltr">rojo</span>).</li>
          </ul>`,
        examples: [['trabajo', 'טְרַבַּחוֹ: עבודה (b ואז j)'], ['cinco', 'סִינְקוֹ: חמש'], ['llamar', 'יַאמַר: להתקשר'], ['mañana', 'מַנְיַאנַה: מחר']],
        words: ['trabajo', 'nuevo', 'cinco', 'gracias', 'llamar', 'calle', 'jefe', 'gente', 'mañana', 'quince', 'zapato', 'perro']
      },
      {
        id: 'r_es_punct', group: 'spelling', icon: '¿', title: 'סימן שאלה וקריאה הפוכים: ¿ ¡',
        body: `
          <p>בספרדית פותחים שאלה ב-<b>¿</b> וסוגרים ב-<b>?</b>, ופותחים קריאה ב-<b>¡</b> וסוגרים ב-<b>!</b>. ככה יודעים מההתחלה איך לקרוא את המשפט.</p>
          <p class="ltr" style="font-size:20px">¿Cómo estás?  ¡Hola!  ¡Qué bien!</p>`,
        examples: [['¿Cómo estás?', 'מה שלומך?'], ['¡Buenos días!', 'בוקר טוב!']]
      },
      {
        id: 'g_es_gender', group: 'grammar', icon: '♂♀', title: 'זכר ונקבה: el / la, -o / -a',
        body: `
          <p>כמו בעברית, לכל שם עצם בספרדית יש מין:</p>
          <ul>
            <li><b>el</b> = ה- לזכר: <span class="ltr">el libro, el trabajo</span>. לרוב נגמר ב-<b>o</b>.</li>
            <li><b>la</b> = ה- לנקבה: <span class="ltr">la casa, la máquina</span>. לרוב נגמר ב-<b>a</b>.</li>
            <li>רבים: <b>los</b> / <b>las</b>, ומוסיפים <b>s</b> (או <b>es</b> אחרי עיצור): <span class="ltr">los libros, las reuniones</span>.</li>
            <li>מילים שנגמרות ב-<b>ción</b> הן נקבה: <span class="ltr">la reunión, la producción</span>.</li>
            <li>יוצאים מן הכלל נפוצים: <span class="ltr">el problema, el día, la mano</span>.</li>
          </ul>
          <p><b>שם התואר מתאים:</b> <span class="ltr">el coche nuevo, la casa nueva</span>.</p>`,
        quiz: [
          { q: '___ máquina (המכונה)', opts: ['el', 'la'], a: 1 },
          { q: '___ problema (הבעיה)', opts: ['el', 'la'], a: 0 },
          { q: '___ reunión (הישיבה)', opts: ['el', 'la'], a: 1 },
          { q: '___ ingenieros (המהנדסים)', opts: ['los', 'las'], a: 0 },
          { q: 'La casa es ___. (הבית חדש)', opts: ['nuevo', 'nueva'], a: 1 },
          { q: '___ día (היום, יממה)', opts: ['el', 'la'], a: 0 }
        ]
      },
      {
        id: 'g_es_ser_estar', group: 'grammar', icon: '🟰', title: 'ser מול estar (שני סוגי "להיות")',
        body: `
          <p>בספרדית יש <b>שני פעלים</b> ל"להיות":</p>
          <ul>
            <li><b>ser</b>: מה משהו <b>הוא</b>, באופן קבוע. זהות, מקצוע, מוצא, תכונה. <span class="ltr">Soy ingeniero. Es de Israel.</span></li>
            <li><b>estar</b>: <b>איפה</b> משהו נמצא ו<b>איך</b> הוא מרגיש עכשיו. מצב זמני. <span class="ltr">Estoy cansado. La fábrica está en Madrid.</span></li>
          </ul>
          <table class="snd-table">
            <tr><th></th><th>ser</th><th>estar</th></tr>
            <tr><td>אני</td><td class="ltr">soy</td><td class="ltr">estoy</td></tr>
            <tr><td>אתה</td><td class="ltr">eres</td><td class="ltr">estás</td></tr>
            <tr><td>הוא / היא / אתם (מנומס)</td><td class="ltr">es</td><td class="ltr">está</td></tr>
            <tr><td>אנחנו</td><td class="ltr">somos</td><td class="ltr">estamos</td></tr>
            <tr><td>הם / הן</td><td class="ltr">son</td><td class="ltr">están</td></tr>
          </table>
          <p><b>טריק:</b> "How you feel and where you are, that is when you use estar".</p>`,
        quiz: [
          { q: 'Yo ___ ingeniero.', opts: ['soy', 'estoy'], a: 0 },
          { q: 'Yo ___ cansado hoy.', opts: ['soy', 'estoy'], a: 1 },
          { q: 'La fábrica ___ en Valencia.', opts: ['es', 'está'], a: 1 },
          { q: 'Nosotros ___ de Israel.', opts: ['somos', 'estamos'], a: 0 },
          { q: '¿Cómo ___? (מה שלומך)', opts: ['eres', 'estás'], a: 1 },
          { q: 'La máquina ___ nueva.', opts: ['es', 'está'], a: 0 }
        ]
      },
      {
        id: 'g_es_verbs', group: 'grammar', icon: '⚙️', title: 'פעלים בהווה: -ar, -er, -ir',
        body: `
          <p>כל פועל בספרדית נגמר ב-<b>ar</b>, <b>er</b> או <b>ir</b>. מורידים את הסיומת ומוסיפים סוף לפי מי עושה:</p>
          <table class="snd-table">
            <tr><th></th><th class="ltr">hablar (לדבר)</th><th class="ltr">comer (לאכול)</th><th class="ltr">vivir (לגור)</th></tr>
            <tr><td>אני</td><td class="ltr">hablo</td><td class="ltr">como</td><td class="ltr">vivo</td></tr>
            <tr><td>אתה</td><td class="ltr">hablas</td><td class="ltr">comes</td><td class="ltr">vives</td></tr>
            <tr><td>הוא/היא</td><td class="ltr">habla</td><td class="ltr">come</td><td class="ltr">vive</td></tr>
            <tr><td>אנחנו</td><td class="ltr">hablamos</td><td class="ltr">comemos</td><td class="ltr">vivimos</td></tr>
            <tr><td>הם</td><td class="ltr">hablan</td><td class="ltr">comen</td><td class="ltr">viven</td></tr>
          </table>
          <p>בגלל שהסיומת אומרת מי עושה, בדרך כלל <b>לא צריך</b> את "yo": <span class="ltr">Hablo español</span> = אני מדבר ספרדית.</p>
          <p>פעלים חשובים לא רגילים: <span class="ltr">tengo</span> (יש לי), <span class="ltr">voy</span> (אני הולך), <span class="ltr">hago</span> (אני עושה), <span class="ltr">puedo</span> (אני יכול), <span class="ltr">quiero</span> (אני רוצה).</p>`,
        quiz: [
          { q: 'Yo ___ español. (hablar)', opts: ['hablo', 'habla', 'hablas'], a: 0 },
          { q: 'Nosotros ___ en Israel. (vivir)', opts: ['vivimos', 'viven', 'vivo'], a: 0 },
          { q: 'Ellos ___ en la fábrica. (trabajar)', opts: ['trabajan', 'trabajamos', 'trabaja'], a: 0 },
          { q: '¿Tú ___ café? (querer)', opts: ['quieres', 'quiero', 'quiere'], a: 0 },
          { q: 'Yo ___ una pregunta. (tener)', opts: ['tengo', 'tiene', 'tienes'], a: 0 }
        ]
      },
      {
        id: 'g_es_questions', group: 'grammar', icon: '❓', title: 'מילות שאלה',
        body: `
          <table class="snd-table">
            <tr><td class="ltr"><b>¿Qué?</b></td><td>מה?</td></tr><tr><td class="ltr"><b>¿Quién?</b></td><td>מי?</td></tr>
            <tr><td class="ltr"><b>¿Dónde?</b></td><td>איפה?</td></tr><tr><td class="ltr"><b>¿Cuándo?</b></td><td>מתי?</td></tr>
            <tr><td class="ltr"><b>¿Cómo?</b></td><td>איך?</td></tr><tr><td class="ltr"><b>¿Por qué?</b></td><td>למה? (והתשובה: porque = כי)</td></tr>
            <tr><td class="ltr"><b>¿Cuánto?</b></td><td>כמה?</td></tr><tr><td class="ltr"><b>¿Cuál?</b></td><td>איזה?</td></tr>
          </table>
          <p>תמיד עם tilde בשאלה, ותמיד עם <b>¿</b> בהתחלה.</p>`,
        quiz: [
          { q: '¿___ estás? (מה שלומך / איך אתה)', opts: ['Cómo', 'Dónde', 'Qué'], a: 0 },
          { q: '¿___ está el baño? (איפה)', opts: ['Cuándo', 'Dónde', 'Quién'], a: 1 },
          { q: '¿___ cuesta? (כמה עולה)', opts: ['Cuánto', 'Cuál', 'Cómo'], a: 0 },
          { q: '¿___ es la reunión? (מתי)', opts: ['Cuándo', 'Quién', 'Qué'], a: 0 }
        ]
      }
    ],

    // ---------- טבלת צלילים לפירוק מילים ("תלמד אותי") ----------
    phonics: {
      generic: true,
      graphemes: [
        { g: 'ch', s: 'צ׳', n: 'ch = צ׳ (mucho, noche)' },
        { g: 'll', s: 'י', n: 'll = י (llamar, calle)' },
        { g: 'rr', s: 'רר', n: 'rr = ר מתגלגלת חזקה (perro)' },
        { g: 'qu', s: 'ק', n: 'qu לפני e/i = ק. ה-u לא נשמעת (que, quince)', before: '[eiéí]' },
        { g: 'gu', s: 'ג', n: 'gu לפני e/i = ג. ה-u לא נשמעת (guerra, guitarra)', before: '[eiéí]' },
        { g: 'güe', s: 'גוּאֶ', n: 'ü = ה-u כן נשמעת (vergüenza)' },
        { g: 'c', s: 'ת׳ / ס', n: 'c לפני e/i נשמעת ת׳ (ספרד) או ס (אמריקה)', before: '[eiéí]' },
        { g: 'c', s: 'ק', n: '' },
        { g: 'g', s: 'ח', n: 'g לפני e/i נשמעת ח (gente)', before: '[eiéí]' },
        { g: 'g', s: 'ג', n: '' },
        { g: 'h', s: '(שקטה)', n: 'h בספרדית לא נשמעת אף פעם' },
        { g: 'j', s: 'ח', n: 'j = ח (jefe, trabajo)' },
        { g: 'z', s: 'ת׳ / ס', n: 'z = ת׳ (ספרד) או ס (אמריקה)' },
        { g: 'ñ', s: 'ני', n: 'ñ = ני (mañana)' },
        { g: 'v', s: 'ב', n: 'v נשמעת בדיוק כמו b. צריך לזכור איזו כתובה' },
        { g: 'b', s: 'ב', n: 'b נשמעת בדיוק כמו v. צריך לזכור איזו כתובה' },
        { g: 'r', s: 'רר', n: 'r בתחילת מילה מתגלגלת (rojo)', pos: 'start' },
        { g: 'y', s: 'אִי', n: 'y לבד או בסוף מילה = אִי (y, hoy)', pos: 'end' },
        { g: 'á', s: 'אַ (טעם)', n: 'tilde: כאן הטעם של המילה' },
        { g: 'é', s: 'אֶ (טעם)', n: 'tilde: כאן הטעם של המילה' },
        { g: 'í', s: 'אִי (טעם)', n: 'tilde: כאן הטעם של המילה' },
        { g: 'ó', s: 'אוֹ (טעם)', n: 'tilde: כאן הטעם של המילה' },
        { g: 'ú', s: 'אוּ (טעם)', n: 'tilde: כאן הטעם של המילה' },
        { g: 'ción', s: 'סְיוֹן', n: 'ción בסוף מילה: תמיד עם tilde על ה-o (reunión, producción)' }
      ],
      letters: { a: 'אַ', e: 'אֶ', i: 'אִי', o: 'אוֹ', u: 'אוּ', b: 'ב', d: 'ד', f: 'פ', k: 'ק', l: 'ל', m: 'מ', n: 'נ', p: 'פּ', r: 'ר', s: 'ס', t: 'ט', w: 'ו', x: 'קס', y: 'י' },
      longVowels: {},
      lessons: [
        {
          id: 'es_vowels', icon: '🔤', title: 'שלב 1: התנועות וההטעמה',
          body: `
            <p>ברוך הבא לספרדית! החדשות הכי טובות: <b>כל אות נשמעת תמיד אותו דבר</b>. מי שיודע את הצלילים יכול לקרוא כל מילה, גם בלי להבין אותה.</p>
            <p><b>5 התנועות:</b> a = אַ, e = אֶ, i = אִי, o = אוֹ, u = אוּ. תמיד. אין e שקטה ואין הפתעות.</p>
            <p><b>הטעם:</b> בכל מילה יש הברה אחת שאומרים חזק. כשהיא לא במקום הרגיל מסמנים אותה בקו: <span class="ltr">café, aquí</span>. בינתיים רק שים לב לסימן, ובהמשך נלמד את הכלל.</p>`,
          sounds: [['a', 'אַ', 'casa, agua'], ['e', 'אֶ', 'mesa, leche'], ['i', 'אִי', 'sí, vino'], ['o', 'אוֹ', 'oro, todo'], ['u', 'אוּ', 'uno, mucho'], ['á é í ó ú', 'טעם', 'café, aquí']],
          focus: ['a', 'e', 'i', 'o', 'u'],
          alts: { a: ['e', 'o'], e: ['i', 'a'], i: ['e', 'y'], o: ['u', 'a'], u: ['o', 'i'] },
          words: [
            { w: 'casa', he: 'בית', g: 'a', tip: 'קַאסַה' }, { w: 'mesa', he: 'שולחן', g: 'e', tip: 'מֶסַה' },
            { w: 'vino', he: 'יין', g: 'i', tip: 'בִּינוֹ' }, { w: 'todo', he: 'הכול', g: 'o', tip: 'טוֹדוֹ' },
            { w: 'uno', he: 'אחד', g: 'u', tip: 'אוּנוֹ' }, { w: 'agua', he: 'מים', g: 'u', tip: 'אַגְוַוה' },
            { w: 'leche', he: 'חלב', g: 'e', tip: 'לֶצ׳ֶה' }, { w: 'sí', he: 'כן', d: ['si', 'see'], tip: 'סִי (עם סימן!)' },
            { w: 'no', he: 'לא', d: ['noh', 'nou'], tip: 'נוֹ' }, { w: 'café', he: 'קפה', d: ['cafe', 'caffé'], tip: 'קַפֶה: הטעם בסוף' },
            { w: 'mucho', he: 'הרבה', g: 'u', tip: 'מוּצ׳וֹ' }, { w: 'pero', he: 'אבל', g: 'e', tip: 'פֶּרוֹ' }
          ]
        },
        {
          id: 'es_letters', icon: '🧩', title: 'שלב 2: האותיות המיוחדות',
          body: `
            <p>רוב העיצורים כמו באנגלית. הנה המיוחדים, וזה כמעט כל מה שצריך לדעת כדי לקרוא ספרדית:</p>
            <ul>
              <li><b>h</b> לא נשמעת: <span class="ltr">hola</span> = אוֹלַה</li>
              <li><b>j</b> = ח: <span class="ltr">jefe</span> = חֶפֶה</li>
              <li><b>ll</b> = י: <span class="ltr">llamar</span> = יַאמַר</li>
              <li><b>ñ</b> = ני: <span class="ltr">mañana</span> = מַנְיַאנַה</li>
              <li><b>ch</b> = צ׳: <span class="ltr">noche</span> = נוֹצ׳ֶה</li>
              <li><b>qu</b> = ק (לפני e/i): <span class="ltr">que</span> = קֶה</li>
              <li><b>v</b> = ב, בדיוק כמו b: <span class="ltr">vino</span> = בִּינוֹ</li>
              <li><b>z</b>, וגם <b>c</b> לפני e/i = ת׳ (או ס): <span class="ltr">cinco</span> = תִ׳ינְקוֹ / סִינְקוֹ</li>
              <li><b>rr</b> = ר מתגלגלת: <span class="ltr">perro</span></li>
            </ul>`,
          sounds: [['h', '(שקטה)', 'hola, hoy'], ['j', 'ח', 'jefe, trabajo'], ['ll', 'י', 'llamar, calle'], ['ñ', 'ני', 'mañana, España'], ['ch', 'צ׳', 'noche, mucho'], ['qu', 'ק', 'que, quince'], ['v', 'ב', 'vino, nuevo'], ['z', 'ת׳ / ס', 'zapato, cinco'], ['rr', 'ר מתגלגלת', 'perro, tierra']],
          focus: ['h', 'j', 'll', 'ñ', 'ch', 'qu', 'v', 'z', 'rr'],
          alts: { h: ['j', 'g'], j: ['h', 'g'], ll: ['y', 'l'], 'ñ': ['ni', 'n'], ch: ['sh', 'tch'], qu: ['k', 'c'], v: ['b', 'w'], z: ['s', 'c'], rr: ['r', 'rh'] },
          words: [
            { w: 'hola', he: 'שלום', g: 'h', tip: 'אוֹלַה: h שקטה' }, { w: 'hoy', he: 'היום', g: 'h', tip: 'אוֹי' },
            { w: 'jefe', he: 'בוס, מנהל', g: 'j', tip: 'חֶפֶה' }, { w: 'trabajo', he: 'עבודה', g: 'j', tip: 'טְרַבַּחוֹ' },
            { w: 'llamar', he: 'להתקשר', g: 'll', tip: 'יַאמַר' }, { w: 'calle', he: 'רחוב', g: 'll', tip: 'קַאיֶה' },
            { w: 'mañana', he: 'מחר / בוקר', g: 'ñ', tip: 'מַנְיַאנַה' }, { w: 'España', he: 'ספרד', g: 'ñ', tip: 'אֶסְפַּנְיַה' },
            { w: 'noche', he: 'לילה', g: 'ch', tip: 'נוֹצ׳ֶה' }, { w: 'quince', he: 'חמש עשרה', g: 'qu', tip: 'קִינְסֶה' },
            { w: 'nuevo', he: 'חדש', g: 'v', tip: 'נוּאֶבוֹ' }, { w: 'zapato', he: 'נעל', g: 'z', tip: 'תַ׳פַּטוֹ / סַפַּטוֹ' },
            { w: 'perro', he: 'כלב', g: 'rr', tip: 'פֶּרּוֹ' }
          ]
        },
        {
          id: 'es_greet', icon: '👋', title: 'שלב 3: שלום, תודה ונימוס',
          body: `
            <p>המשפטים הראשונים שכל אחד צריך. שים לב לסימנים: <b>¡</b> בתחילת קריאה ו-<b>¿</b> בתחילת שאלה.</p>
            <ul>
              <li><span class="ltr">¡Hola!</span> שלום · <span class="ltr">¡Buenos días!</span> בוקר טוב · <span class="ltr">¡Buenas tardes!</span> צהריים/ערב טובים · <span class="ltr">¡Buenas noches!</span> לילה טוב</li>
              <li><span class="ltr">¿Cómo estás?</span> מה שלומך? · <span class="ltr">Bien, gracias.</span> טוב, תודה.</li>
              <li><span class="ltr">Me llamo Erez.</span> קוראים לי ארז. · <span class="ltr">Mucho gusto.</span> נעים מאוד.</li>
              <li><span class="ltr">Por favor</span> בבקשה · <span class="ltr">Gracias</span> תודה · <span class="ltr">De nada</span> אין בעד מה · <span class="ltr">Perdón</span> סליחה · <span class="ltr">Adiós</span> להתראות · <span class="ltr">Hasta luego</span> נתראה</li>
            </ul>`,
          sounds: [],
          words: [
            { w: 'gracias', he: 'תודה', d: ['grasias', 'gracia'], tip: 'גְרַסְיַאס' }, { w: 'por favor', he: 'בבקשה', d: ['por fabor', 'porfavor'], tip: 'פּוֹר פַבוֹר' },
            { w: 'buenos días', he: 'בוקר טוב', d: ['buenos dias', 'buenas días'], tip: 'בּוּאֶנוֹס דִיאַס' }, { w: 'buenas noches', he: 'לילה טוב', d: ['buenas noshes', 'buenos noches'], tip: 'בּוּאֶנַס נוֹצ׳ֶס' },
            { w: 'adiós', he: 'להתראות', d: ['adios', 'adioz'], tip: 'אַדְיוֹס' }, { w: 'perdón', he: 'סליחה', d: ['perdon', 'pardón'], tip: 'פֶּרְדוֹן' },
            { w: 'de nada', he: 'אין בעד מה', d: ['denada', 'de nade'], tip: 'דֶה נַאדַה' }, { w: 'mucho gusto', he: 'נעים מאוד', d: ['mucho gosto', 'musho gusto'], tip: 'מוּצ׳וֹ גוּסְטוֹ' },
            { w: 'bien', he: 'טוב (בסדר)', d: ['bièn', 'vien'], tip: 'בְּיֶן' }, { w: 'hasta luego', he: 'נתראה', d: ['asta luego', 'hasta lluego'], tip: 'אַסְטַה לוּאֶגוֹ' },
            { w: 'me llamo', he: 'קוראים לי', d: ['me yamo', 'me lamo'], tip: 'מֶה יַאמוֹ' }
          ]
        },
        {
          id: 'es_numbers', icon: '🔢', title: 'שלב 4: מספרים',
          body: `
            <p>0-10: <span class="ltr">cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez</span>.</p>
            <p>עשרות: <span class="ltr">veinte (20), treinta (30), cuarenta (40), cincuenta (50)</span>, ו-<span class="ltr">cien (100), mil (1000)</span>.</p>
            <p>21-29 נכתבים כמילה אחת: <span class="ltr">veintiuno, veintidós</span>. מ-31: <span class="ltr">treinta y uno</span> (שלושים ו-אחד).</p>
            <p><b>במפעל:</b> אחוזים = <span class="ltr">por ciento</span> (<span class="ltr">diez por ciento</span> = 10%).</p>`,
          sounds: [['0-5', '', 'cero, uno, dos, tres, cuatro, cinco'], ['6-10', '', 'seis, siete, ocho, nueve, diez']],
          words: [
            { w: 'cero', he: '0', d: ['sero', 'zero'], tip: 'תֶ׳רוֹ / סֶרוֹ' }, { w: 'dos', he: '2', d: ['doss', 'dose'], tip: 'דוֹס' },
            { w: 'tres', he: '3', d: ['tress', 'trez'], tip: 'טְרֶס' }, { w: 'cuatro', he: '4', d: ['quatro', 'cuatru'], tip: 'קוּאַטְרוֹ' },
            { w: 'cinco', he: '5', d: ['sinco', 'cinko'], tip: 'סִינְקוֹ' }, { w: 'seis', he: '6', d: ['seys', 'sies'], tip: 'סֶייס' },
            { w: 'siete', he: '7', d: ['sieta', 'ciete'], tip: 'סְיֶטֶה' }, { w: 'ocho', he: '8', d: ['osho', 'hocho'], tip: 'אוֹצ׳וֹ' },
            { w: 'nueve', he: '9', d: ['nueba', 'nuebe'], tip: 'נוּאֶבֶה' }, { w: 'diez', he: '10', d: ['dies', 'diéz'], tip: 'דְיֶת׳ / דְיֶס' },
            { w: 'veinte', he: '20', d: ['beinte', 'vente'], tip: 'בֶּיינְטֶה' }, { w: 'cien', he: '100', d: ['sien', 'cién'], tip: 'סְיֶן' },
            { w: 'mil', he: '1000', d: ['mill', 'mile'], tip: 'מִיל' }
          ]
        },
        {
          id: 'es_people', icon: '👨‍👩‍👧', title: 'שלב 5: אני, אתה, משפחה',
          body: `
            <p><b>כינויי גוף:</b> <span class="ltr">yo</span> אני · <span class="ltr">tú</span> אתה/את · <span class="ltr">él</span> הוא · <span class="ltr">ella</span> היא · <span class="ltr">usted</span> אתה (מנומס, לבוס או ללקוח) · <span class="ltr">nosotros</span> אנחנו · <span class="ltr">ellos</span> הם.</p>
            <p><b>שים לב:</b> <span class="ltr">tú</span> (אתה) עם סימן, ו-<span class="ltr">tu</span> (שלך) בלי. גם <span class="ltr">él</span> (הוא) מול <span class="ltr">el</span> (ה-).</p>
            <p><b>משפחה:</b> <span class="ltr">padre, madre, hijo, hija, hermano, esposa</span>. ובעבודה: <span class="ltr">compañero</span> (עמית).</p>`,
          sounds: [],
          words: [
            { w: 'yo', he: 'אני', d: ['llo', 'io'], tip: 'יוֹ' }, { w: 'tú', he: 'אתה / את', d: ['tu', 'too'], tip: 'טוּ (עם סימן!)' },
            { w: 'él', he: 'הוא', d: ['el', 'ell'], tip: 'אֶל (עם סימן!)' }, { w: 'ella', he: 'היא', d: ['eya', 'ela'], tip: 'אֶיַה' },
            { w: 'nosotros', he: 'אנחנו', d: ['nosotrus', 'nozotros'], tip: 'נוֹסוֹטְרוֹס' }, { w: 'usted', he: 'אתה (בנימוס)', d: ['ustéd', 'husted'], tip: 'אוּסְטֶד' },
            { w: 'familia', he: 'משפחה', d: ['famillia', 'familya'], tip: 'פַמִילְיַה' }, { w: 'hijo', he: 'בן', d: ['ijo', 'hiho'], tip: 'אִיחוֹ' },
            { w: 'hija', he: 'בת', d: ['ija', 'hiya'], tip: 'אִיחַה' }, { w: 'hermano', he: 'אח', d: ['ermano', 'hermanno'], tip: 'אֶרְמַאנוֹ' },
            { w: 'esposa', he: 'אישה (רעיה)', d: ['espoza', 'exposa'], tip: 'אֶסְפּוֹסַה' }, { w: 'amigo', he: 'חבר', d: ['ameego', 'amijo'], tip: 'אַמִיגוֹ' },
            { w: 'compañero', he: 'עמית לעבודה', d: ['companero', 'compañiero'], tip: 'קוֹמְפַּנְיֶרוֹ' }
          ]
        },
        {
          id: 'es_be_have', icon: '🟰', title: 'שלב 6: להיות ולהחזיק (ser, estar, tener)',
          body: `
            <p>שלושת הפעלים הכי חשובים. בעזרתם כבר אפשר להגיד הרבה:</p>
            <ul>
              <li><span class="ltr"><b>Soy</b> ingeniero.</span> אני מהנדס (ser: מי אני).</li>
              <li><span class="ltr"><b>Estoy</b> en la fábrica.</span> אני במפעל (estar: איפה / איך).</li>
              <li><span class="ltr"><b>Tengo</b> una reunión.</span> יש לי ישיבה (tener: יש לי).</li>
              <li><span class="ltr"><b>Hay</b> un problema.</span> יש בעיה (hay = יש, קיים). h שקטה: "אַיי".</li>
            </ul>
            <p>פירוט מלא בשיעור הדקדוק "ser מול estar".</p>`,
          sounds: [],
          words: [
            { w: 'soy', he: 'אני (ser)', d: ['soi', 'soj'], tip: 'סוֹי' }, { w: 'eres', he: 'אתה (ser)', d: ['heres', 'eress'], tip: 'אֶרֶס' },
            { w: 'es', he: 'הוא / זה (ser)', d: ['ez', 'ess'], tip: 'אֶס' }, { w: 'estoy', he: 'אני נמצא / מרגיש', d: ['estoi', 'estóy'], tip: 'אֶסְטוֹי' },
            { w: 'está', he: 'הוא נמצא / מרגיש', d: ['esta', 'estha'], tip: 'אֶסְטַה (טעם בסוף)' }, { w: 'tengo', he: 'יש לי', d: ['tango', 'tenggo'], tip: 'טֶנְגוֹ' },
            { w: 'tiene', he: 'יש לו', d: ['tienne', 'tene'], tip: 'טְיֶנֶה' }, { w: 'hay', he: 'יש (קיים)', d: ['ay', 'hai'], tip: 'אַיי: h שקטה' },
            { w: 'somos', he: 'אנחנו (ser)', d: ['somoss', 'somus'], tip: 'סוֹמוֹס' }, { w: 'quiero', he: 'אני רוצה', d: ['kiero', 'quero'], tip: 'קְיֶרוֹ' },
            { w: 'puedo', he: 'אני יכול', d: ['puedó', 'pwedo'], tip: 'פּוּאֶדוֹ' }
          ]
        },
        {
          id: 'es_work', icon: '🏭', title: 'שלב 7: במפעל ובעבודה',
          body: `
            <p>אוצר המילים שמהנדס צריך בביקור במפעל בספרד או באמריקה הלטינית. הרבה מילים דומות לאנגלית:</p>
            <ul>
              <li><b>‎-tion</b> באנגלית = <b>‎-ción</b> בספרדית: production → <span class="ltr">producción</span>, solution → <span class="ltr">solución</span>. תמיד עם tilde על ה-o!</li>
              <li><b>‎-ty</b> באנגלית = <b>‎-dad</b> בספרדית: quality → <span class="ltr">calidad</span>, safety → <span class="ltr">seguridad</span>, capacity → <span class="ltr">capacidad</span>.</li>
            </ul>`,
          sounds: [['-ción', 'סְיוֹן', 'producción, solución'], ['-dad', 'דַאד', 'calidad, seguridad']],
          words: [
            { w: 'fábrica', he: 'מפעל', d: ['fabrica', 'fábrika'], tip: 'פַאבְּרִיקַה (טעם בהתחלה)' }, { w: 'máquina', he: 'מכונה', d: ['maquina', 'máquinna'], tip: 'מַאקִינַה' },
            { w: 'proceso', he: 'תהליך', d: ['processo', 'prozeso'], tip: 'פְּרוֹסֶסוֹ: s אחת' }, { w: 'calidad', he: 'איכות', d: ['calidat', 'kalidad'], tip: 'קַלִידַאד' },
            { w: 'seguridad', he: 'בטיחות / ביטחון', d: ['seguridat', 'siguridad'], tip: 'סֶגוּרִידַאד' }, { w: 'producción', he: 'ייצור', d: ['produccion', 'producsión'], tip: 'פְּרוֹדוּקְסְיוֹן: cc' },
            { w: 'reunión', he: 'ישיבה', d: ['reunion', 'riunión'], tip: 'רֶאוּנְיוֹן' }, { w: 'ingeniero', he: 'מהנדס', d: ['injeniero', 'ingenero'], tip: 'אִינְחֶנְיֶרוֹ' },
            { w: 'problema', he: 'בעיה (זכר!)', d: ['problima', 'prublema'], tip: 'el problema' }, { w: 'solución', he: 'פתרון', d: ['solucion', 'solusión'], tip: 'סוֹלוּסְיוֹן' },
            { w: 'mantenimiento', he: 'אחזקה', d: ['mantenimento', 'mantinimiento'], tip: 'man·te·ni·mien·to' }, { w: 'proveedor', he: 'ספק', d: ['probeedor', 'proveedór'], tip: 'פְּרוֹבֶאֶדוֹר' },
            { w: 'línea', he: 'קו (ייצור)', d: ['linea', 'línia'], tip: 'לִינֶאַה' }, { w: 'pieza', he: 'חלק', d: ['piesa', 'pieça'], tip: 'פְּיֶת׳ַה' }
          ]
        },
        {
          id: 'es_time', icon: '📅', title: 'שלב 8: ימים וזמנים',
          body: `
            <p><b>ימי השבוע</b> נכתבים באות <b>קטנה</b>: <span class="ltr">lunes, martes, miércoles, jueves, viernes, sábado, domingo</span>.</p>
            <p><b>זמנים:</b> <span class="ltr">hoy</span> היום · <span class="ltr">mañana</span> מחר · <span class="ltr">ayer</span> אתמול · <span class="ltr">ahora</span> עכשיו · <span class="ltr">semana</span> שבוע · <span class="ltr">hora</span> שעה.</p>
            <p><b>שעה:</b> <span class="ltr">¿Qué hora es? Son las tres.</span> (מה השעה? שלוש).</p>`,
          sounds: [],
          words: [
            { w: 'lunes', he: 'יום שני', d: ['Lunes', 'lunez'], tip: 'אות קטנה!' }, { w: 'miércoles', he: 'יום רביעי', d: ['miercoles', 'miércules'], tip: 'מְיֶרְקוֹלֶס' },
            { w: 'jueves', he: 'יום חמישי', d: ['juebes', 'hueves'], tip: 'חוּאֶבֶס' }, { w: 'viernes', he: 'יום שישי', d: ['biernes', 'viernez'], tip: 'בְּיֶרְנֶס' },
            { w: 'sábado', he: 'שבת', d: ['sabado', 'sávado'], tip: 'סַאבַּדוֹ' }, { w: 'ayer', he: 'אתמול', d: ['ajer', 'ayér'], tip: 'אַיֶר' },
            { w: 'ahora', he: 'עכשיו', d: ['aora', 'ahorra'], tip: 'אַאוֹרַה: h שקטה' }, { w: 'semana', he: 'שבוע', d: ['semanna', 'cemana'], tip: 'סֶמַאנַה' },
            { w: 'hora', he: 'שעה', d: ['ora', 'horra'], tip: 'אוֹרַה' }, { w: 'tarde', he: 'אחר הצהריים / מאוחר', d: ['tardé', 'tarda'], tip: 'טַרְדֶה' }
          ]
        },
        {
          id: 'es_questions', icon: '❓', title: 'שלב 9: שאלות',
          body: `
            <p>מילות שאלה תמיד עם <b>tilde</b> ותמיד בין <b>¿ ... ?</b>:</p>
            <p class="ltr">¿Qué? · ¿Quién? · ¿Dónde? · ¿Cuándo? · ¿Cómo? · ¿Por qué? · ¿Cuánto?</p>
            <p><span class="ltr">¿Por qué?</span> = למה (שתי מילים, עם סימן). <span class="ltr">porque</span> = כי (מילה אחת, בלי סימן).</p>`,
          sounds: [],
          words: [
            { w: 'qué', he: 'מה', d: ['que', 'ké'], tip: 'קֶה' }, { w: 'quién', he: 'מי', d: ['quien', 'kién'], tip: 'קְיֶן' },
            { w: 'dónde', he: 'איפה', d: ['donde', 'dondé'], tip: 'דוֹנְדֶה' }, { w: 'cuándo', he: 'מתי', d: ['cuando', 'quándo'], tip: 'קוּאַנְדוֹ' },
            { w: 'cómo', he: 'איך', d: ['como', 'cómmo'], tip: 'קוֹמוֹ' }, { w: 'por qué', he: 'למה', d: ['porque', 'por que'], tip: 'פּוֹר קֶה' },
            { w: 'porque', he: 'כי', d: ['por qué', 'porqué'], tip: 'פּוֹרְקֶה' }, { w: 'cuánto', he: 'כמה', d: ['cuanto', 'quánto'], tip: 'קוּאַנְטוֹ' }
          ]
        },
        {
          id: 'es_travel', icon: '✈️', title: 'שלב 10: נסיעת עבודה',
          body: `
            <p>מה שצריך בנסיעה: שדה תעופה, מלון, אוכל וכיוונים.</p>
            <ul>
              <li><span class="ltr">Quiero una habitación.</span> אני רוצה חדר.</li>
              <li><span class="ltr">La cuenta, por favor.</span> החשבון, בבקשה.</li>
              <li><span class="ltr">¿Dónde está el baño?</span> איפה השירותים?</li>
              <li><span class="ltr">a la izquierda / a la derecha</span> שמאלה / ימינה</li>
            </ul>`,
          sounds: [],
          words: [
            { w: 'aeropuerto', he: 'שדה תעופה', d: ['airopuerto', 'aeropuerta'], tip: 'אַאֶרוֹפּוּאֶרְטוֹ' }, { w: 'habitación', he: 'חדר', d: ['abitación', 'habitacion'], tip: 'אַבִּיטַסְיוֹן: h שקטה' },
            { w: 'cuenta', he: 'חשבון', d: ['quenta', 'cuente'], tip: 'קוּאֶנְטַה' }, { w: 'baño', he: 'שירותים / אמבטיה', d: ['bano', 'vaño'], tip: 'בַּנְיוֹ' },
            { w: 'izquierda', he: 'שמאל', d: ['isquierda', 'izkierda'], tip: 'אִיתְ׳קְיֶרְדַה' }, { w: 'derecha', he: 'ימין', d: ['derrecha', 'dereche'], tip: 'דֶרֶצ׳ַה' },
            { w: 'comida', he: 'אוכל', d: ['comidda', 'komida'], tip: 'קוֹמִידַה' }, { w: 'billete', he: 'כרטיס', d: ['bilete', 'villete'], tip: 'בִּייֶטֶה' },
            { w: 'coche', he: 'מכונית', d: ['coshe', 'koche'], tip: 'קוֹצ׳ֶה' }, { w: 'hotel', he: 'מלון', d: ['otel', 'hotél'], tip: 'אוֹטֶל' }
          ]
        }
      ]
    },

    words: [],

    dictation: [
      { s: '¡Hola! ¿Cómo estás?', he: 'שלום! מה שלומך?', lvl: 1, t: 'daily' },
      { s: 'Bien, gracias.', he: 'טוב, תודה.', lvl: 1, t: 'daily' },
      { s: 'Me llamo Erez.', he: 'קוראים לי ארז.', lvl: 1, t: 'daily' },
      { s: 'Soy ingeniero.', he: 'אני מהנדס.', lvl: 1, t: 'work' },
      { s: 'Mucho gusto.', he: 'נעים מאוד.', lvl: 1, t: 'daily' },
      { s: 'Tengo dos hijos.', he: 'יש לי שני ילדים.', lvl: 1, t: 'daily' },
      { s: 'La fábrica es nueva.', he: 'המפעל חדש.', lvl: 1, t: 'work' },
      { s: 'Hay un problema.', he: 'יש בעיה.', lvl: 1, t: 'work' },
      { s: 'Un café, por favor.', he: 'קפה אחד, בבקשה.', lvl: 1, t: 'daily' },
      { s: '¿Dónde está el baño?', he: 'איפה השירותים?', lvl: 1, t: 'daily' },
      { s: 'Hoy tengo una reunión.', he: 'היום יש לי ישיבה.', lvl: 2, t: 'work' },
      { s: 'La máquina no funciona.', he: 'המכונה לא עובדת.', lvl: 2, t: 'work' },
      { s: 'Estoy en el hotel.', he: 'אני במלון.', lvl: 2, t: 'daily' },
      { s: 'Mañana vamos a la fábrica.', he: 'מחר אנחנו הולכים למפעל.', lvl: 2, t: 'work' },
      { s: 'La calidad es muy importante.', he: 'האיכות חשובה מאוד.', lvl: 2, t: 'work' },
      { s: 'Quiero una habitación para tres noches.', he: 'אני רוצה חדר לשלושה לילות.', lvl: 2, t: 'daily' },
      { s: 'La reunión es el miércoles a las diez.', he: 'הישיבה ביום רביעי בעשר.', lvl: 2, t: 'work' },
      { s: 'No hablo español muy bien.', he: 'אני לא מדבר ספרדית טוב כל כך.', lvl: 2, t: 'daily' },
      { s: 'El proveedor envía las piezas esta semana.', he: 'הספק שולח את החלקים השבוע.', lvl: 3, t: 'work' },
      { s: 'Necesitamos mejorar la seguridad en la línea.', he: 'אנחנו צריכים לשפר את הבטיחות בקו.', lvl: 3, t: 'work' },
      { s: 'El mantenimiento de la máquina es cada mes.', he: 'האחזקה של המכונה היא כל חודש.', lvl: 3, t: 'work' },
      { s: '¿Por qué la producción es más baja hoy?', he: 'למה הייצור נמוך יותר היום?', lvl: 3, t: 'work' },
      { s: 'Mi hija estudia inglés y español.', he: 'הבת שלי לומדת אנגלית וספרדית.', lvl: 3, t: 'daily' },
      { s: 'Ayer llegué al aeropuerto muy tarde.', he: 'אתמול הגעתי לשדה התעופה מאוד מאוחר.', lvl: 3, t: 'daily' }
    ],

    writePrompts: [
      { p: 'Preséntate: ¿cómo te llamas? ¿De dónde eres? (הצג את עצמך)', lvl: 1, t: 'daily' },
      { p: 'Describe tu familia. (תאר את המשפחה שלך)', lvl: 1, t: 'daily' },
      { p: 'Describe tu trabajo y tu fábrica. (תאר את העבודה והמפעל)', lvl: 2, t: 'work' },
      { p: 'Escribe un mensaje: la reunión es mañana a las nueve. (הודעה על ישיבה)', lvl: 2, t: 'work' },
      { p: '¿Qué hiciste el fin de semana? (מה עשית בסוף השבוע?)', lvl: 3, t: 'daily' }
    ],

    reading: [
      {
        id: 'es_r1', lvl: 1, t: 'daily', title: 'Me llamo Ana',
        text: 'Hola, me llamo Ana. Soy de Madrid. Tengo un hermano y una hermana. Mi hermano es ingeniero y mi hermana es profesora. Hoy estoy en casa. Mañana voy al trabajo.',
        gloss: { hola: 'שלום', me: 'לי', llamo: 'קוראים (לי)', soy: 'אני', de: 'מ-', tengo: 'יש לי', hermano: 'אח', hermana: 'אחות', ingeniero: 'מהנדס', profesora: 'מורה', hoy: 'היום', estoy: 'אני נמצאת', en: 'ב-', casa: 'בית', 'mañana': 'מחר', voy: 'אני הולכת', trabajo: 'עבודה', mi: 'שלי', es: 'הוא/היא', y: 'ו-', un: 'אחד', una: 'אחת', al: 'ל-' },
        questions: [
          { q: '¿De dónde es Ana? (מאיפה אנה?)', opts: ['De Madrid', 'De Israel', 'De México'], a: 0 },
          { q: '¿Qué es su hermano? (מה האח שלה?)', opts: ['Profesor', 'Ingeniero', 'Médico'], a: 1 },
          { q: '¿Dónde está Ana hoy? (איפה אנה היום?)', opts: ['En el trabajo', 'En casa', 'En el hotel'], a: 1 }
        ]
      },
      {
        id: 'es_r2', lvl: 2, t: 'work', title: 'Una visita a la fábrica',
        text: 'El lunes, el ingeniero visita la fábrica en Valencia. La fábrica tiene tres líneas de producción. Hay un problema en la línea dos: la máquina es vieja y no funciona bien. El jefe de mantenimiento dice que necesitan una pieza nueva. El proveedor envía la pieza el jueves.',
        gloss: { lunes: 'יום שני', visita: 'מבקר', 'fábrica': 'מפעל', tiene: 'יש לה', tres: 'שלוש', 'líneas': 'קווים', 'producción': 'ייצור', hay: 'יש', problema: 'בעיה', 'máquina': 'מכונה', vieja: 'ישנה', funciona: 'עובדת', bien: 'טוב', jefe: 'מנהל', mantenimiento: 'אחזקה', dice: 'אומר', necesitan: 'צריכים', pieza: 'חלק', nueva: 'חדשה', proveedor: 'ספק', 'envía': 'שולח', jueves: 'יום חמישי' },
        questions: [
          { q: '¿Cuántas líneas tiene la fábrica? (כמה קווים?)', opts: ['Dos', 'Tres', 'Cuatro'], a: 1 },
          { q: '¿Dónde está el problema? (איפה הבעיה?)', opts: ['En la línea uno', 'En la línea dos', 'En la oficina'], a: 1 },
          { q: '¿Cuándo envía la pieza el proveedor? (מתי?)', opts: ['El lunes', 'El jueves', 'Hoy'], a: 1 }
        ]
      },
      {
        id: 'es_r3', lvl: 3, t: 'daily', title: 'Un viaje de trabajo',
        text: 'Llegué al aeropuerto de Barcelona muy tarde. Tomé un taxi al hotel y pedí una habitación tranquila. Por la mañana desayuné café con leche y pan con tomate. Después fui a la reunión con los compañeros españoles. Todos hablaban muy rápido, pero entendí casi todo.',
        gloss: { 'llegué': 'הגעתי', aeropuerto: 'שדה תעופה', tarde: 'מאוחר', 'tomé': 'לקחתי', 'pedí': 'ביקשתי', 'habitación': 'חדר', tranquila: 'שקטה', 'desayuné': 'אכלתי ארוחת בוקר', leche: 'חלב', pan: 'לחם', 'después': 'אחר כך', fui: 'הלכתי', 'reunión': 'ישיבה', 'compañeros': 'עמיתים', hablaban: 'דיברו', 'rápido': 'מהר', 'entendí': 'הבנתי', casi: 'כמעט', todo: 'הכול' },
        questions: [
          { q: '¿Cómo fue al hotel? (איך הגיע למלון?)', opts: ['En autobús', 'En taxi', 'A pie'], a: 1 },
          { q: '¿Qué desayunó? (מה אכל בבוקר?)', opts: ['Café con leche y pan con tomate', 'Té y huevos', 'Nada'], a: 0 },
          { q: '¿Entendió la reunión? (הבין את הישיבה?)', opts: ['No, nada', 'Casi todo', 'Solo un poco'], a: 1 }
        ]
      }
    ]
  };

  // מאגר המילים לכל המודולים: מילות השיעורים + רמה ונושא
  const accentRe = /[áéíóúñü]/;
  ES.phonics.lessons.forEach((l, i) => {
    l.words.forEach(wd => {
      const w = wd.w;
      const p = accentRe.test(w) ? 'accent' : /h/.test(w.replace(/ch/g, '')) ? 'silent' : /[bvzjy]|ll|c[ei]|g[ei]/.test(w) ? 'sound' : 'other';
      ES.words.push({ w, he: wd.he, p, tip: wd.tip, lvl: i < 5 ? 1 : i < 8 ? 2 : 2, t: l.id === 'es_work' ? 'work' : 'daily' });
    });
  });
  // מילים נוספות לרמה מתקדמת
  [
    ['empresa', 'חברה (עסק)', 'work'], ['cliente', 'לקוח', 'work'], ['pedido', 'הזמנה', 'work'], ['entrega', 'משלוח / אספקה', 'work'],
    ['presupuesto', 'תקציב / הצעת מחיר', 'work'], ['almacén', 'מחסן', 'work'], ['herramienta', 'כלי עבודה', 'work'], ['medición', 'מדידה', 'work'],
    ['mejora', 'שיפור', 'work'], ['eficiencia', 'יעילות', 'work'], ['desarrollo', 'פיתוח', 'work'], ['equipo', 'צוות / ציוד', 'work'],
    ['también', 'גם', 'daily'], ['siempre', 'תמיד', 'daily'], ['después', 'אחר כך', 'daily'], ['necesito', 'אני צריך', 'daily'],
    ['ciudad', 'עיר', 'daily'], ['viaje', 'נסיעה', 'daily'], ['ayuda', 'עזרה', 'daily'], ['difícil', 'קשה', 'daily']
  ].forEach(([w, he, t]) => ES.words.push({ w, he, p: accentRe.test(w) ? 'accent' : /h/.test(w.replace(/ch/g, '')) ? 'silent' : /[bvzjy]|ll|c[ei]|g[ei]/.test(w) ? 'sound' : 'other', lvl: 3, t }));

  window.LANG_DATA.es = ES;
})();
