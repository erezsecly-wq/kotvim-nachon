// צרפתית מאפס: מסלול מתחילים, כללים, מילים, משפטים וקטעי קריאה
window.LANG_DATA = window.LANG_DATA || {};

(function () {
  const FR = {
    code: 'fr',
    name: 'Français',
    nameHe: 'צרפתית',
    flag: '🇫🇷',
    ttsLang: 'fr-FR',
    ltLang: 'fr',
    translateCode: 'fr',
    beginner: true,
    accents: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'û', 'ù', 'ë', 'ï', 'œ'],
    welcome: 'בצרפתית הרבה אותיות לא נשמעות, ולכן הכתיבה נראית מפחידה. אבל יש לזה כללים ברורים, ונלמד אותם אחד-אחד. מתחילים מהצלילים, ותוך כמה שיעורים כבר כותבים משפטים ראשונים.',
    courseIntro: 'מסלול מאפס: קודם <b>הצלילים והאותיות</b> (צירופי תנועות, צלילי אף ואותיות שקטות בסוף מילה), ואחר כך <b>מילים ומשפטים</b> לפי נושאים: היכרות, מספרים, עבודה במפעל, זמנים ונסיעות. בכל שיעור שומעים, רואים את התרגום, מבטאים וכותבים.',

    patterns: {
      accent:    { name: 'סימני ניקוד (accents)', hint: 'האותיות נכונות, אבל חסר (או מיותר) סימן: é è ê à ç ô î û.', rule: 'r_fr_accents' },
      silent:    { name: 'אות שקטה', hint: 'יש במילה אות שלא שומעים (בדרך כלל בסוף מילה, או h). היא עדיין נכתבת!', rule: 'r_fr_silent' },
      sound:     { name: 'צליל עם כמה כתיבים', hint: 'הצליל נכון, אבל בצרפתית יש לו כמה כתיבים (o/au/eau, é/er/ez/ai, an/en, s/ss/ç).', rule: 'r_fr_sounds' },
      double:    { name: 'אות כפולה', hint: 'בדוק אם צריך אות כפולה (ll, ss, tt, nn, mm, pp).', rule: 'r_fr_sounds' },
      vowel:     { name: 'תנועות', hint: 'אחת התנועות לא נכונה. בדוק את צירופי התנועות: ou, oi, ai, eu, au.', rule: 'r_fr_sounds' },
      homophone: { name: 'מילים שנשמעות אותו דבר', hint: 'יש מילה שנשמעת אותו דבר עם משמעות אחרת (a/à, et/est, ou/où, ces/ses).', rule: 'g_fr_homophones' },
      capital:   { name: 'אות גדולה', hint: 'בצרפתית ימים, חודשים ושפות נכתבים באות קטנה (lundi, janvier, français).', rule: 'r_method' },
      swap:      { name: 'אותיות שהתחלפו', hint: 'שתי אותיות התחלפו במקום (למשל oi/io, eu/ue). קרא לאט אות-אות.', rule: 'r_method' },
      missing:   { name: 'אות חסרה', hint: 'חסרה אות. חשוב על האותיות השקטות ועל צירופי התנועות.', rule: 'r_method' },
      extra:     { name: 'אות מיותרת', hint: 'יש אות מיותרת. בדוק כל הברה.', rule: 'r_method' },
      other:     { name: 'שגיאת כתיב', hint: 'פרק את המילה לצלילים, וכתוב כל צליל בצירוף האותיות שלו.', rule: 'r_method' },
      grammar:   { name: 'דקדוק', hint: '', rule: 'g_fr_gender' }
    },
    homophones: [['a', 'à'], ['et', 'est'], ['ou', 'où'], ['son', 'sont'], ['ces', 'ses', "c'est", "s'est"], ['ce', 'se'], ['on', 'ont'], ['mer', 'mère', 'maire'], ['vert', 'verre', 'vers'], ['cent', 'sans', 'sang'], ['mais', 'mes'], ['peu', 'peut']],
    soundPairs: [['é', 'er'], ['é', 'ez'], ['é', 'ai'], ['è', 'ai'], ['ê', 'ai'], ['o', 'au'], ['o', 'eau'], ['au', 'eau'], ['an', 'en'], ['am', 'em'], ['in', 'ain'], ['in', 'ein'], ['s', 'ss'], ['s', 'c'], ['ç', 'ss'], ['c', 'ç'], ['c', 'qu'], ['k', 'qu'], ['f', 'ph'], ['g', 'j'], ['on', 'om'], ['ou', 'u'], ['oi', 'oa'], ['eu', 'e']],
    // h שקטה בכל מקום, ואותיות שקטות בסוף מילה
    silentAt: (c, i) => c[i] === 'h' || (i >= c.length - 2 && 'stdxpze'.indexOf(c[i]) !== -1),

    rules: [
      {
        id: 'r_method', group: 'spelling', icon: '🧠', title: 'שיטה: איך לומדים מילה חדשה',
        body: `
          <p>לכל מילה חדשה עושים את חמשת הצעדים:</p>
          <ol>
            <li><b>שומעים</b> אותה (🔊), פעמיים. פעם אחת לאט (🐢).</li>
            <li><b>מפרקים</b> לצלילים: איזה צירוף אותיות כותב כל צליל (<span class="ltr">b·on·j·our</span>).</li>
            <li><b>מסמנים את השקטות:</b> אילו אותיות כתובות ולא נשמעות (<span class="ltr">pari<b>s</b>, peti<b>t</b></span>).</li>
            <li><b>כותבים</b> מהזיכרון, ואומרים בראש גם את האותיות השקטות.</li>
            <li><b>חוזרים</b> עליה מחר ובעוד כמה ימים. את זה הכרטיסיות עושות בשבילך.</li>
          </ol>
          <p><b>טריק לשקטות:</b> אמור את המילה בראש "כמו שהיא כתובה": "פַּרִיס", "פֶּטִיט". ככה זוכרים את האות.</p>`,
        examples: [['bonjour', 'בּוֹנְז׳וּר: שלום'], ['petit', 'פְּטִי: קטן (t שקטה)']]
      },
      {
        id: 'r_fr_accents', group: 'spelling', icon: '´', title: 'סימני הניקוד: é è ê à ç',
        body: `
          <ul>
            <li><b>é</b> (accent aigu) = "אֶה" סגורה: <span class="ltr">café, été, réunion</span>. הנפוץ ביותר.</li>
            <li><b>è</b> (accent grave) = "אֶ" פתוחה: <span class="ltr">père, problème</span>.</li>
            <li><b>ê</b> (circonflexe) = "אֶ" פתוחה. לרוב במקום שבו פעם הייתה s: <span class="ltr">fête</span> (feast), <span class="ltr">forêt</span> (forest), <span class="ltr">hôpital</span> (hospital).</li>
            <li><b>à</b> רק מבדיל משמעות: <span class="ltr">à</span> = ל-/ב-, <span class="ltr">a</span> = יש לו. גם <span class="ltr">où</span> (איפה) מול <span class="ltr">ou</span> (או).</li>
            <li><b>ç</b> (cédille) = ס לפני a/o/u: <span class="ltr">ça, français, garçon</span>. בלי הסימן זה היה נשמע "ק".</li>
          </ul>
          <p><b>טריק:</b> מילה באנגלית עם s שנעלמה בצרפתית? כנראה יש שם ^: <span class="ltr">hôtel (hostel), coût (cost)</span>.</p>
          <p class="small muted">במחשב: יש סרגל אותיות מיוחדות מתחת לתיבת הכתיבה. בטלפון: לחיצה ארוכה על האות.</p>`,
        examples: [['café', 'קַפֶה'], ['problème', 'פְּרוֹבְּלֶם'], ['hôtel', 'אוֹטֶל: ô במקום s'], ['français', 'פְרַנְסֶה: ç = ס']],
        words: ['café', 'été', 'réunion', 'problème', 'père', 'fête', 'hôtel', 'français', 'ça', 'où'],
        quiz: [
          { q: 'Il ___ une voiture. (יש לו)', opts: ['a', 'à'], a: 0 },
          { q: 'Je vais ___ Paris. (לפריז)', opts: ['a', 'à'], a: 1 },
          { q: '___ est la gare? (איפה)', opts: ['Ou', 'Où'], a: 1 },
          { q: 'Du thé ___ du café? (או)', opts: ['ou', 'où'], a: 0 },
          { q: 'Je parle ___. (צרפתית)', opts: ['francais', 'français'], a: 1 }
        ]
      },
      {
        id: 'r_fr_silent', group: 'spelling', icon: '🤫', title: 'אותיות שקטות בסוף מילה',
        body: `
          <p>הכלל הכי חשוב בצרפתית: <b>העיצור האחרון לרוב לא נשמע</b>. <span class="ltr">Paris</span> = פַּרִי, <span class="ltr">petit</span> = פְּטִי, <span class="ltr">grand</span> = גְרַאן.</p>
          <ul>
            <li>שקטות בסוף: <b>s, t, d, x, z, p</b>, וגם <b>e</b> בסוף (<span class="ltr">table</span> = טַאבְּל).</li>
            <li><b>CaReFuL:</b> האותיות <b>c, r, f, l</b> בסוף <b>כן</b> נשמעות: <span class="ltr">avec, pour, neuf, avril</span>.</li>
            <li>אבל <b>er</b> בסוף פועל = "אֶה": <span class="ltr">parler</span> = פַּרְלֶה.</li>
            <li><b>ent</b> בסוף פועל ברבים שקט לגמרי: <span class="ltr">ils parlent</span> = אִיל פַּרְל.</li>
            <li><b>h</b> אף פעם לא נשמעת: <span class="ltr">hôtel, homme, heure</span>.</li>
          </ul>
          <p><b>איך זוכרים?</b> חושבים על מילה קשורה: <span class="ltr">petit → petite</span> (שם ה-t כבר נשמעת), <span class="ltr">grand → grande</span>.</p>`,
        examples: [['Paris', 'פַּרִי: s שקטה'], ['petit', 'פְּטִי: t שקטה (petite)'], ['avec', 'אַבֶק: c נשמעת (CaReFuL)'], ['homme', 'אוֹם: h שקטה']],
        words: ['Paris', 'petit', 'grand', 'trois', 'beaucoup', 'temps', 'prix', 'avec', 'homme', 'heure']
      },
      {
        id: 'r_fr_sounds', group: 'spelling', icon: '🎶', title: 'צליל אחד, כמה כתיבים',
        body: `
          <p>בצרפתית לאותו צליל יש כמה כתיבים. הנה הנפוצים, מהנפוץ לפחות נפוץ:</p>
          <table class="snd-table">
            <tr><td>אוֹ</td><td class="ltr"><b>o, au, eau</b></td><td class="ltr">mot, chaud, beau</td></tr>
            <tr><td>אֶה</td><td class="ltr"><b>é, er, ez, et</b></td><td class="ltr">café, parler, nez, et</td></tr>
            <tr><td>אֶ</td><td class="ltr"><b>è, ê, ai, ei</b></td><td class="ltr">père, fête, lait, neige</td></tr>
            <tr><td>אַן (באף)</td><td class="ltr"><b>an, en, am, em</b></td><td class="ltr">grand, enfant, chambre, temps</td></tr>
            <tr><td>אֶן (באף)</td><td class="ltr"><b>in, ain, ein, im</b></td><td class="ltr">vin, pain, plein, important</td></tr>
            <tr><td>ס</td><td class="ltr"><b>s, ss, c, ç</b></td><td class="ltr">salut, poisson, merci, ça</td></tr>
            <tr><td>ק</td><td class="ltr"><b>c, qu, k</b></td><td class="ltr">café, qui, kilo</td></tr>
          </table>
          <p><b>כלל עזר:</b> לפני <b>p</b> ו-<b>b</b> כותבים <b>m</b> במקום n: <span class="ltr">chambre, important, ensemble</span>. ו-<b>s בין שתי תנועות</b> נשמעת "ז" (<span class="ltr">maison</span>), ולכן לצליל ס כותבים <b>ss</b> (<span class="ltr">poisson</span>).</p>`,
        examples: [['beau', 'בּוֹ: eau = אוֹ'], ['parler', 'פַּרְלֶה: er = אֶה'], ['lait', 'לֶה: ai = אֶ'], ['maison', 'מֶזוֹן: s בין תנועות = ז']],
        words: ['beau', 'chaud', 'parler', 'lait', 'enfant', 'chambre', 'pain', 'maison', 'poisson', 'merci']
      },
      {
        id: 'r_fr_nasal', group: 'spelling', icon: '👃', title: 'צלילי האף: an, on, in',
        body: `
          <p>כשאחרי תנועה בא <b>n</b> או <b>m</b> (ואחריהם עיצור או סוף מילה), התנועה נאמרת <b>דרך האף</b> וה-n כמעט לא נשמעת:</p>
          <ul>
            <li><b>an / en</b> = "אַן" באף: <span class="ltr">France, enfant</span></li>
            <li><b>on</b> = "אוֹן" באף: <span class="ltr">bon, non, maison</span></li>
            <li><b>in / ain / ein</b> = "אֶן" באף: <span class="ltr">vin, pain, plein</span></li>
            <li><b>un</b> = "אֶן" באף (קצת עגול): <span class="ltr">un, lundi</span></li>
          </ul>
          <p><b>אבל:</b> אם אחרי ה-n באה תנועה או n נוספת, אין צליל אף: <span class="ltr">bon</span> (באף) מול <span class="ltr">bonne</span> (בּוֹן רגיל).</p>`,
        examples: [['bon', 'בּוֹ(ן) באף'], ['vin', 'וֶ(ן) באף'], ['enfant', 'אַנְפַאן באף'], ['bonne', 'בּוֹן: בלי אף, כי nn']],
        words: ['bon', 'non', 'vin', 'pain', 'enfant', 'France', 'lundi', 'bonne']
      },
      {
        id: 'g_fr_gender', group: 'grammar', icon: '♂♀', title: 'זכר ונקבה: le / la / l\' / les',
        body: `
          <ul>
            <li><b>le</b> = ה- לזכר: <span class="ltr">le travail, le problème</span></li>
            <li><b>la</b> = ה- לנקבה: <span class="ltr">la machine, la réunion</span></li>
            <li><b>l'</b> לפני תנועה או h: <span class="ltr">l'usine, l'hôtel, l'ingénieur</span></li>
            <li><b>les</b> לרבים (לשניהם), ומוסיפים <b>s</b> שקטה: <span class="ltr">les machines</span>.</li>
            <li><b>un</b> / <b>une</b> = אחד / אחת (a/an): <span class="ltr">un problème, une solution</span>.</li>
          </ul>
          <p>מילים שנגמרות ב-<b>tion</b> הן נקבה (<span class="ltr">la production</span>), ומילים שנגמרות ב-<b>ment</b> הן זכר (<span class="ltr">le document</span>).</p>
          <p><b>שם התואר מתאים:</b> בנקבה מוסיפים e: <span class="ltr">un grand bureau, une grande usine</span>. ה-e גורמת לעיצור שלפניה להישמע!</p>`,
        quiz: [
          { q: '___ machine (המכונה)', opts: ['le', 'la', "l'"], a: 1 },
          { q: '___ usine (המפעל)', opts: ['le', 'la', "l'"], a: 2 },
          { q: '___ problème (הבעיה)', opts: ['le', 'la'], a: 0 },
          { q: '___ production (הייצור)', opts: ['le', 'la'], a: 1 },
          { q: 'une ___ usine (מפעל גדול)', opts: ['grand', 'grande'], a: 1 },
          { q: '___ ingénieurs (המהנדסים)', opts: ['le', 'les', 'la'], a: 1 }
        ]
      },
      {
        id: 'g_fr_etre_avoir', group: 'grammar', icon: '🟰', title: 'être ו-avoir (להיות, שיש לו)',
        body: `
          <table class="snd-table">
            <tr><th></th><th class="ltr">être (להיות)</th><th class="ltr">avoir (שיש לו)</th></tr>
            <tr><td>אני</td><td class="ltr">je suis</td><td class="ltr">j'ai</td></tr>
            <tr><td>אתה</td><td class="ltr">tu es</td><td class="ltr">tu as</td></tr>
            <tr><td>הוא / היא</td><td class="ltr">il / elle est</td><td class="ltr">il / elle a</td></tr>
            <tr><td>אנחנו</td><td class="ltr">nous sommes</td><td class="ltr">nous avons</td></tr>
            <tr><td>אתם / אתה (מנומס)</td><td class="ltr">vous êtes</td><td class="ltr">vous avez</td></tr>
            <tr><td>הם / הן</td><td class="ltr">ils / elles sont</td><td class="ltr">ils / elles ont</td></tr>
          </table>
          <p><b>je → j'</b> לפני תנועה: <span class="ltr">j'ai</span> (ולא je ai).</p>
          <p><b>c'est</b> = זה (<span class="ltr">C'est bon</span> = זה טוב). <b>il y a</b> = יש (<span class="ltr">Il y a un problème</span>).</p>
          <p><b>זהירות:</b> <span class="ltr">est</span> (הוא) נשמע כמו <span class="ltr">et</span> (ו-). <span class="ltr">sont</span> (הם) נשמע כמו <span class="ltr">son</span> (שלו).</p>`,
        quiz: [
          { q: 'Je ___ ingénieur.', opts: ['suis', 'ai', 'est'], a: 0 },
          { q: "J'___ une réunion.", opts: ['ai', 'suis', 'a'], a: 0 },
          { q: 'Nous ___ en France.', opts: ['sommes', 'avons', 'sont'], a: 0 },
          { q: 'Ils ___ deux enfants.', opts: ['ont', 'sont', 'on'], a: 0 },
          { q: 'La machine ___ neuve.', opts: ['est', 'et', 'a'], a: 0 },
          { q: 'Vous ___ français?', opts: ['êtes', 'avez', 'est'], a: 0 }
        ]
      },
      {
        id: 'g_fr_verbs', group: 'grammar', icon: '⚙️', title: 'פעלי -er בהווה (והסיומות השקטות)',
        body: `
          <p>רוב הפעלים נגמרים ב-<b>er</b>. מורידים er ומוסיפים סיומת. שים לב: <b>ארבע צורות נשמעות בדיוק אותו דבר</b>, ולכן צריך לדעת מה לכתוב:</p>
          <table class="snd-table">
            <tr><td class="ltr">je parl<b>e</b></td><td>פַּרְל</td></tr>
            <tr><td class="ltr">tu parl<b>es</b></td><td>פַּרְל</td></tr>
            <tr><td class="ltr">il / elle parl<b>e</b></td><td>פַּרְל</td></tr>
            <tr><td class="ltr">nous parl<b>ons</b></td><td>פַּרְלוֹן</td></tr>
            <tr><td class="ltr">vous parl<b>ez</b></td><td>פַּרְלֶה</td></tr>
            <tr><td class="ltr">ils / elles parl<b>ent</b></td><td>פַּרְל (ent שקטה!)</td></tr>
          </table>
          <p><b>הכלל לכתיבה:</b> tu → תמיד <b>s</b> בסוף. ils/elles → תמיד <b>ent</b>. vous → <b>ez</b>.</p>`,
        quiz: [
          { q: 'Tu ___ français? (parler)', opts: ['parle', 'parles', 'parlez'], a: 1 },
          { q: 'Ils ___ à l\'usine. (travailler)', opts: ['travaille', 'travaillent', 'travaillez'], a: 1 },
          { q: 'Vous ___ ici? (habiter)', opts: ['habitez', 'habitent', 'habite'], a: 0 },
          { q: 'Nous ___ demain. (commencer)', opts: ['commençons', 'commencons', 'commence'], a: 0 },
          { q: 'Je ___ le problème. (chercher)', opts: ['cherche', 'cherches', 'cherchent'], a: 0 }
        ]
      },
      {
        id: 'g_fr_homophones', group: 'grammar', icon: '👯', title: 'נשמעות אותו דבר: a/à, et/est, ou/où, ces/ses',
        body: `
          <ul>
            <li><b>a</b> = יש לו (avoir) · <b>à</b> = ל-/ב-. בדיקה: אפשר להחליף ב-<span class="ltr">avait</span>? אז a.</li>
            <li><b>et</b> = ו- · <b>est</b> = הוא (être). בדיקה: אפשר להחליף ב-<span class="ltr">était</span>? אז est.</li>
            <li><b>ou</b> = או · <b>où</b> = איפה / שבו.</li>
            <li><b>son</b> = שלו · <b>sont</b> = הם (être).</li>
            <li><b>on</b> = אנחנו/אומרים · <b>ont</b> = יש להם (avoir).</li>
            <li><b>ces</b> = האלה · <b>ses</b> = שלו/שלה (ברבים) · <b>c'est</b> = זה.</li>
          </ul>`,
        quiz: [
          { q: 'Il ___ ingénieur. (הוא)', opts: ['et', 'est'], a: 1 },
          { q: 'Du pain ___ du fromage. (ו-)', opts: ['et', 'est'], a: 0 },
          { q: 'Elle ___ un rendez-vous. (יש לה)', opts: ['a', 'à'], a: 0 },
          { q: '___ sont les clés? (איפה)', opts: ['Ou', 'Où'], a: 1 },
          { q: 'Ils ___ fatigués. (הם)', opts: ['son', 'sont'], a: 1 },
          { q: 'Ils ___ une question. (יש להם)', opts: ['on', 'ont'], a: 1 },
          { q: '___ bon! (זה)', opts: ["C'est", 'Ses', 'Ces'], a: 0 }
        ]
      }
    ],

    // ---------- טבלת צלילים לפירוק מילים ("תלמד אותי") ----------
    phonics: {
      generic: true,
      graphemes: [
        // צלילי אף (רק כשאחריהם לא באה תנועה או n/m)
        { g: 'ain', s: 'אֶן (אף)', n: 'ain = "אֶן" באף (pain, demain)', notBefore: '[aeiouyéèên]' },
        { g: 'ein', s: 'אֶן (אף)', n: 'ein = "אֶן" באף (plein)', notBefore: '[aeiouyéèên]' },
        { g: 'oin', s: 'וֶאן (אף)', n: 'oin = "וֶאן" באף (loin, besoin)', notBefore: '[aeiouyéèên]' },
        { g: 'ien', s: 'יֶן (אף)', n: 'ien = "יֶן" באף (bien, rien)', notBefore: '[aeiouyéèên]' },
        { g: 'an', s: 'אַן (אף)', n: 'an = "אַן" באף, ה-n כמעט לא נשמעת', notBefore: '[aeiouyéèên]' },
        { g: 'am', s: 'אַן (אף)', n: 'am = "אַן" באף (לפני p/b כותבים m: chambre)', notBefore: '[aeiouyéèêm]' },
        { g: 'en', s: 'אַן (אף)', n: 'en = "אַן" באף, בדיוק כמו an (enfant, temps)', notBefore: '[aeiouyéèên]' },
        { g: 'em', s: 'אַן (אף)', n: 'em = "אַן" באף (לפני p/b: temps, ensemble)', notBefore: '[aeiouyéèêm]' },
        { g: 'on', s: 'אוֹן (אף)', n: 'on = "אוֹן" באף (bon, maison)', notBefore: '[aeiouyéèên]' },
        { g: 'om', s: 'אוֹן (אף)', n: 'om = "אוֹן" באף (לפני p/b: nombre)', notBefore: '[aeiouyéèêm]' },
        { g: 'in', s: 'אֶן (אף)', n: 'in = "אֶן" באף (vin, matin)', notBefore: '[aeiouyéèên]' },
        { g: 'im', s: 'אֶן (אף)', n: 'im = "אֶן" באף (important)', notBefore: '[aeiouyéèêm]' },
        { g: 'un', s: 'אֶן (אף)', n: 'un = "אֶן" באף (un, lundi)', notBefore: '[aeiouyéèên]' },
        // צירופי תנועות
        { g: 'eau', s: 'אוֹ', n: 'eau = "אוֹ" (beau, bureau)' },
        { g: 'au', s: 'אוֹ', n: 'au = "אוֹ" (chaud, aussi)' },
        { g: 'ou', s: 'אוּ', n: 'ou = "אוּ" (bonjour, vous)' },
        { g: 'où', s: 'אוּ', n: 'où = איפה (עם הסימן)' },
        { g: 'oi', s: 'וַא', n: 'oi = "וַא" (moi, trois)' },
        { g: 'ai', s: 'אֶ', n: 'ai = "אֶ" (lait, maison)' },
        { g: 'ei', s: 'אֶ', n: 'ei = "אֶ" (neige)' },
        { g: 'eu', s: 'אֶ (עגולה)', n: 'eu = "אֶ" עם שפתיים עגולות (deux, peu)' },
        { g: 'œu', s: 'אֶ (עגולה)', n: 'œu = כמו eu (sœur, cœur)' },
        { g: 'ouill', s: 'אוּיי', n: 'ouill = "אוּיי" (grenouille)' },
        { g: 'aill', s: 'אַיי', n: 'aill = "אַיי" (travailler)' },
        { g: 'eill', s: 'אֶיי', n: 'eill = "אֶיי" (meilleur)' },
        { g: 'ail', s: 'אַיי', n: 'ail בסוף = "אַיי" (travail)', pos: 'end' },
        { g: 'eil', s: 'אֶיי', n: 'eil בסוף = "אֶיי" (soleil)', pos: 'end' },
        { g: 'ill', s: 'יי', n: 'ill אחרי תנועה = "י" (travailler, fille)', after: '[aeiouéè]|f|b' },
        // עיצורים
        { g: 'ch', s: 'ש', n: 'ch = ש (chambre, machine)' },
        { g: 'gn', s: 'ני', n: 'gn = ני (montagne, ligne)' },
        { g: 'qu', s: 'ק', n: 'qu = ק, ה-u לא נשמעת (qui, quatre)' },
        { g: 'ph', s: 'פ', n: 'ph = פ' },
        { g: 'th', s: 'ט', n: 'th = ט (thé)' },
        { g: 'ç', s: 'ס', n: 'ç = ס לפני a/o/u (ça, français)' },
        { g: 'c', s: 'ס', n: 'c לפני e/i נשמעת ס (merci)', before: '[eiyéèê]' },
        { g: 'g', s: 'ז׳', n: 'g לפני e/i נשמעת ז׳ (ingénieur)', before: '[eiyéèê]' },
        { g: 'j', s: 'ז׳', n: 'j = ז׳ (bonjour, jour)' },
        { g: 'h', s: '(שקטה)', n: 'h בצרפתית לא נשמעת אף פעם' },
        { g: 'r', s: 'ר (גרונית)', n: '' },
        { g: 's', s: 'ז', n: 's בין שתי תנועות נשמעת ז (maison)', after: '[aeiouéèêy]', before: '[aeiouéèêy]' },
        { g: 'u', s: 'אִי (עגולה)', n: 'u = "אִי" עם שפתיים עגולות, כמו לשרוק (tu, une)' },
        // סופי מילים
        { g: 'er', s: 'אֶה', n: 'er בסוף מילה (בפעלים) = "אֶה", ה-r שקטה (parler)', pos: 'end', minLen: 4 },
        { g: 'ez', s: 'אֶה', n: 'ez בסוף = "אֶה" (vous parlez, chez)', pos: 'end' },
        { g: 'et', s: 'אֶה', n: 'et בסוף = "אֶה" (et, billet)', pos: 'end' },
        { g: 'es', s: '(שקטה)', n: 'es בסוף מילה ארוכה לא נשמעת (tables, tu parles)', pos: 'end', minLen: 4 },
        { g: 'ent', s: '(שקטה)', n: 'ent בסוף פועל ברבים לא נשמעת (ils parlent)', pos: 'end', minLen: 6, after: 'l|nn|ss|tt|rl|ill|ch|rt|nt|ss' },
        { g: 'e', s: '(שקטה)', n: 'e בסוף מילה לא נשמעת, אבל גורמת לעיצור שלפניה להישמע (petite)', pos: 'end', minLen: 3 },
        { g: 's', s: '(שקטה)', n: 's בסוף מילה לא נשמעת', pos: 'end', minLen: 3 },
        { g: 't', s: '(שקטה)', n: 't בסוף מילה לא נשמעת (petit)', pos: 'end' },
        { g: 'd', s: '(שקטה)', n: 'd בסוף מילה לא נשמעת (grand)', pos: 'end' },
        { g: 'x', s: '(שקטה)', n: 'x בסוף מילה לא נשמעת (prix, deux)', pos: 'end' },
        { g: 'p', s: '(שקטה)', n: 'p בסוף מילה לא נשמעת (beaucoup)', pos: 'end' },
        { g: 'z', s: '(שקטה)', n: 'z בסוף מילה לא נשמעת (chez)', pos: 'end' },
        { g: 'é', s: 'אֶה', n: 'é = "אֶה" סגורה' },
        { g: 'è', s: 'אֶ', n: 'è = "אֶ" פתוחה' },
        { g: 'ê', s: 'אֶ', n: 'ê = "אֶ" פתוחה (לרוב במקום s שנעלמה: fête = feast)' },
        { g: 'ô', s: 'אוֹ', n: 'ô = "אוֹ" (לרוב במקום s: hôtel = hostel)' },
        { g: 'à', s: 'אַ', n: 'à = ל-/ב- (הסימן רק מבדיל מ-a = יש לו)' }
      ],
      letters: { a: 'אַ', e: 'אְ / אֶ', i: 'אִי', o: 'אוֹ', b: 'ב', c: 'ק', d: 'ד', f: 'פ', g: 'ג', k: 'ק', l: 'ל', m: 'מ', n: 'נ', p: 'פּ', s: 'ס', t: 'ט', v: 'ו', w: 'ו', x: 'קס', y: 'אִי', z: 'ז', 'î': 'אִי', 'û': 'אִי (עגולה)', 'â': 'אַ', 'ë': 'אֶ', 'ï': 'אִי', 'ù': 'אִי' },
      longVowels: {},
      lessons: [
        {
          id: 'fr_vowels', icon: '🔤', title: 'שלב 1: התנועות וסימני הניקוד',
          body: `
            <p>ברוך הבא לצרפתית! מתחילים מהתנועות הבודדות:</p>
            <ul>
              <li><b>a</b> = אַ · <b>i</b> = אִי · <b>o</b> = אוֹ</li>
              <li><b>u</b> = "אִי" עם שפתיים עגולות (כמו לשרוק). צליל שאין בעברית: <span class="ltr">tu, une</span></li>
              <li><b>e</b> בלי סימן = "אֶ" חלשה, ו<b>בסוף מילה לא נשמעת</b>: <span class="ltr">table</span> = טַאבְּל</li>
              <li><b>é</b> = "אֶה" סגורה: <span class="ltr">café, été</span></li>
              <li><b>è, ê</b> = "אֶ" פתוחה: <span class="ltr">père, fête</span></li>
            </ul>
            <p>הסימנים מעל האותיות הם <b>חלק מהכתיב</b>. בלעדיהם המילה שגויה.</p>`,
          sounds: [['a', 'אַ', 'ami, la'], ['i', 'אִי', 'midi, ici'], ['o', 'אוֹ', 'moto, vélo'], ['u', 'אִי (עגולה)', 'tu, une'], ['é', 'אֶה', 'café, été'], ['è / ê', 'אֶ', 'père, fête'], ['e (בסוף)', '(שקטה)', 'table, rue']],
          focus: ['é', 'è', 'ê', 'u'],
          alts: { 'é': ['e', 'è'], 'è': ['é', 'e'], 'ê': ['é', 'e'], u: ['ou', 'i'] },
          words: [
            { w: 'ami', he: 'חבר', d: ['amie', 'amy'], tip: 'אַמִי' }, { w: 'ici', he: 'כאן', d: ['isi', 'icy'], tip: 'אִיסִי' },
            { w: 'vélo', he: 'אופניים', g: 'é', tip: 'וֶלוֹ' }, { w: 'café', he: 'קפה', g: 'é', tip: 'קַפֶה' },
            { w: 'été', he: 'קיץ', d: ['ete', 'éte'], tip: 'אֶטֶה: שני é' }, { w: 'père', he: 'אבא', g: 'è', tip: 'פֶּר' },
            { w: 'mère', he: 'אמא', g: 'è', tip: 'מֶר' }, { w: 'fête', he: 'חג / מסיבה', g: 'ê', tip: 'פֶט (feast)' },
            { w: 'tu', he: 'אתה / את', g: 'u', tip: 'טִי עגולה' }, { w: 'une', he: 'אחת', g: 'u', tip: 'אִין עגולה' },
            { w: 'rue', he: 'רחוב', g: 'u', tip: 'רִי: e שקטה' }, { w: 'midi', he: 'צהריים', d: ['midy', 'midie'], tip: 'מִידִי' }
          ]
        },
        {
          id: 'fr_combos', icon: '🤝', title: 'שלב 2: צירופי אותיות',
          body: `
            <p>בצרפתית הרבה צלילים נכתבים ב<b>שתיים-שלוש אותיות</b>. אלה הכי חשובים:</p>
            <ul>
              <li><b>ou</b> = אוּ: <span class="ltr">vous, bonjour</span></li>
              <li><b>oi</b> = וַא: <span class="ltr">moi, trois</span></li>
              <li><b>au / eau</b> = אוֹ: <span class="ltr">chaud, beau</span></li>
              <li><b>ai</b> = אֶ: <span class="ltr">lait, j'ai</span></li>
              <li><b>eu</b> = אֶ עגולה: <span class="ltr">deux, peu</span></li>
              <li><b>ch</b> = ש: <span class="ltr">chat, machine</span> · <b>gn</b> = ני: <span class="ltr">ligne</span> · <b>qu</b> = ק: <span class="ltr">qui</span></li>
              <li><b>j</b>, וגם <b>g לפני e/i</b> = ז׳: <span class="ltr">jour, ingénieur</span></li>
            </ul>`,
          sounds: [['ou', 'אוּ', 'vous, bonjour'], ['oi', 'וַא', 'moi, trois'], ['au / eau', 'אוֹ', 'chaud, beau'], ['ai', 'אֶ', 'lait, maison'], ['eu', 'אֶ (עגולה)', 'deux, peu'], ['ch', 'ש', 'chat, machine'], ['gn', 'ני', 'ligne'], ['qu', 'ק', 'qui, quatre'], ['j', 'ז׳', 'jour, je']],
          focus: ['ou', 'oi', 'eau', 'au', 'ai', 'eu', 'ch', 'gn', 'qu'],
          alts: { ou: ['u', 'oo'], oi: ['oa', 'wa'], eau: ['o', 'au'], au: ['o', 'eau'], ai: ['é', 'è'], eu: ['e', 'ue'], ch: ['sh', 'sch'], gn: ['ni', 'nn'], qu: ['k', 'c'] },
          words: [
            { w: 'vous', he: 'אתם / אתה (מנומס)', g: 'ou', tip: 'וּ: s שקטה' }, { w: 'jour', he: 'יום', g: 'ou', tip: 'ז׳וּר' },
            { w: 'moi', he: 'אני / לי', g: 'oi', tip: 'מְוַא' }, { w: 'trois', he: '3', g: 'oi', tip: 'טְרְוַא' },
            { w: 'beau', he: 'יפה', g: 'eau', tip: 'בּוֹ' }, { w: 'chaud', he: 'חם', g: 'au', tip: 'שוֹ: d שקטה' },
            { w: 'lait', he: 'חלב', g: 'ai', tip: 'לֶה: t שקטה' }, { w: 'deux', he: '2', g: 'eu', tip: 'דֶ עגולה: x שקטה' },
            { w: 'machine', he: 'מכונה', g: 'ch', tip: 'מַשִין' }, { w: 'ligne', he: 'קו', g: 'gn', tip: 'לִינְי' },
            { w: 'qui', he: 'מי', g: 'qu', tip: 'קִי' }, { w: 'bureau', he: 'משרד', g: 'eau', tip: 'בִּירוֹ' }
          ]
        },
        {
          id: 'fr_nasal', icon: '👃', title: 'שלב 3: צלילי האף (an, on, in)',
          body: `
            <p>תנועה + <b>n</b> או <b>m</b> בסוף הברה = צליל שיוצא <b>מהאף</b>. ה-n כמעט לא נשמעת:</p>
            <ul>
              <li><b>an / en</b> = אַן: <span class="ltr">France, enfant, temps</span></li>
              <li><b>on</b> = אוֹן: <span class="ltr">bon, non, maison</span></li>
              <li><b>in / ain</b> = אֶן: <span class="ltr">vin, pain, demain</span></li>
              <li><b>un</b> = אֶן: <span class="ltr">un, lundi</span></li>
            </ul>
            <p><b>כלל כתיבה:</b> לפני <b>p</b> או <b>b</b> כותבים <b>m</b> במקום n: <span class="ltr">chambre, important, nombre</span>.</p>`,
          sounds: [['an / en', 'אַן (אף)', 'France, enfant'], ['on', 'אוֹן (אף)', 'bon, maison'], ['in / ain', 'אֶן (אף)', 'vin, pain'], ['un', 'אֶן (אף)', 'un, lundi'], ['am / em / om / im', 'לפני p/b', 'chambre, temps, nombre']],
          focus: ['an', 'en', 'on', 'in', 'ain', 'am'],
          alts: { an: ['en', 'on'], en: ['an', 'in'], on: ['an', 'om'], in: ['ain', 'en'], ain: ['in', 'ein'], am: ['an', 'em'] },
          words: [
            { w: 'France', he: 'צרפת', g: 'an', tip: 'פְרַאנְס' }, { w: 'enfant', he: 'ילד', g: 'en', tip: 'אַנְפַאן: t שקטה' },
            { w: 'temps', he: 'זמן / מזג אוויר', d: ['tant', 'tems'], tip: 'טַאן: p ו-s שקטות' }, { w: 'bon', he: 'טוב', g: 'on', tip: 'בּוֹן' },
            { w: 'maison', he: 'בית', g: 'on', tip: 'מֶזוֹן' }, { w: 'non', he: 'לא', g: 'on', tip: 'נוֹן' },
            { w: 'vin', he: 'יין', g: 'in', tip: 'וֶן' }, { w: 'pain', he: 'לחם', g: 'ain', tip: 'פֶּן' },
            { w: 'demain', he: 'מחר', g: 'ain', tip: 'דְמֶן' }, { w: 'chambre', he: 'חדר', g: 'am', tip: 'שַאנְבְּר: m לפני b' },
            { w: 'lundi', he: 'יום שני', d: ['londi', 'lindi'], tip: 'לֶנְדִי' }, { w: 'important', he: 'חשוב', d: ['inportant', 'importan'], tip: 'm לפני p' }
          ]
        },
        {
          id: 'fr_silent', icon: '🤫', title: 'שלב 4: האותיות השקטות',
          body: `
            <p>זה הסוד של הכתיב הצרפתי: <b>העיצור בסוף המילה בדרך כלל לא נשמע</b>, אבל כן נכתב.</p>
            <ul>
              <li>שקטות בסוף: <b>s, t, d, x, p, z</b> ו-<b>e</b>: <span class="ltr">Paris, petit, grand, prix, beaucoup</span></li>
              <li><b>CaReFuL</b>: c, r, f, l בסוף <b>כן</b> נשמעות: <span class="ltr">avec, pour, neuf, avril</span></li>
              <li><b>h</b> לא נשמעת אף פעם: <span class="ltr">homme, hôtel, heure</span></li>
            </ul>
            <p><b>טריק:</b> חשוב על הנקבה או על מילה קרובה, ושם האות כן נשמעת: <span class="ltr">petit → petite, grand → grande, français → française</span>.</p>`,
          sounds: [['s, t, d, x, p', '(שקטה בסוף)', 'Paris, petit, grand, prix'], ['c, r, f, l', 'נשמעת (CaReFuL)', 'avec, pour, neuf'], ['h', '(שקטה)', 'homme, heure']],
          words: [
            { w: 'petit', he: 'קטן', d: ['peti', 'petis'], tip: 'פְּטִי (petite)' }, { w: 'grand', he: 'גדול', d: ['gran', 'grant'], tip: 'גְרַאן (grande)' },
            { w: 'prix', he: 'מחיר', d: ['pri', 'prit'], tip: 'פְּרִי' }, { w: 'beaucoup', he: 'הרבה', d: ['beaucou', 'boucoup'], tip: 'בּוֹקוּ' },
            { w: 'avec', he: 'עם', d: ['avek', 'avecq'], tip: 'אַבֶק: c נשמעת' }, { w: 'pour', he: 'בשביל', d: ['pur', 'pourr'], tip: 'פּוּר: r נשמעת' },
            { w: 'homme', he: 'גבר / אדם', d: ['omme', 'home'], tip: 'אוֹם: h שקטה' }, { w: 'heure', he: 'שעה', d: ['eure', 'heur'], tip: 'אֶר: h ו-e שקטות' },
            { w: 'tard', he: 'מאוחר', d: ['tar', 'tart'], tip: 'טַאר: d שקטה' }, { w: 'souvent', he: 'לעתים קרובות', d: ['souvant', 'souven'], tip: 'סוּבַאן' }
          ]
        },
        {
          id: 'fr_greet', icon: '👋', title: 'שלב 5: שלום, תודה ונימוס',
          body: `
            <ul>
              <li><span class="ltr">Bonjour</span> שלום / בוקר טוב · <span class="ltr">Bonsoir</span> ערב טוב · <span class="ltr">Salut</span> היי (לחברים)</li>
              <li><span class="ltr">Comment ça va?</span> מה שלומך? · <span class="ltr">Ça va bien, merci.</span> טוב, תודה.</li>
              <li><span class="ltr">Je m'appelle Erez.</span> קוראים לי ארז. · <span class="ltr">Enchanté.</span> נעים מאוד.</li>
              <li><span class="ltr">S'il vous plaît</span> בבקשה · <span class="ltr">Merci</span> תודה · <span class="ltr">De rien</span> אין בעד מה · <span class="ltr">Pardon</span> סליחה · <span class="ltr">Au revoir</span> להתראות</li>
            </ul>
            <p><b>tu מול vous:</b> לחברים ולילדים אומרים <b>tu</b>. לבוס, ללקוח ולאנשים שלא מכירים: <b>vous</b>.</p>`,
          sounds: [],
          words: [
            { w: 'bonjour', he: 'שלום / בוקר טוב', d: ['bonjur', 'bon jour'], tip: 'בּוֹנְז׳וּר' }, { w: 'bonsoir', he: 'ערב טוב', d: ['bonsoire', 'bonswar'], tip: 'בּוֹנְסְוַאר' },
            { w: 'merci', he: 'תודה', d: ['mersi', 'merçi'], tip: 'מֶרְסִי' }, { w: "s'il vous plaît", he: 'בבקשה', d: ["s'il vous plait", "sil vous plaît"], tip: 'סִיל וּ פְּלֶה' },
            { w: 'au revoir', he: 'להתראות', d: ['au revoire', 'o revoir'], tip: 'אוֹ רְוְוַאר' }, { w: 'pardon', he: 'סליחה', d: ['pardonn', 'pardan'], tip: 'פַּרְדוֹן' },
            { w: 'enchanté', he: 'נעים מאוד', d: ['enchante', 'anchanté'], tip: 'אַנְשַאנְטֶה' }, { w: 'oui', he: 'כן', d: ['wi', 'oüi'], tip: 'וִוי' },
            { w: 'ça va', he: 'מה נשמע / בסדר', d: ['ca va', 'sa va'], tip: 'סַה וַה' }, { w: 'de rien', he: 'אין בעד מה', d: ['de rian', 'derien'], tip: 'דְה רְיֶן' },
            { w: 'salut', he: 'היי', d: ['salu', 'salüt'], tip: 'סַלִי: t שקטה' }
          ]
        },
        {
          id: 'fr_numbers', icon: '🔢', title: 'שלב 6: מספרים',
          body: `
            <p>0-10: <span class="ltr">zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix</span>.</p>
            <p>שים לב לשקטות: <span class="ltr">deux</span> (x), <span class="ltr">trois</span> (s), <span class="ltr">sept</span> (p שקטה באמצע!), <span class="ltr">huit</span> (h שקטה).</p>
            <p>עשרות: <span class="ltr">vingt (20), trente (30), quarante (40), cinquante (50)</span>, ו-<span class="ltr">cent (100), mille (1000)</span>. אחוזים: <span class="ltr">pour cent</span>.</p>`,
          sounds: [['0-5', '', 'zéro, un, deux, trois, quatre, cinq'], ['6-10', '', 'six, sept, huit, neuf, dix']],
          words: [
            { w: 'zéro', he: '0', d: ['zero', 'zérot'], tip: 'זֶרוֹ' }, { w: 'un', he: '1', d: ['unn', 'in'], tip: 'אֶן באף' },
            { w: 'quatre', he: '4', d: ['katre', 'quatr'], tip: 'קַטְר' }, { w: 'cinq', he: '5', d: ['sinq', 'cink'], tip: 'סֶנְק' },
            { w: 'six', he: '6', d: ['sis', 'siz'], tip: 'סִיס' }, { w: 'sept', he: '7', d: ['set', 'sette'], tip: 'סֶט: p שקטה' },
            { w: 'huit', he: '8', d: ['uit', 'huite'], tip: 'וִויט: h שקטה' }, { w: 'neuf', he: '9 / חדש', d: ['neuff', 'nef'], tip: 'נֶף' },
            { w: 'dix', he: '10', d: ['dis', 'diz'], tip: 'דִיס' }, { w: 'vingt', he: '20', d: ['vint', 'vingts'], tip: 'וֶן: g ו-t שקטות' },
            { w: 'cent', he: '100', d: ['sent', 'cant'], tip: 'סַאן' }, { w: 'mille', he: '1000', d: ['mile', 'mil'], tip: 'מִיל' }
          ]
        },
        {
          id: 'fr_people', icon: '👨‍👩‍👧', title: 'שלב 7: אני, אתה, משפחה',
          body: `
            <p><b>כינויי גוף:</b> <span class="ltr">je</span> אני · <span class="ltr">tu</span> אתה · <span class="ltr">il</span> הוא · <span class="ltr">elle</span> היא · <span class="ltr">nous</span> אנחנו · <span class="ltr">vous</span> אתם / אתה (מנומס) · <span class="ltr">ils / elles</span> הם / הן.</p>
            <p><b>משפחה:</b> <span class="ltr">famille, fils (בן, s נשמעת!), fille (בת), frère, sœur, femme</span>. ובעבודה: <span class="ltr">collègue</span>.</p>`,
          sounds: [],
          words: [
            { w: 'je', he: 'אני', d: ['jeu', 'ge'], tip: 'ז׳ְה' }, { w: 'il', he: 'הוא', d: ['ill', 'ile'], tip: 'אִיל' },
            { w: 'elle', he: 'היא', d: ['el', 'ele'], tip: 'אֶל' }, { w: 'nous', he: 'אנחנו', d: ['nou', 'nus'], tip: 'נוּ' },
            { w: 'famille', he: 'משפחה', d: ['famile', 'familie'], tip: 'פַמִיי' }, { w: 'fils', he: 'בן', d: ['fis', 'fil'], tip: 'פִיס' },
            { w: 'fille', he: 'בת / ילדה', d: ['fiye', 'file'], tip: 'פִיי' }, { w: 'frère', he: 'אח', d: ['frere', 'frèr'], tip: 'פְרֶר' },
            { w: 'sœur', he: 'אחות', d: ['soeur', 'seur'], tip: 'סֶר: œu' }, { w: 'femme', he: 'אישה', d: ['fame', 'fème'], tip: 'פַאם' },
            { w: 'collègue', he: 'עמית', d: ['collegue', 'colègue'], tip: 'קוֹלֶג' }
          ]
        },
        {
          id: 'fr_be_have', icon: '🟰', title: 'שלב 8: להיות ושיש לי (être, avoir)',
          body: `
            <ul>
              <li><span class="ltr">Je <b>suis</b> ingénieur.</span> אני מהנדס.</li>
              <li><span class="ltr">J'<b>ai</b> une réunion.</span> יש לי ישיבה.</li>
              <li><span class="ltr"><b>C'est</b> important.</span> זה חשוב.</li>
              <li><span class="ltr"><b>Il y a</b> un problème.</span> יש בעיה.</li>
            </ul>
            <p>טבלה מלאה בשיעור הדקדוק "être ו-avoir".</p>`,
          sounds: [],
          words: [
            { w: 'suis', he: 'אני (être)', d: ['sui', 'suit'], tip: 'סְוִוי' }, { w: 'est', he: 'הוא / זה (être)', d: ['et', 'es'], tip: 'אֶ: s ו-t שקטות' },
            { w: 'sommes', he: 'אנחנו (être)', d: ['somme', 'somes'], tip: 'סוֹם' }, { w: 'sont', he: 'הם (être)', d: ['son', 'sonts'], tip: 'סוֹן' },
            { w: 'ai', he: 'יש לי (avoir)', d: ['é', 'ais'], tip: 'אֶה' }, { w: 'avons', he: 'יש לנו', d: ['avon', 'avont'], tip: 'אַבוֹן' },
            { w: 'ont', he: 'יש להם', d: ['on', 'onts'], tip: 'אוֹן' }, { w: "c'est", he: 'זה', d: ['cest', "s'est"], tip: 'סֶה' },
            { w: 'il y a', he: 'יש (קיים)', d: ['il ya', 'il i a'], tip: 'אִילְיַה' }
          ]
        },
        {
          id: 'fr_work', icon: '🏭', title: 'שלב 9: במפעל ובעבודה',
          body: `
            <p>הרבה מילים דומות לאנגלית, עם שינויים קבועים:</p>
            <ul>
              <li><b>‎-tion</b> נשאר <b>‎-tion</b> (ונשמע "סְיוֹן"): <span class="ltr">production, solution</span></li>
              <li><b>‎-ty</b> באנגלית = <b>‎-té</b> בצרפתית: quality → <span class="ltr">qualité</span>, safety → <span class="ltr">sécurité</span></li>
              <li><b>‎-er</b> באנגלית = <b>‎-eur</b>: engineer → <span class="ltr">ingénieur</span>, supplier → <span class="ltr">fournisseur</span></li>
            </ul>`,
          sounds: [['-tion', 'סְיוֹן', 'production, solution'], ['-té', 'טֶה', 'qualité, sécurité'], ['-eur', 'אֶר', 'ingénieur, fournisseur']],
          words: [
            { w: 'usine', he: 'מפעל', d: ['usinne', 'uzine'], tip: 'אִיזִין' }, { w: 'qualité', he: 'איכות', d: ['qualite', 'kalité'], tip: 'קַלִיטֶה' },
            { w: 'sécurité', he: 'בטיחות', d: ['securite', 'sécuritée'], tip: 'סֶקִירִיטֶה' }, { w: 'réunion', he: 'ישיבה', d: ['reunion', 'réunnion'], tip: 'רֶאִינְיוֹן' },
            { w: 'ingénieur', he: 'מהנדס', d: ['ingenieur', 'ingénieure'], tip: 'אֶנְז׳ֶנְיֶר' }, { w: 'problème', he: 'בעיה', d: ['probleme', 'problême'], tip: 'פְּרוֹבְּלֶם' },
            { w: 'production', he: 'ייצור', d: ['prodaction', 'produktion'], tip: 'פְּרוֹדִיקְסְיוֹן' }, { w: 'entretien', he: 'אחזקה / ראיון', d: ['entretient', 'antretien'], tip: 'אַנְטְרְטְיֶן' },
            { w: 'fournisseur', he: 'ספק', d: ['fournisseure', 'fourniseur'], tip: 'פוּרְנִיסֶר' }, { w: 'pièce', he: 'חלק / חדר', d: ['piece', 'pièse'], tip: 'פְּיֶס' },
            { w: 'processus', he: 'תהליך', d: ['procesus', 'processuss'], tip: 'פְּרוֹסֶסִיס' }, { w: 'travail', he: 'עבודה', d: ['travaille', 'travai'], tip: 'טְרַבַאיי' }
          ]
        },
        {
          id: 'fr_time', icon: '📅', title: 'שלב 10: ימים וזמנים',
          body: `
            <p><b>ימי השבוע</b> באות <b>קטנה</b>, וכולם נגמרים ב-<b>di</b>: <span class="ltr">lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche</span>.</p>
            <p><b>זמנים:</b> <span class="ltr">aujourd'hui</span> היום · <span class="ltr">demain</span> מחר · <span class="ltr">hier</span> אתמול · <span class="ltr">maintenant</span> עכשיו · <span class="ltr">semaine</span> שבוע.</p>
            <p><b>שעה:</b> <span class="ltr">Quelle heure est-il? Il est trois heures.</span></p>`,
          sounds: [],
          words: [
            { w: 'mardi', he: 'יום שלישי', d: ['Mardi', 'mardy'], tip: 'אות קטנה!' }, { w: 'mercredi', he: 'יום רביעי', d: ['mercrdi', 'mecredi'], tip: 'מֶרְקְרְדִי' },
            { w: 'jeudi', he: 'יום חמישי', d: ['jedi', 'jeudy'], tip: 'ז׳ֶדִי' }, { w: 'vendredi', he: 'יום שישי', d: ['vandredi', 'vendrdi'], tip: 'וַאנְדְרְדִי' },
            { w: "aujourd'hui", he: 'היום', d: ["aujourdhui", "aujourd'ui"], tip: 'אוֹז׳וּרְדְוִוי' }, { w: 'hier', he: 'אתמול', d: ['ier', 'hiere'], tip: 'יֶר: h שקטה' },
            { w: 'maintenant', he: 'עכשיו', d: ['maintenent', 'mintenant'], tip: 'מֶנְטְנַאן' }, { w: 'semaine', he: 'שבוע', d: ['semeine', 'semène'], tip: 'סְמֶן' },
            { w: 'dimanche', he: 'יום ראשון', d: ['dimonche', 'dimanch'], tip: 'דִימַאנְש' }
          ]
        },
        {
          id: 'fr_travel', icon: '✈️', title: 'שלב 11: נסיעת עבודה',
          body: `
            <ul>
              <li><span class="ltr">Je voudrais une chambre.</span> הייתי רוצה חדר.</li>
              <li><span class="ltr">L'addition, s'il vous plaît.</span> החשבון, בבקשה.</li>
              <li><span class="ltr">Où sont les toilettes?</span> איפה השירותים?</li>
              <li><span class="ltr">à gauche / à droite</span> שמאלה / ימינה</li>
            </ul>`,
          sounds: [],
          words: [
            { w: 'aéroport', he: 'שדה תעופה', d: ['aeroport', 'aéroporte'], tip: 'אַאֶרוֹפּוֹר: t שקטה' }, { w: 'hôtel', he: 'מלון', d: ['hotel', 'ôtel'], tip: 'אוֹטֶל' },
            { w: 'addition', he: 'חשבון (במסעדה)', d: ['adition', 'addission'], tip: 'אַדִיסְיוֹן' }, { w: 'toilettes', he: 'שירותים', d: ['toilette', 'toilets'], tip: 'טְוַאלֶט' },
            { w: 'gauche', he: 'שמאל', d: ['goche', 'gauch'], tip: 'גוֹש' }, { w: 'droite', he: 'ימין', d: ['droit', 'drwate'], tip: 'דְרְוַאט' },
            { w: 'billet', he: 'כרטיס', d: ['biyet', 'bilet'], tip: 'בִּייֶה' }, { w: 'voiture', he: 'מכונית', d: ['voitur', 'vwature'], tip: 'וְוַאטִיר' },
            { w: 'gare', he: 'תחנת רכבת', d: ['garre', 'gar'], tip: 'גַאר' }, { w: 'repas', he: 'ארוחה', d: ['repa', 'repat'], tip: 'רְפַּה' }
          ]
        }
      ]
    },

    words: [],

    dictation: [
      { s: 'Bonjour! Comment ça va?', he: 'שלום! מה שלומך?', lvl: 1, t: 'daily' },
      { s: 'Ça va bien, merci.', he: 'טוב, תודה.', lvl: 1, t: 'daily' },
      { s: "Je m'appelle Erez.", he: 'קוראים לי ארז.', lvl: 1, t: 'daily' },
      { s: 'Je suis ingénieur.', he: 'אני מהנדס.', lvl: 1, t: 'work' },
      { s: "J'ai deux enfants.", he: 'יש לי שני ילדים.', lvl: 1, t: 'daily' },
      { s: "C'est un grand problème.", he: 'זו בעיה גדולה.', lvl: 1, t: 'work' },
      { s: 'Un café, s\'il vous plaît.', he: 'קפה אחד, בבקשה.', lvl: 1, t: 'daily' },
      { s: 'Il y a un problème.', he: 'יש בעיה.', lvl: 1, t: 'work' },
      { s: 'Où sont les toilettes?', he: 'איפה השירותים?', lvl: 1, t: 'daily' },
      { s: "Aujourd'hui, j'ai une réunion.", he: 'היום יש לי ישיבה.', lvl: 2, t: 'work' },
      { s: 'La machine ne marche pas.', he: 'המכונה לא עובדת.', lvl: 2, t: 'work' },
      { s: "Je suis à l'hôtel.", he: 'אני במלון.', lvl: 2, t: 'daily' },
      { s: "Demain, nous allons à l'usine.", he: 'מחר אנחנו הולכים למפעל.', lvl: 2, t: 'work' },
      { s: 'La qualité est très importante.', he: 'האיכות חשובה מאוד.', lvl: 2, t: 'work' },
      { s: 'Je voudrais une chambre pour trois nuits.', he: 'הייתי רוצה חדר לשלושה לילות.', lvl: 2, t: 'daily' },
      { s: 'La réunion est mercredi à dix heures.', he: 'הישיבה ביום רביעי בעשר.', lvl: 2, t: 'work' },
      { s: 'Je ne parle pas bien français.', he: 'אני לא מדבר צרפתית טוב.', lvl: 2, t: 'daily' },
      { s: 'Le fournisseur envoie les pièces cette semaine.', he: 'הספק שולח את החלקים השבוע.', lvl: 3, t: 'work' },
      { s: 'Nous devons améliorer la sécurité sur la ligne.', he: 'אנחנו צריכים לשפר את הבטיחות בקו.', lvl: 3, t: 'work' },
      { s: "L'entretien de la machine est chaque mois.", he: 'האחזקה של המכונה כל חודש.', lvl: 3, t: 'work' },
      { s: "Pourquoi la production est plus basse aujourd'hui?", he: 'למה הייצור נמוך יותר היום?', lvl: 3, t: 'work' },
      { s: "Ma fille étudie l'anglais et le français.", he: 'הבת שלי לומדת אנגלית וצרפתית.', lvl: 3, t: 'daily' },
      { s: "Hier, je suis arrivé très tard à l'aéroport.", he: 'אתמול הגעתי מאוד מאוחר לשדה התעופה.', lvl: 3, t: 'daily' }
    ],

    writePrompts: [
      { p: "Présentez-vous: comment vous vous appelez? D'où venez-vous? (הצג את עצמך)", lvl: 1, t: 'daily' },
      { p: 'Décrivez votre famille. (תאר את המשפחה שלך)', lvl: 1, t: 'daily' },
      { p: 'Décrivez votre travail et votre usine. (תאר את העבודה והמפעל)', lvl: 2, t: 'work' },
      { p: 'Écrivez un message: la réunion est demain à neuf heures. (הודעה על ישיבה)', lvl: 2, t: 'work' },
      { p: "Qu'avez-vous fait le week-end? (מה עשית בסוף השבוע?)", lvl: 3, t: 'daily' }
    ],

    reading: [
      {
        id: 'fr_r1', lvl: 1, t: 'daily', title: "Je m'appelle Paul",
        text: "Bonjour, je m'appelle Paul. Je suis de Lyon. J'ai un frère et une sœur. Mon frère est ingénieur et ma sœur est professeur. Aujourd'hui, je suis à la maison. Demain, je vais au travail.",
        gloss: { bonjour: 'שלום', je: 'אני', "m'appelle": 'קוראים לי', suis: 'אני (להיות)', de: 'מ-', "j'ai": 'יש לי', un: 'אחד', une: 'אחת', 'frère': 'אח', 'sœur': 'אחות', mon: 'שלי', ma: 'שלי', est: 'הוא/היא', 'ingénieur': 'מהנדס', professeur: 'מורה', "aujourd'hui": 'היום', maison: 'בית', demain: 'מחר', vais: 'הולך', travail: 'עבודה', et: 'ו-', la: 'ה-', au: 'ל-' },
        questions: [
          { q: "D'où est Paul? (מאיפה פול?)", opts: ['De Paris', 'De Lyon', 'De Nice'], a: 1 },
          { q: 'Que fait son frère? (מה האח עושה?)', opts: ['Professeur', 'Ingénieur', 'Médecin'], a: 1 },
          { q: "Où est Paul aujourd'hui? (איפה פול היום?)", opts: ['Au travail', 'À la maison', "À l'hôtel"], a: 1 }
        ]
      },
      {
        id: 'fr_r2', lvl: 2, t: 'work', title: "Une visite à l'usine",
        text: "Lundi, l'ingénieur visite l'usine à Toulouse. L'usine a trois lignes de production. Il y a un problème sur la ligne deux: la machine est vieille et elle ne marche pas bien. Le responsable de l'entretien dit qu'il faut une pièce neuve. Le fournisseur envoie la pièce jeudi.",
        gloss: { lundi: 'יום שני', 'ingénieur': 'מהנדס', visite: 'מבקר', usine: 'מפעל', a: 'יש לו', trois: 'שלוש', lignes: 'קווים', production: 'ייצור', 'il y a': 'יש', 'problème': 'בעיה', sur: 'על', deux: 'שתיים', machine: 'מכונה', vieille: 'ישנה', marche: 'עובדת', bien: 'טוב', responsable: 'אחראי', entretien: 'אחזקה', dit: 'אומר', faut: 'צריך', 'pièce': 'חלק', neuve: 'חדשה', fournisseur: 'ספק', envoie: 'שולח', jeudi: 'יום חמישי' },
        questions: [
          { q: "Combien de lignes a l'usine? (כמה קווים?)", opts: ['Deux', 'Trois', 'Quatre'], a: 1 },
          { q: 'Où est le problème? (איפה הבעיה?)', opts: ['Sur la ligne un', 'Sur la ligne deux', 'Au bureau'], a: 1 },
          { q: 'Quand le fournisseur envoie la pièce? (מתי?)', opts: ['Lundi', 'Jeudi', "Aujourd'hui"], a: 1 }
        ]
      },
      {
        id: 'fr_r3', lvl: 3, t: 'daily', title: "Un voyage d'affaires",
        text: "Je suis arrivé à l'aéroport de Paris très tard. J'ai pris un taxi jusqu'à l'hôtel et j'ai demandé une chambre calme. Le matin, j'ai pris un café et un croissant. Ensuite, je suis allé à la réunion avec mes collègues français. Ils parlaient très vite, mais j'ai compris presque tout.",
        gloss: { 'arrivé': 'הגעתי', 'aéroport': 'שדה תעופה', tard: 'מאוחר', pris: 'לקחתי', "jusqu'à": 'עד', 'hôtel': 'מלון', 'demandé': 'ביקשתי', chambre: 'חדר', calme: 'שקט', matin: 'בוקר', ensuite: 'אחר כך', 'allé': 'הלכתי', 'réunion': 'ישיבה', 'collègues': 'עמיתים', parlaient: 'דיברו', vite: 'מהר', compris: 'הבנתי', presque: 'כמעט', tout: 'הכול' },
        questions: [
          { q: "Comment il est allé à l'hôtel? (איך הגיע למלון?)", opts: ['En bus', 'En taxi', 'À pied'], a: 1 },
          { q: "Qu'est-ce qu'il a mangé le matin? (מה אכל בבוקר?)", opts: ['Un croissant', 'Une pizza', 'Rien'], a: 0 },
          { q: 'Il a compris la réunion? (הבין את הישיבה?)', opts: ['Non, rien', 'Presque tout', 'Un peu'], a: 1 }
        ]
      }
    ]
  };

  const accentRe = /[éèêàâçôîûùëïœ]/;
  const pat = w => accentRe.test(w) ? 'accent' : /[stdxpz]$|h/.test(w) ? 'silent' : /eau|au|ai|oi|an|en|on|in|qu|ç/.test(w) ? 'sound' : 'other';
  FR.phonics.lessons.forEach((l, i) => {
    l.words.forEach(wd => FR.words.push({ w: wd.w, he: wd.he, p: pat(wd.w), tip: wd.tip, lvl: i < 6 ? 1 : 2, t: l.id === 'fr_work' ? 'work' : 'daily' }));
  });
  [
    ['entreprise', 'חברה (עסק)', 'work'], ['client', 'לקוח', 'work'], ['commande', 'הזמנה', 'work'], ['livraison', 'משלוח / אספקה', 'work'],
    ['budget', 'תקציב', 'work'], ['entrepôt', 'מחסן', 'work'], ['outil', 'כלי עבודה', 'work'], ['mesure', 'מדידה', 'work'],
    ['amélioration', 'שיפור', 'work'], ['efficacité', 'יעילות', 'work'], ['développement', 'פיתוח', 'work'], ['équipe', 'צוות', 'work'],
    ['aussi', 'גם', 'daily'], ['toujours', 'תמיד', 'daily'], ['ensuite', 'אחר כך', 'daily'], ["j'ai besoin", 'אני צריך', 'daily'],
    ['ville', 'עיר', 'daily'], ['voyage', 'נסיעה', 'daily'], ['aide', 'עזרה', 'daily'], ['difficile', 'קשה', 'daily']
  ].forEach(([w, he, t]) => FR.words.push({ w, he, p: pat(w), lvl: 3, t }));

  window.LANG_DATA.fr = FR;
})();
