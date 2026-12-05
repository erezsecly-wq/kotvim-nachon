// תוכן לימודי לאנגלית: דפוסי שגיאות, כללים, מילים, הכתבות וקטעי קריאה
window.LANG_DATA = window.LANG_DATA || {};

window.LANG_DATA.en = {
  code: 'en',
  name: 'English',
  nameHe: 'אנגלית',
  flag: '🇬🇧',
  ttsLang: 'en-US',
  ltLang: 'en-US',
  translateCode: 'en',

  // דפוסי שגיאות: שם בעברית, רמז קצר (ניסיון שני), והכלל שמסביר אותם
  patterns: {
    double:     { name: 'אותיות כפולות', hint: 'בדוק את האותיות הכפולות: אולי חסרה אות כפולה, או שיש כפולה מיותרת.', rule: 'r_double' },
    silent_e:   { name: 'E שקטה', hint: 'שים לב ל-e בסוף הבסיס: לפעמים מורידים אותה לפני סיומת, ולפעמים משאירים.', rule: 'r_silent_e' },
    ie_ei:      { name: 'ie / ei', hint: 'בדוק את הסדר של i ו-e.', rule: 'r_ie' },
    silent:     { name: 'אות שקטה', hint: 'יש במילה אות שלא שומעים בהגייה. אמור את המילה לעצמך "כמו שהיא כתובה".', rule: 'r_silent' },
    sound:      { name: 'צליל עם כמה כתיבים', hint: 'אחד הצלילים במילה נכתב באותיות אחרות ממה שנדמה (למשל f=ph, k=ch).', rule: 'r_sounds' },
    suffix:     { name: 'סיומות', hint: 'בדוק את הסיומת של המילה (‎-tion/-sion, ‎-able/-ible, ‎-ance/-ence).', rule: 'r_suffix' },
    y_rule:     { name: 'y שהופכת ל-i', hint: 'בדוק אם ה-y צריכה להפוך ל-i לפני הסיומת.', rule: 'r_y' },
    vowel:      { name: 'בלבול בתנועות', hint: 'הבעיה באחת התנועות (a, e, i, o, u) – כנראה בהברה שלא מודגשת.', rule: 'r_schwa' },
    homophone:  { name: 'מילים שנשמעות אותו דבר', hint: 'יש מילה אחרת שנשמעת בדיוק אותו דבר. איזו מתאימה כאן במשמעות?', rule: 'r_homophones' },
    swap:       { name: 'אותיות שהתחלפו', hint: 'שתי אותיות התחלפו במקום. קרא לאט אות-אות.', rule: 'r_method' },
    capital:    { name: 'אות גדולה', hint: 'בדוק אם המילה צריכה להתחיל באות גדולה (או קטנה).', rule: 'r_capital' },
    accent:     { name: 'סימני ניקוד', hint: 'האותיות נכונות, אבל חסר או מיותר סימן ניקוד.', rule: 'r_method' },
    missing:    { name: 'אות חסרה', hint: 'חסרה אות. חלק את המילה להברות ואמור כל הברה.', rule: 'r_method' },
    extra:      { name: 'אות מיותרת', hint: 'יש אות מיותרת. חלק את המילה להברות ובדוק כל הברה.', rule: 'r_method' },
    other:      { name: 'שגיאת כתיב', hint: 'חלק את המילה להברות ובדוק כל הברה בנפרד.', rule: 'r_method' },
    grammar:    { name: 'דקדוק', hint: '', rule: 'g_agreement' }
  },

  // מילים שנשמעות אותו דבר (לזיהוי homophones)
  homophones: [
    ['their', 'there', "they're"], ['your', "you're"], ['its', "it's"], ['to', 'too', 'two'],
    ['then', 'than'], ['affect', 'effect'], ['accept', 'except'], ['lose', 'loose'],
    ['quite', 'quiet'], ['weather', 'whether'], ['hear', 'here'], ['know', 'no'],
    ['write', 'right'], ['buy', 'by', 'bye'], ['whose', "who's"], ['where', 'wear', 'were'],
    ['piece', 'peace'], ['week', 'weak'], ['new', 'knew'], ['our', 'hour'], ['meet', 'meat'],
    ['sea', 'see'], ['one', 'won'], ['passed', 'past'], ['brake', 'break'], ['principal', 'principle']
  ],

  // כללים: איות ודקדוק
  rules: [
    {
      id: 'r_method', group: 'spelling', icon: '🧠',
      title: 'שיטה: איך לומדים לאיית מילה',
      body: `
        <p>כשמילה "לא נכנסת לראש", אל תכתוב אותה שוב ושוב בלי לחשוב. השתמש בשיטת <b>תסתכל, תגיד, תכסה, תכתוב, תבדוק</b>:</p>
        <ol>
          <li><b>תסתכל</b> על המילה ומצא את החלק הקשה (למשל ה-a ב-sep<b>a</b>rate).</li>
          <li><b>תגיד</b> אותה בקול, לאט, <b>כמו שהיא כתובה</b>: "sep-A-rate", "Wed-NES-day".</li>
          <li><b>תכסה</b> את המילה.</li>
          <li><b>תכתוב</b> אותה מהזיכרון.</li>
          <li><b>תבדוק</b> אות-אות. טעית? חזור לשלב 1.</li>
        </ol>
        <p>טיפים נוספים:</p>
        <ul>
          <li><b>חלק להברות:</b> in·for·ma·tion. קל יותר לאיית 4 חלקים קטנים מאשר מילה אחת ארוכה.</li>
          <li><b>חפש מילה בתוך מילה:</b> <b>bus</b>iness, <b>hear</b>t, be<b>lie</b>ve ("never believe a lie").</li>
          <li><b>המצא משפט זיכרון</b> לחלק הקשה. ככל שהוא מצחיק יותר, תזכור טוב יותר.</li>
        </ul>`,
      examples: [
        ['Wednesday', 'Wed-nes-day: אומרים בראש את ה-d וה-e שלא שומעים'],
        ['business', 'bus-i-ness: יש bus בתוך business'],
        ['believe', 'never believe a lie: יש lie בתוך believe']
      ],
      words: ['Wednesday', 'business', 'believe', 'February', 'library', 'different', 'interesting']
    },
    {
      id: 'r_double', group: 'spelling', icon: '👯',
      title: 'מתי מכפילים אות',
      body: `
        <p><b>הכלל המרכזי (1-1-1):</b> במילה עם <b>הברה אחת</b>, שנגמרת ב<b>תנועה אחת + עיצור אחד</b>, מכפילים את העיצור האחרון לפני סיומת שמתחילה בתנועה (‎-ing, ‎-ed, ‎-er, ‎-est).</p>
        <p>stop → sto<b>pp</b>ed &nbsp; run → ru<b>nn</b>ing &nbsp; big → bi<b>gg</b>er</p>
        <p><b>במילה עם שתי הברות:</b> מכפילים רק אם <b>ההטעמה על ההברה האחרונה</b>.</p>
        <p>be·<b>GIN</b> → begi<b>nn</b>ing &nbsp; ad·<b>MIT</b> → admi<b>tt</b>ed &nbsp; אבל <b>VIS</b>·it → visited (ההטעמה בהתחלה, לא מכפילים)</p>
        <p><b>לא מכפילים:</b> w, x, y (fix → fixing, play → playing), ושתי תנועות לפני העיצור (rain → raining).</p>
        <p><b>מילים נפוצות עם כפולות שצריך פשוט לזכור:</b></p>
        <ul>
          <li>ne<b>c</b>e<b>ss</b>ary: "one Collar, two Sleeves" (c אחת, שתי s)</li>
          <li>a<b>cc</b>o<b>mm</b>odate: שתי c ושתי m ("יש מקום לשתי מיטות")</li>
          <li>o<b>cc</b>a<b>s</b>ion: שתי c, s אחת</li>
          <li>to<b>m</b>o<b>rr</b>ow: m אחת, שתי r</li>
          <li>unti<b>l</b>: רק l אחת! (אבל till עם שתיים)</li>
        </ul>`,
      examples: [
        ['beginning', 'be·GIN + ing: ההטעמה בסוף, לכן nn'],
        ['stopped', 'stop: הברה אחת, תנועה + עיצור, לכן pp'],
        ['visited', 'VIS·it: ההטעמה בהתחלה, לכן t אחת'],
        ['necessary', 'one Collar, two Sleeves']
      ],
      exceptions: 'בבריטית מכפילים l גם בלי הטעמה (travelled), באמריקאית לא (traveled). שתי הצורות נכונות.',
      words: ['beginning', 'stopped', 'running', 'bigger', 'admitted', 'visited', 'necessary', 'accommodate', 'occasion', 'tomorrow', 'until', 'embarrass', 'address', 'success', 'committee', 'really', 'different', 'possible', 'swimming', 'planning']
    },
    {
      id: 'r_silent_e', group: 'spelling', icon: '🤫',
      title: 'E שקטה בסוף מילה',
      body: `
        <p>הרבה מילים נגמרות ב-e שלא שומעים: make, write, hope, use.</p>
        <p><b>לפני סיומת שמתחילה בתנועה</b> (‎-ing, ‎-ed, ‎-able, ‎-er) <b>מורידים את ה-e:</b></p>
        <p>make → making &nbsp; write → writing &nbsp; hope → hoping &nbsp; use → usable</p>
        <p><b>לפני סיומת שמתחילה בעיצור</b> (‎-ful, ‎-ment, ‎-ly, ‎-ness) <b>משאירים את ה-e:</b></p>
        <p>hope → hopeful &nbsp; move → movement &nbsp; late → lately</p>
        <p><b>שים לב להבדל:</b> writing (i ארוכה, t אחת) ⟵⟶ written (i קצרה, tt). אותו דבר hoping (לקוות) ⟵⟶ hopping (לקפץ).</p>`,
      examples: [
        ['writing', 'write − e + ing'],
        ['hopeful', 'hope + ful: הסיומת מתחילה בעיצור, ה-e נשארת'],
        ['coming', 'come − e + ing']
      ],
      exceptions: 'argue → argument, true → truly, nine → ninth (ה-e יורדת למרות הכלל). אחרי ce/ge משאירים את ה-e לפני ‎-able/-ous: noticeable, courageous.',
      words: ['writing', 'making', 'hoping', 'coming', 'having', 'using', 'movement', 'lately', 'hopeful', 'argument', 'truly', 'noticeable', 'written', 'improving', 'giving']
    },
    {
      id: 'r_ie', group: 'spelling', icon: '🔀',
      title: 'ie או ei?',
      body: `
        <p>החרוז המפורסם: <b>"i before e, except after c"</b>. כלומר i לפני e, חוץ מאחרי c, כשהצליל הוא "אִי" ארוכה (ee):</p>
        <p>bel<b>ie</b>ve, p<b>ie</b>ce, ach<b>ie</b>ve, f<b>ie</b>ld &nbsp;·&nbsp; אחרי c: re<b>cei</b>ve, <b>cei</b>ling, de<b>cei</b>ve</p>
        <p><b>כשהצליל הוא "אֵיי" (ay)</b>, כותבים ei: n<b>ei</b>ghbor, w<b>ei</b>ght, <b>ei</b>ght, v<b>ei</b>n</p>
        <p><b>טריק לפיסה:</b> "a <b>pie</b>ce of <b>pie</b>". לחבר: "a <b>fri</b>end is there till the <b>end</b>".</p>`,
      examples: [
        ['receive', 'אחרי c, לכן ei'],
        ['believe', 'never believe a lie'],
        ['neighbor', 'צליל "אֵיי", לכן ei']
      ],
      exceptions: 'weird, seize, either, neither, their, foreign, science, height. אלה יוצאים מן הכלל שפשוט צריך לזכור ("weird is weird").',
      words: ['believe', 'piece', 'friend', 'receive', 'ceiling', 'achieve', 'field', 'neighbor', 'weight', 'eight', 'weird', 'their', 'foreign', 'science', 'receipt', 'either']
    },
    {
      id: 'r_silent', group: 'spelling', icon: '👻',
      title: 'אותיות שקטות',
      body: `
        <p>באנגלית יש הרבה אותיות שכותבים אבל לא שומעים. הן מגיעות מההגייה הישנה של המילה. הצירופים הנפוצים:</p>
        <ul>
          <li><b>kn</b>: <b>k</b>now, <b>k</b>nife, <b>k</b>nee (ה-k שקטה)</li>
          <li><b>wr</b>: <b>w</b>rite, <b>w</b>rong (ה-w שקטה)</li>
          <li><b>mb</b>: clim<b>b</b>, thum<b>b</b>, com<b>b</b> (ה-b שקטה)</li>
          <li><b>gn</b>: si<b>g</b>n, desi<b>g</b>n, forei<b>g</b>n (ה-g שקטה)</li>
          <li><b>wh</b>: w<b>h</b>ich, w<b>h</b>ere, w<b>h</b>at (ה-h כמעט לא נשמעת)</li>
          <li><b>gh</b>: ni<b>gh</b>t, li<b>gh</b>t, dau<b>gh</b>ter, thou<b>gh</b>t</li>
          <li><b>t</b>: lis<b>t</b>en, cas<b>t</b>le, of<b>t</b>en</li>
          <li><b>l</b>: wa<b>l</b>k, ta<b>l</b>k, shou<b>l</b>d, cou<b>l</b>d, wou<b>l</b>d</li>
          <li><b>h בהתחלה</b>: <b>h</b>our, <b>h</b>onest</li>
          <li><b>אחרות</b>: dou<b>b</b>t, de<b>b</b>t, i<b>s</b>land, recei<b>p</b>t, ans<b>w</b>er, We<b>d</b>nesday</li>
        </ul>
        <p><b>הטריק:</b> אמור את המילה בראש <b>כמו שהיא כתובה</b>: "K-nife", "Wed-nes-day", "sho-L-d". זה מרגיש מוזר, וזה בדיוק מה שעוזר לזכור.</p>`,
      examples: [
        ['knife', 'אומרים בראש: K-nife'],
        ['should', 'could, would, should: כולן עם l שקטה'],
        ['Wednesday', 'Wed-nes-day']
      ],
      words: ['knife', 'know', 'knee', 'write', 'wrong', 'climb', 'sign', 'which', 'night', 'daughter', 'listen', 'often', 'walk', 'should', 'could', 'would', 'hour', 'honest', 'Wednesday', 'island', 'receipt', 'doubt', 'answer', 'thought']
    },
    {
      id: 'r_sounds', group: 'spelling', icon: '🔊',
      title: 'צליל אחד, כמה כתיבים',
      body: `
        <p>באנגלית אותו צליל יכול להיכתב בכמה דרכים. אלה הנפוצים:</p>
        <ul>
          <li><b>f</b>: f / <b>ph</b> / <b>gh</b>: fun, <b>ph</b>one, <b>ph</b>oto, lau<b>gh</b>, enou<b>gh</b></li>
          <li><b>k</b>: c / k / <b>ck</b> / <b>ch</b>: cat, kid, ba<b>ck</b>, s<b>ch</b>ool, <b>ch</b>aracter</li>
          <li><b>s</b>: s / <b>c</b> (לפני e, i, y): <b>c</b>ity, <b>c</b>enter, ni<b>c</b>e</li>
          <li><b>sh</b> באמצע מילה: <b>ti</b> / <b>ci</b> / <b>ssi</b>: na<b>ti</b>on, spe<b>ci</b>al, mi<b>ssi</b>on</li>
          <li><b>j</b>: j / <b>g</b> / <b>dge</b>: <b>g</b>iant, bri<b>dge</b>, ju<b>dge</b></li>
          <li><b>er</b>: er / ir / ur / or / <b>ear</b>: her, b<b>ir</b>d, t<b>ur</b>n, w<b>or</b>d, l<b>ear</b>n</li>
          <li><b>ough</b>: הכתיב הכי מבלבל! thr<b>ough</b> (oo), th<b>ough</b> (o), th<b>ough</b>t (aw), en<b>ough</b> (uff)</li>
        </ul>
        <p><b>כלל ck:</b> אחרי <b>תנועה קצרה</b> בסוף הברה כותבים ck (back, neck, quick). אחרי עיצור או תנועה ארוכה כותבים k (bank, cake, look).</p>
        <p><b>כלל dge:</b> אחרי תנועה קצרה כותבים dge (bridge, edge). אחרי עיצור או תנועה ארוכה כותבים ge (large, page).</p>`,
      examples: [
        ['phone', 'f נכתבת ph (מיוונית)'],
        ['school', 'k נכתבת ch (מיוונית)'],
        ['special', 'sh נכתבת ci']
      ],
      words: ['phone', 'photo', 'enough', 'laugh', 'school', 'character', 'city', 'nice', 'special', 'nation', 'bridge', 'judge', 'learn', 'early', 'through', 'though', 'thought', 'technology', 'quick', 'knowledge']
    },
    {
      id: 'r_suffix', group: 'spelling', icon: '🔚',
      title: 'סיומות: tion/sion, able/ible, ance/ence',
      body: `
        <p><b>‎-tion / ‎-sion / ‎-ssion / ‎-cian</b> (כולן נשמעות "שֶן"):</p>
        <ul>
          <li><b>‎-tion</b>: הנפוצה ביותר, במיוחד כשהפועל נגמר ב-t/te: educa<b>te</b> → educa<b>tion</b>, inform → informa<b>tion</b></li>
          <li><b>‎-sion</b>: כשהפועל נגמר ב-d/de/se: deci<b>de</b> → deci<b>sion</b>, expan<b>d</b> → expan<b>sion</b></li>
          <li><b>‎-ssion</b>: כשהפועל נגמר ב-mit או ss: per<b>mit</b> → permi<b>ssion</b>, discu<b>ss</b> → discu<b>ssion</b></li>
          <li><b>‎-cian</b>: למקצועות של אנשים: musi<b>cian</b>, electri<b>cian</b></li>
        </ul>
        <p><b>‎-able / ‎-ible:</b> אם <b>מה שלפני הסיומת הוא מילה שלמה</b>, כותבים ‎-able: <b>comfort</b>able, <b>avail</b>able, <b>accept</b>able. אם לא, כותבים ‎-ible: <b>poss</b>ible, <b>vis</b>ible, <b>terr</b>ible.</p>
        <p><b>‎-ance / ‎-ence, ‎-ant / ‎-ent:</b> בעיקר צריך לזכור. טריק: אם יש מילה קרובה עם ‎-ation, כנראה ‎-ance (toler<b>ation</b> → toler<b>ance</b>).</p>
        <p><b>‎-ly:</b> פשוט מוסיפים למילה, גם אם היא נגמרת ב-l: real + ly = rea<b>ll</b>y, final + ly = fina<b>ll</b>y, usual + ly = usua<b>ll</b>y.</p>`,
      examples: [
        ['decision', 'decide → decision (‎-de הופך ל-sion)'],
        ['comfortable', 'comfort הוא מילה שלמה, לכן ‎-able'],
        ['finally', 'final + ly, לכן ll']
      ],
      words: ['education', 'information', 'decision', 'permission', 'discussion', 'musician', 'comfortable', 'available', 'possible', 'visible', 'responsible', 'difference', 'independent', 'appearance', 'finally', 'usually', 'really', 'professional', 'conclusion', 'experience']
    },
    {
      id: 'r_y', group: 'spelling', icon: '🔁',
      title: 'y שהופכת ל-i',
      body: `
        <p><b>עיצור + y</b> בסוף מילה: לפני סיומת, ה-y <b>הופכת ל-i</b>:</p>
        <p>happy → happ<b>i</b>ness &nbsp; carry → carr<b>i</b>ed &nbsp; city → cit<b>i</b>es &nbsp; easy → eas<b>i</b>ly &nbsp; busy → bus<b>i</b>ness</p>
        <p><b>חוץ מלפני ‎-ing:</b> study → stud<b>y</b>ing (אחרת היו שתי i ברצף).</p>
        <p><b>תנועה + y:</b> ה-y <b>נשארת</b>: play → pla<b>y</b>ed, day → da<b>y</b>s, enjoy → enjo<b>y</b>ment.</p>`,
      examples: [
        ['studied', 'study + ed: עיצור + y, לכן i'],
        ['studying', 'לפני ‎-ing ה-y נשארת'],
        ['played', 'תנועה + y, לכן y נשארת']
      ],
      exceptions: 'day → daily, pay → paid, say → said, lay → laid',
      words: ['happiness', 'studied', 'studying', 'cities', 'carried', 'easily', 'business', 'beautiful', 'played', 'families', 'tried', 'companies', 'said', 'paid', 'daily']
    },
    {
      id: 'r_schwa', group: 'spelling', icon: '😶',
      title: 'התנועה שלא שומעים',
      body: `
        <p>בהברה שלא מודגשת, כמעט כל תנועה נשמעת כמו "אֶ" חלשה. לכן לא שומעים אם זו a, e, i או o: sep<b>a</b>rate, defin<b>i</b>tely, gramm<b>a</b>r.</p>
        <p><b>טריק 1: מצא מילה קרובה שבה התנועה מודגשת:</b></p>
        <ul>
          <li>defin<b>i</b>te ← f<b>i</b>nite (מודגש: fine)</li>
          <li>gramm<b>a</b>r ← gramm<b>a</b>tical</li>
          <li>hist<b>o</b>ry ← hist<b>o</b>rical</li>
          <li>comp<b>e</b>tition ← comp<b>e</b>te</li>
        </ul>
        <p><b>טריק 2: אמור בראש כמו שכתוב:</b> sep-<b>A</b>-rate, cat-<b>E</b>-go-ry, choc-<b>O</b>-late, en-<b>VI</b>-RON-ment.</p>
        <p><b>טריק 3: משפט זיכרון:</b> "there's <b>a rat</b> in sep<b>arat</b>e".</p>`,
      examples: [
        ['separate', "there's a rat in separate"],
        ['definitely', 'definite ← finite'],
        ['environment', 'en-vi-RON-ment: יש n לפני ה-m']
      ],
      words: ['separate', 'definitely', 'grammar', 'calendar', 'category', 'privilege', 'describe', 'desperate', 'temperature', 'interesting', 'vegetable', 'chocolate', 'restaurant', 'government', 'environment', 'February', 'library', 'probably', 'experience', 'opportunity']
    },
    {
      id: 'r_homophones', group: 'spelling', icon: '👂',
      title: 'מילים שנשמעות אותו דבר',
      body: `
        <p>אלה מילים שנשמעות <b>בדיוק אותו דבר</b> אבל נכתבות אחרת. בודק איות רגיל לא תמיד יתפוס אותן!</p>
        <ul>
          <li><b>their</b> (שלהם) · <b>there</b> (שם) · <b>they're</b> (=they are)</li>
          <li><b>your</b> (שלך) · <b>you're</b> (=you are)</li>
          <li><b>its</b> (שלו, של חפץ) · <b>it's</b> (=it is)</li>
          <li><b>to</b> (אל, ל-) · <b>too</b> (גם, מדי) · <b>two</b> (2)</li>
          <li><b>then</b> (אז) · <b>than</b> (מאשר)</li>
          <li><b>affect</b> (פועל: להשפיע) · <b>effect</b> (שם עצם: השפעה)</li>
          <li><b>lose</b> (להפסיד/לאבד) · <b>loose</b> (רופף)</li>
          <li><b>quite</b> (די, למדי) · <b>quiet</b> (שקט)</li>
          <li><b>weather</b> (מזג אוויר) · <b>whether</b> (האם)</li>
        </ul>
        <p><b>הטריק לגרש (apostrophe):</b> פרק את המילה. אם אפשר להגיד "it is" / "you are" / "they are", צריך גרש. אם לא, בלי גרש.</p>
        <p><b>there</b> מכילה <b>here</b> (מקום). <b>their</b> מכילה <b>heir</b> (יורש, שייכות).</p>`,
      examples: [
        ["it's", 'It\'s raining = It is raining'],
        ['its', 'The dog wagged its tail (הזנב שלו)'],
        ['than', 'She is taller than me (השוואה)']
      ],
      quiz: [
        { q: '___ car is parked outside.', opts: ['Their', 'There', "They're"], a: 0 },
        { q: 'I think ___ going to be late.', opts: ['their', 'there', "they're"], a: 2 },
        { q: 'Put the box over ___.', opts: ['their', 'there', "they're"], a: 1 },
        { q: '___ welcome to join us.', opts: ['Your', "You're"], a: 1 },
        { q: 'Is this ___ phone?', opts: ['your', "you're"], a: 0 },
        { q: 'The company changed ___ logo.', opts: ['its', "it's"], a: 0 },
        { q: '___ a beautiful day.', opts: ['Its', "It's"], a: 1 },
        { q: 'This coffee is ___ hot to drink.', opts: ['to', 'too', 'two'], a: 1 },
        { q: 'He is older ___ his brother.', opts: ['then', 'than'], a: 1 },
        { q: 'First we eat, ___ we go.', opts: ['then', 'than'], a: 0 },
        { q: 'Did the rain ___ the game?', opts: ['affect', 'effect'], a: 0 },
        { q: "Don't ___ your keys.", opts: ['lose', 'loose'], a: 0 },
        { q: 'Please be ___ in the library.', opts: ['quite', 'quiet'], a: 1 },
        { q: "I don't know ___ he will come.", opts: ['weather', 'whether'], a: 1 }
      ]
    },
    {
      id: 'r_capital', group: 'spelling', icon: '🔠',
      title: 'אות גדולה (Capital letter)',
      body: `
        <p>באנגלית כותבים <b>אות גדולה</b> בתחילת:</p>
        <ul>
          <li>כל משפט</li>
          <li>המילה <b>I</b> (אני), תמיד, גם באמצע משפט</li>
          <li>שמות של אנשים, ערים ומדינות: David, London, Israel</li>
          <li>ימים וחודשים: Monday, February (אבל לא עונות: summer)</li>
          <li>שפות ולאומים: English, Hebrew, French</li>
          <li>שמות חברות ותארים לפני שם: Google, Dr. Cohen</li>
        </ul>`,
      examples: [
        ['I', 'Yesterday I went home'],
        ['Monday', 'ימים בשבוע תמיד באות גדולה'],
        ['English', 'שפות תמיד באות גדולה']
      ],
      words: ['Monday', 'Wednesday', 'February', 'English', 'Hebrew', 'Israel', 'January', 'Saturday']
    },

    // ---------- דקדוק ----------
    {
      id: 'g_tense', group: 'grammar', icon: '⏳',
      title: 'זמנים: עבר והווה פשוט',
      body: `
        <p><b>הווה פשוט (Present Simple)</b>: לדברים שקורים באופן קבוע. עם he/she/it מוסיפים <b>s</b>:</p>
        <p>I work · he work<b>s</b> · she go<b>es</b> · it stud<b>ies</b></p>
        <p><b>עבר פשוט (Past Simple)</b>: בדרך כלל מוסיפים <b>‎-ed</b>: work → work<b>ed</b>, play → play<b>ed</b>.</p>
        <p><b>פעלים לא סדירים</b>: צריך לזכור. הנפוצים:</p>
        <p>go → <b>went</b> · buy → <b>bought</b> · think → <b>thought</b> · teach → <b>taught</b> · catch → <b>caught</b> · bring → <b>brought</b> · write → <b>wrote</b> · take → <b>took</b> · see → <b>saw</b> · say → <b>said</b> · pay → <b>paid</b> · send → <b>sent</b></p>
        <p><b>שים לב:</b> אחרי did / didn't הפועל חוזר לצורת הבסיס: I didn't <b>go</b> (ולא didn't went).</p>`,
      quiz: [
        { q: 'She ___ to work every day.', opts: ['go', 'goes', 'going'], a: 1 },
        { q: 'Yesterday I ___ a new phone.', opts: ['buyed', 'bought', 'buy'], a: 1 },
        { q: "I didn't ___ him at the meeting.", opts: ['see', 'saw', 'seen'], a: 0 },
        { q: 'He ___ me an email last night.', opts: ['send', 'sended', 'sent'], a: 2 },
        { q: 'They ___ about it for a long time.', opts: ['thinked', 'thought', 'think'], a: 1 },
        { q: 'My son ___ English at school.', opts: ['study', 'studys', 'studies'], a: 2 },
        { q: 'We ___ the bill and left.', opts: ['paid', 'payed', 'pay'], a: 0 }
      ]
    },
    {
      id: 'g_articles', group: 'grammar', icon: '📰',
      title: 'a / an / the',
      body: `
        <p><b>a / an</b>: "אחד כלשהו", דבר שמוזכר בפעם הראשונה. <b>the</b>: דבר מסוים שכבר ידוע.</p>
        <p><b>a או an?</b> הבחירה תלויה ב<b>צליל</b> הראשון, לא באות:</p>
        <ul>
          <li><b>an</b> לפני צליל של תנועה: an apple, an email, <b>an hour</b> (ה-h שקטה!)</li>
          <li><b>a</b> לפני צליל של עיצור: a car, <b>a university</b> (נשמע "יוּ"), <b>a European</b> country</li>
        </ul>
        <p><b>בלי article:</b> כשמדברים באופן כללי ברבים או על דברים שלא סופרים: I like dogs. Water is important.</p>`,
      quiz: [
        { q: 'I waited for ___ hour.', opts: ['a', 'an'], a: 1 },
        { q: 'She studies at ___ university.', opts: ['a', 'an'], a: 0 },
        { q: 'Please send me ___ email.', opts: ['a', 'an'], a: 1 },
        { q: 'I bought a book. ___ book is very interesting.', opts: ['A', 'The'], a: 1 },
        { q: 'He is ___ honest man.', opts: ['a', 'an'], a: 1 },
        { q: 'It was ___ useful meeting.', opts: ['a', 'an'], a: 0 }
      ]
    },
    {
      id: 'g_agreement', group: 'grammar', icon: '🤝',
      title: 'התאמה: נושא ופועל',
      body: `
        <p>הפועל צריך להתאים לנושא, ביחיד או ברבים:</p>
        <ul>
          <li>he/she/it <b>is</b> · they/we/you <b>are</b></li>
          <li>he/she/it <b>has</b> · I/they <b>have</b></li>
          <li>he/she/it <b>doesn't</b> · I/they <b>don't</b></li>
          <li>he/she/it <b>was</b> · they/we/you <b>were</b></li>
        </ul>
        <p><b>There is / There are:</b> there <b>is</b> a problem · there <b>are</b> two problems.</p>
        <p><b>זהירות:</b> everyone, everybody, nobody, each הם ביחיד: Everyone <b>is</b> here.</p>`,
      quiz: [
        { q: "He ___ like coffee.", opts: ["don't", "doesn't"], a: 1 },
        { q: 'There ___ many people at the party.', opts: ['was', 'were'], a: 1 },
        { q: 'Everyone ___ ready.', opts: ['is', 'are'], a: 0 },
        { q: 'My parents ___ a new car.', opts: ['has', 'have'], a: 1 },
        { q: 'There ___ a problem with the file.', opts: ['is', 'are'], a: 0 },
        { q: 'She ___ at home yesterday.', opts: ['was', 'were'], a: 0 }
      ]
    },
    {
      id: 'g_prepositions', group: 'grammar', icon: '📍',
      title: 'in / on / at לזמנים ומקומות',
      body: `
        <p><b>זמנים:</b></p>
        <ul>
          <li><b>at</b>: שעה מדויקת: at 5 o'clock, at night, at the weekend (בריטית)</li>
          <li><b>on</b>: יום ותאריך: on Monday, on 5 May, on my birthday</li>
          <li><b>in</b>: חודש, שנה, עונה, חלקי יום: in June, in 2024, in summer, in the morning</li>
        </ul>
        <p><b>מקומות:</b></p>
        <ul>
          <li><b>at</b>: נקודה או כתובת: at home, at work, at the office</li>
          <li><b>on</b>: על משטח: on the table, on the wall, on the second floor</li>
          <li><b>in</b>: בתוך: in the room, in London, in a car</li>
        </ul>`,
      quiz: [
        { q: 'The meeting is ___ Monday.', opts: ['in', 'on', 'at'], a: 1 },
        { q: "I'll call you ___ 6 o'clock.", opts: ['in', 'on', 'at'], a: 2 },
        { q: 'She was born ___ 1990.', opts: ['in', 'on', 'at'], a: 0 },
        { q: 'He is still ___ work.', opts: ['in', 'on', 'at'], a: 2 },
        { q: 'I usually read ___ the evening.', opts: ['in', 'on', 'at'], a: 0 },
        { q: 'The picture is ___ the wall.', opts: ['in', 'on', 'at'], a: 1 }
      ]
    },
    {
      id: 'g_punctuation', group: 'grammar', icon: '✏️',
      title: 'פיסוק וגרש',
      body: `
        <p><b>גרש (')</b> משמש לשני דברים:</p>
        <ul>
          <li><b>קיצור</b>: do not → don't, I am → I'm, it is → it's</li>
          <li><b>שייכות</b>: David<b>'s</b> car (המכונית של דוד), the students<b>'</b> books (ברבים, הגרש אחרי ה-s)</li>
        </ul>
        <p><b>שים לב:</b> its, yours, theirs, hers הן שייכות <b>בלי</b> גרש!</p>
        <p><b>פסיק:</b> אחרי מילת פתיחה (However, ...), לפני but/so שמחברים שני משפטים, וברשימה (apples, bananas and grapes).</p>
        <p><b>רווח:</b> באנגלית אין רווח לפני סימן פיסוק: Hello, how are you? (ולא Hello , how are you ?)</p>`,
      quiz: [
        { q: 'This is my ___ office.', opts: ["manager's", 'managers', "managers's"], a: 0 },
        { q: 'I ___ know the answer.', opts: ["dont", "don't", "do'nt"], a: 1 },
        { q: 'Is this book ___?', opts: ["your's", 'yours'], a: 1 },
        { q: 'The ___ room is on the left. (רבים: החדר של הילדים)', opts: ["girl's", "girls'"], a: 1 }
      ]
    }
  ],

  // מאגר מילים: w=מילה, he=תרגום, p=דפוס, syl=הברות ([] = החלק הקשה), tip=טריק, lvl=רמה 1-3, t=נושא
  words: [
    { w: 'separate', he: 'נפרד / להפריד', p: 'vowel', syl: 'sep·[a]·rate', tip: "there's a rat in separate", lvl: 2, t: 'daily' },
    { w: 'definitely', he: 'בהחלט', p: 'vowel', syl: 'def·[i]·nite·ly', tip: 'definite ← finite', lvl: 2, t: 'daily' },
    { w: 'necessary', he: 'הכרחי', p: 'double', syl: 'ne·[c]e·[ss]ar·y', tip: 'one Collar, two Sleeves', lvl: 2, t: 'work' },
    { w: 'accommodate', he: 'לארח / להכיל', p: 'double', syl: 'a[cc]·o[mm]·o·date', tip: 'שתי c ושתי m', lvl: 3, t: 'work' },
    { w: 'occasion', he: 'הזדמנות / אירוע', p: 'double', syl: 'o[cc]·a·[s]ion', tip: 'שתי c, s אחת', lvl: 2, t: 'daily' },
    { w: 'tomorrow', he: 'מחר', p: 'double', syl: 'to·[m]o·[rr]ow', tip: 'm אחת, שתי r', lvl: 1, t: 'daily' },
    { w: 'until', he: 'עד', p: 'double', syl: 'un·ti[l]', tip: 'רק l אחת!', lvl: 1, t: 'daily' },
    { w: 'beginning', he: 'התחלה', p: 'double', syl: 'be·gi[nn]·ing', tip: 'be·GIN + ing, לכן nn', lvl: 1, t: 'daily' },
    { w: 'embarrass', he: 'להביך', p: 'double', syl: 'em·ba[rr]·a[ss]', tip: 'שתי r ושתי s, כמו להאדים פעמיים', lvl: 3, t: 'daily' },
    { w: 'address', he: 'כתובת', p: 'double', syl: 'a[dd]·re[ss]', tip: 'שתי d ושתי s', lvl: 1, t: 'work' },
    { w: 'success', he: 'הצלחה', p: 'double', syl: 'su[cc]·ce[ss]', tip: 'שתי c ושתי s', lvl: 2, t: 'work' },
    { w: 'committee', he: 'ועדה', p: 'double', syl: 'co[mm]·i[tt]·[ee]', tip: 'mm, tt, ee: שלוש כפולות', lvl: 3, t: 'work' },
    { w: 'really', he: 'באמת', p: 'suffix', syl: 're·a[ll]y', tip: 'real + ly', lvl: 1, t: 'daily' },
    { w: 'different', he: 'שונה', p: 'double', syl: 'di[ff]·er·ent', tip: 'di-FF-er-ent: שתי f', lvl: 1, t: 'daily' },
    { w: 'possible', he: 'אפשרי', p: 'suffix', syl: 'po[ss]·[i]ble', tip: 'poss לא מילה שלמה, לכן ‎-ible', lvl: 1, t: 'daily' },
    { w: 'stopped', he: 'עצר', p: 'double', syl: 'sto[pp]ed', tip: '1-1-1: מכפילים', lvl: 1, t: 'daily' },
    { w: 'running', he: 'רץ', p: 'double', syl: 'ru[nn]·ing', tip: '1-1-1: מכפילים', lvl: 1, t: 'daily' },
    { w: 'writing', he: 'כתיבה', p: 'silent_e', syl: 'wr[i]·ting', tip: 'write − e + ing (t אחת!)', lvl: 1, t: 'daily' },
    { w: 'written', he: 'כתוב', p: 'double', syl: 'wri[tt]en', tip: 'i קצרה, לכן tt', lvl: 2, t: 'daily' },
    { w: 'coming', he: 'בא', p: 'silent_e', syl: 'com·ing', tip: 'come − e + ing', lvl: 1, t: 'daily' },
    { w: 'having', he: 'שיש', p: 'silent_e', syl: 'hav·ing', tip: 'have − e + ing', lvl: 1, t: 'daily' },
    { w: 'argument', he: 'ויכוח / טיעון', p: 'silent_e', syl: 'ar·gu·[m]ent', tip: 'argue מאבדת את ה-e', lvl: 2, t: 'work' },
    { w: 'truly', he: 'באמת', p: 'silent_e', syl: 'tru·ly', tip: 'true מאבדת את ה-e', lvl: 2, t: 'daily' },
    { w: 'believe', he: 'להאמין', p: 'ie_ei', syl: 'be·l[ie]ve', tip: 'never believe a lie', lvl: 1, t: 'daily' },
    { w: 'receive', he: 'לקבל', p: 'ie_ei', syl: 're·c[ei]ve', tip: 'אחרי c, לכן ei', lvl: 2, t: 'work' },
    { w: 'friend', he: 'חבר', p: 'ie_ei', syl: 'fr[ie]nd', tip: 'a friend till the end', lvl: 1, t: 'daily' },
    { w: 'piece', he: 'חתיכה', p: 'ie_ei', syl: 'p[ie]ce', tip: 'a piece of pie', lvl: 1, t: 'daily' },
    { w: 'weird', he: 'מוזר', p: 'ie_ei', syl: 'w[ei]rd', tip: 'weird is weird: יוצא מהכלל', lvl: 2, t: 'daily' },
    { w: 'foreign', he: 'זר', p: 'ie_ei', syl: 'for·[ei][g]n', tip: 'ei וגם g שקטה', lvl: 3, t: 'work' },
    { w: 'neighbor', he: 'שכן', p: 'ie_ei', syl: 'n[eigh]·bor', tip: 'צליל "אֵיי", לכן ei', lvl: 2, t: 'daily' },
    { w: 'receipt', he: 'קבלה', p: 'silent', syl: 're·c[ei][p]t', tip: 'p שקטה + ei אחרי c', lvl: 2, t: 'work' },
    { w: 'knife', he: 'סכין', p: 'silent', syl: '[k]nife', tip: 'K-nife', lvl: 1, t: 'daily' },
    { w: 'know', he: 'לדעת', p: 'silent', syl: '[k]now', tip: 'K-now', lvl: 1, t: 'daily' },
    { w: 'knowledge', he: 'ידע', p: 'silent', syl: '[k]now·le[dge]', tip: 'know + ledge', lvl: 2, t: 'work' },
    { w: 'write', he: 'לכתוב', p: 'silent', syl: '[w]rite', tip: 'W-rite', lvl: 1, t: 'daily' },
    { w: 'wrong', he: 'שגוי', p: 'silent', syl: '[w]rong', tip: 'W-rong', lvl: 1, t: 'daily' },
    { w: 'which', he: 'איזה / אשר', p: 'silent', syl: 'w[h]ich', tip: 'wh כמו what, where', lvl: 1, t: 'daily' },
    { w: 'should', he: 'צריך', p: 'silent', syl: 'shou[l]d', tip: 'could, would, should: l שקטה', lvl: 1, t: 'daily' },
    { w: 'could', he: 'יכול', p: 'silent', syl: 'cou[l]d', tip: 'could, would, should: l שקטה', lvl: 1, t: 'daily' },
    { w: 'would', he: 'היה (תנאי)', p: 'silent', syl: 'wou[l]d', tip: 'could, would, should: l שקטה', lvl: 1, t: 'daily' },
    { w: 'listen', he: 'להקשיב', p: 'silent', syl: 'lis·[t]en', tip: 'lis-T-en', lvl: 1, t: 'daily' },
    { w: 'often', he: 'לעתים קרובות', p: 'silent', syl: 'of·[t]en', tip: 'of-T-en', lvl: 1, t: 'daily' },
    { w: 'hour', he: 'שעה', p: 'silent', syl: '[h]our', tip: 'h שקטה (an hour)', lvl: 1, t: 'daily' },
    { w: 'honest', he: 'כן, ישר', p: 'silent', syl: '[h]on·est', tip: 'h שקטה (an honest man)', lvl: 2, t: 'daily' },
    { w: 'Wednesday', he: 'יום רביעי', p: 'silent', syl: 'We[d]·[nes]·day', tip: 'Wed-nes-day', lvl: 1, t: 'daily' },
    { w: 'island', he: 'אי', p: 'silent', syl: 'i[s]·land', tip: 'is a land', lvl: 2, t: 'daily' },
    { w: 'answer', he: 'תשובה', p: 'silent', syl: 'an[s][w]er', tip: 'ans-W-er', lvl: 1, t: 'daily' },
    { w: 'daughter', he: 'בת', p: 'silent', syl: 'dau[gh]·ter', tip: 'augh = "או"', lvl: 2, t: 'daily' },
    { w: 'thought', he: 'חשב / מחשבה', p: 'sound', syl: 'th[ough]t', tip: 'think → thought', lvl: 2, t: 'daily' },
    { w: 'through', he: 'דרך', p: 'sound', syl: 'thr[ough]', tip: 'ough = "או" ארוכה', lvl: 2, t: 'daily' },
    { w: 'enough', he: 'מספיק', p: 'sound', syl: 'e·n[ough]', tip: 'ough = "אף"', lvl: 1, t: 'daily' },
    { w: 'phone', he: 'טלפון', p: 'sound', syl: '[ph]one', tip: 'f = ph', lvl: 1, t: 'daily' },
    { w: 'school', he: 'בית ספר', p: 'sound', syl: 's[ch]ool', tip: 'k = ch', lvl: 1, t: 'daily' },
    { w: 'character', he: 'דמות / אופי', p: 'sound', syl: '[ch]ar·ac·ter', tip: 'k = ch', lvl: 2, t: 'daily' },
    { w: 'special', he: 'מיוחד', p: 'sound', syl: 'spe·[ci]al', tip: 'sh = ci', lvl: 1, t: 'daily' },
    { w: 'technology', he: 'טכנולוגיה', p: 'sound', syl: 'te[ch]·nol·o·gy', tip: 'k = ch', lvl: 2, t: 'work' },
    { w: 'schedule', he: 'לוח זמנים', p: 'sound', syl: 's[ch]ed·ule', tip: 'sch כמו school', lvl: 2, t: 'work' },
    { w: 'colleague', he: 'עמית לעבודה', p: 'sound', syl: 'co[ll]·[eague]', tip: 'll + eague (league = ליגה)', lvl: 3, t: 'work' },
    { w: 'education', he: 'חינוך', p: 'suffix', syl: 'ed·u·ca·[tion]', tip: 'educate → education', lvl: 2, t: 'work' },
    { w: 'information', he: 'מידע', p: 'suffix', syl: 'in·for·ma·[tion]', tip: 'inform + ation', lvl: 1, t: 'work' },
    { w: 'decision', he: 'החלטה', p: 'suffix', syl: 'de·ci·[sion]', tip: 'decide → decision', lvl: 2, t: 'work' },
    { w: 'permission', he: 'רשות', p: 'suffix', syl: 'per·mi[ssion]', tip: 'permit → permission', lvl: 2, t: 'work' },
    { w: 'discussion', he: 'דיון', p: 'suffix', syl: 'dis·cu[ssion]', tip: 'discuss → discussion', lvl: 2, t: 'work' },
    { w: 'comfortable', he: 'נוח', p: 'suffix', syl: 'com·fort·[able]', tip: 'comfort מילה שלמה, לכן ‎-able', lvl: 2, t: 'daily' },
    { w: 'available', he: 'זמין', p: 'suffix', syl: 'a·vail·[able]', tip: 'avail + able', lvl: 2, t: 'work' },
    { w: 'responsible', he: 'אחראי', p: 'suffix', syl: 're·spon·s[ible]', tip: 'respons לא מילה שלמה, לכן ‎-ible', lvl: 2, t: 'work' },
    { w: 'difference', he: 'הבדל', p: 'suffix', syl: 'dif·fer·[ence]', tip: 'different → difference', lvl: 2, t: 'daily' },
    { w: 'independent', he: 'עצמאי', p: 'suffix', syl: 'in·de·pend·[ent]', tip: 'כל התנועות כאן הן e', lvl: 3, t: 'work' },
    { w: 'appearance', he: 'מראה', p: 'suffix', syl: 'ap·pear·[ance]', tip: 'appear + ance', lvl: 3, t: 'daily' },
    { w: 'finally', he: 'לבסוף', p: 'suffix', syl: 'fi·na[ll]y', tip: 'final + ly', lvl: 1, t: 'daily' },
    { w: 'usually', he: 'בדרך כלל', p: 'suffix', syl: 'u·su·a[ll]y', tip: 'usual + ly', lvl: 1, t: 'daily' },
    { w: 'professional', he: 'מקצועי', p: 'double', syl: 'pro·fe[ss]·ion·al', tip: 'f אחת, שתי s', lvl: 2, t: 'work' },
    { w: 'experience', he: 'ניסיון', p: 'suffix', syl: 'ex·pe·ri·[ence]', tip: 'ex-PE-ri-ence', lvl: 2, t: 'work' },
    { w: 'happiness', he: 'אושר', p: 'y_rule', syl: 'hap·p[i]·ness', tip: 'happy: y → i', lvl: 1, t: 'daily' },
    { w: 'studied', he: 'למד', p: 'y_rule', syl: 'stud·[i]ed', tip: 'study: y → i', lvl: 1, t: 'daily' },
    { w: 'cities', he: 'ערים', p: 'y_rule', syl: 'cit·[ies]', tip: 'city: y → ies', lvl: 1, t: 'daily' },
    { w: 'easily', he: 'בקלות', p: 'y_rule', syl: 'eas·[i]·ly', tip: 'easy: y → i', lvl: 1, t: 'daily' },
    { w: 'business', he: 'עסק', p: 'y_rule', syl: 'bus·[i]·ness', tip: 'יש bus בתוך business', lvl: 1, t: 'work' },
    { w: 'beautiful', he: 'יפה', p: 'vowel', syl: '[beau]·ti·ful', tip: 'Big Elephants Are Usually...: b-e-a-u', lvl: 1, t: 'daily' },
    { w: 'companies', he: 'חברות', p: 'y_rule', syl: 'com·pa·n[ies]', tip: 'company: y → ies', lvl: 2, t: 'work' },
    { w: 'grammar', he: 'דקדוק', p: 'vowel', syl: 'gram·m[a]r', tip: 'grammatical ← a', lvl: 2, t: 'daily' },
    { w: 'calendar', he: 'לוח שנה', p: 'vowel', syl: 'cal·en·d[a]r', tip: 'נגמר ב-ar', lvl: 2, t: 'work' },
    { w: 'category', he: 'קטגוריה', p: 'vowel', syl: 'cat·[e]·go·ry', tip: 'cat-E-gory', lvl: 2, t: 'work' },
    { w: 'privilege', he: 'זכות יתר', p: 'vowel', syl: 'priv·[i]·lege', tip: 'אין d! priv-I-lege', lvl: 3, t: 'work' },
    { w: 'describe', he: 'לתאר', p: 'vowel', syl: 'd[e]·scribe', tip: 'de- כמו decide', lvl: 2, t: 'daily' },
    { w: 'temperature', he: 'טמפרטורה', p: 'vowel', syl: 'tem·p[er]·a·ture', tip: 'tem-PER-a-ture', lvl: 2, t: 'daily' },
    { w: 'interesting', he: 'מעניין', p: 'vowel', syl: 'in·[ter]·est·ing', tip: 'in-TER-est-ing', lvl: 1, t: 'daily' },
    { w: 'vegetable', he: 'ירק', p: 'vowel', syl: 'veg·[e]·ta·ble', tip: 'veg-E-table', lvl: 1, t: 'daily' },
    { w: 'restaurant', he: 'מסעדה', p: 'vowel', syl: 'rest·[au]·rant', tip: 'rest + au + rant', lvl: 2, t: 'daily' },
    { w: 'government', he: 'ממשלה', p: 'silent', syl: 'gov·er[n]·ment', tip: 'govern + ment', lvl: 2, t: 'work' },
    { w: 'environment', he: 'סביבה', p: 'silent', syl: 'en·vi·ro[n]·ment', tip: 'en-vi-RON-ment', lvl: 3, t: 'work' },
    { w: 'February', he: 'פברואר', p: 'silent', syl: 'Feb·[r]u·ar·y', tip: 'Feb-RU-ary', lvl: 1, t: 'daily' },
    { w: 'library', he: 'ספרייה', p: 'silent', syl: 'li·b[r]ar·y', tip: 'li-BRAR-y', lvl: 1, t: 'daily' },
    { w: 'probably', he: 'כנראה', p: 'vowel', syl: 'prob·[ab]·ly', tip: 'probable → probably', lvl: 1, t: 'daily' },
    { w: 'opportunity', he: 'הזדמנות', p: 'double', syl: 'o[pp]·or·tu·ni·ty', tip: 'pp', lvl: 2, t: 'work' },
    { w: 'immediately', he: 'מיד', p: 'double', syl: 'i[mm]e·di·[ate]·ly', tip: 'immediate + ly', lvl: 2, t: 'work' },
    { w: 'recommend', he: 'להמליץ', p: 'double', syl: 're·[c]o·[mm]end', tip: 'c אחת, שתי m', lvl: 2, t: 'work' },
    { w: 'guarantee', he: 'אחריות / להבטיח', p: 'silent', syl: 'g[u]ar·an·tee', tip: 'gu + arantee', lvl: 3, t: 'work' },
    { w: 'mistake', he: 'טעות', p: 'silent_e', syl: 'mis·tak[e]', tip: 'mis + take', lvl: 1, t: 'daily' },
    { w: 'already', he: 'כבר', p: 'double', syl: 'a[l]·read·y', tip: 'l אחת: al + ready', lvl: 1, t: 'daily' },
    { w: 'together', he: 'ביחד', p: 'vowel', syl: 'to·ge·th[er]', tip: 'to + get + her', lvl: 1, t: 'daily' },
    { w: 'quiet', he: 'שקט', p: 'homophone', syl: 'qui·[et]', tip: 'quiet (שקט) ≠ quite (די)', lvl: 1, t: 'daily' },
    { w: 'whether', he: 'האם', p: 'homophone', syl: '[wh]eth·er', tip: 'whether (האם) ≠ weather (מזג אוויר)', lvl: 2, t: 'work' },
    { w: 'although', he: 'למרות ש', p: 'sound', syl: 'a[l]·th[ough]', tip: 'al + though (l אחת)', lvl: 2, t: 'daily' },
    { w: 'height', he: 'גובה', p: 'ie_ei', syl: 'h[eigh]t', tip: 'eigh כמו eight', lvl: 2, t: 'daily' },
    { w: 'minute', he: 'דקה', p: 'vowel', syl: 'min·[u]te', tip: 'min-U-te', lvl: 1, t: 'daily' },
    { w: 'surprise', he: 'הפתעה', p: 'silent', syl: 's[u][r]·prise', tip: 'sur-prise: יש r!', lvl: 2, t: 'daily' },
    { w: 'meeting', he: 'פגישה', p: 'vowel', syl: 'm[ee]t·ing', tip: 'meet + ing', lvl: 1, t: 'work' },
    { w: 'attached', he: 'מצורף', p: 'double', syl: 'a[tt]a[ch]ed', tip: 'שתי t, ואין t לפני ch', lvl: 2, t: 'work' },
    { w: 'sincerely', he: 'בכנות (בסיום מכתב)', p: 'silent_e', syl: 'sin·cer[e]·ly', tip: 'sincere + ly (ה-e נשארת)', lvl: 2, t: 'work' },
    { w: 'regards', he: 'בברכה', p: 'other', syl: 're·gards', tip: 'Best regards', lvl: 1, t: 'work' },
    { w: 'appreciate', he: 'להעריך', p: 'double', syl: 'a[pp]re·[c]i·ate', tip: 'pp + ci', lvl: 2, t: 'work' },
    { w: 'convenient', he: 'נוח (זמן/מקום)', p: 'vowel', syl: 'con·ve·n[ie]nt', tip: 'con-VEN-ient', lvl: 3, t: 'work' },
    { w: 'colleagues', he: 'עמיתים', p: 'sound', syl: 'co[ll]·[eague]s', tip: 'colleague + s', lvl: 3, t: 'work' },
    { w: 'efficient', he: 'יעיל', p: 'sound', syl: 'e[ff]i·[ci]ent', tip: 'ff + ci', lvl: 3, t: 'work' },
    { w: 'maintenance', he: 'תחזוקה', p: 'vowel', syl: 'main·t[e]·nance', tip: 'maintain → mainTENance (בלי ai!)', lvl: 3, t: 'work' },
    { w: 'occurred', he: 'קרה', p: 'double', syl: 'o[cc]u[rr]ed', tip: 'cc וגם rr', lvl: 3, t: 'work' },
    { w: 'questionnaire', he: 'שאלון', p: 'double', syl: 'ques·tio[nn]aire', tip: 'nn', lvl: 3, t: 'work' }
  ],

  // משפטים להכתבה לפי רמה ונושא
  dictation: [
    { s: 'I will see you tomorrow at the library.', lvl: 1, t: 'daily' },
    { s: 'My friend is coming to visit on Wednesday.', lvl: 1, t: 'daily' },
    { s: 'We should listen to the teacher.', lvl: 1, t: 'daily' },
    { s: 'It was a beautiful day at the beach.', lvl: 1, t: 'daily' },
    { s: 'I know the answer to this question.', lvl: 1, t: 'daily' },
    { s: 'She bought a new phone last week.', lvl: 1, t: 'daily' },
    { s: 'Please write your address here.', lvl: 1, t: 'work' },
    { s: 'The meeting starts in one hour.', lvl: 1, t: 'work' },
    { s: 'I usually finish work early on Friday.', lvl: 1, t: 'work' },
    { s: 'Thank you for the information.', lvl: 1, t: 'work' },

    { s: 'I definitely believe that we made the right decision.', lvl: 2, t: 'daily' },
    { s: 'Their neighbors are separate from the rest of the building.', lvl: 2, t: 'daily' },
    { s: 'It is necessary to check the temperature every morning.', lvl: 2, t: 'daily' },
    { s: 'He was too embarrassed to admit his mistake.', lvl: 2, t: 'daily' },
    { s: 'We went to a restaurant with a very interesting menu.', lvl: 2, t: 'daily' },
    { s: 'I received your email and I will answer it immediately.', lvl: 2, t: 'work' },
    { s: 'Please let me know when you are available.', lvl: 2, t: 'work' },
    { s: 'The schedule for the meeting is attached.', lvl: 2, t: 'work' },
    { s: 'I appreciate your help with the discussion.', lvl: 2, t: 'work' },
    { s: 'We need permission before we change the process.', lvl: 2, t: 'work' },

    { s: 'Although the weather was terrible, the occasion was a great success.', lvl: 3, t: 'daily' },
    { s: 'The hotel could not accommodate all of our guests.', lvl: 3, t: 'daily' },
    { s: 'I am not sure whether my daughter will be comfortable there.', lvl: 3, t: 'daily' },
    { s: 'Honesty is a privilege that should never be taken for granted.', lvl: 3, t: 'daily' },
    { s: 'The committee recommended an independent review of the maintenance process.', lvl: 3, t: 'work' },
    { s: 'Please fill out the questionnaire and return it to my colleague.', lvl: 3, t: 'work' },
    { s: 'The error occurred because the equipment was not maintained properly.', lvl: 3, t: 'work' },
    { s: 'We guarantee that the new technology is more efficient.', lvl: 3, t: 'work' },
    { s: 'It would be convenient to schedule the meeting for next Wednesday.', lvl: 3, t: 'work' },
    { s: 'I would appreciate it if you could send me the receipt.', lvl: 3, t: 'work' }
  ],

  // נושאים לכתיבה חופשית
  writePrompts: [
    { p: 'Write about your weekend. What did you do?', lvl: 1, t: 'daily' },
    { p: 'Describe your favorite food and why you like it.', lvl: 1, t: 'daily' },
    { p: 'Write a short message to a friend inviting them to dinner.', lvl: 1, t: 'daily' },
    { p: 'Write an email to a colleague asking to move a meeting to another day.', lvl: 2, t: 'work' },
    { p: 'Describe a place you visited and what you remember about it.', lvl: 2, t: 'daily' },
    { p: 'Write an email to your manager explaining a problem at work and suggesting a solution.', lvl: 3, t: 'work' },
    { p: 'What are the advantages and disadvantages of working from home?', lvl: 3, t: 'work' },
    { p: 'Write a thank-you email to a colleague who helped you with a project.', lvl: 2, t: 'work' }
  ],

  // קטעי קריאה עם מילון ושאלות
  reading: [
    {
      id: 'en_r1', lvl: 1, t: 'daily', title: 'A Busy Morning',
      text: "Every morning, Dan wakes up at six o'clock. He drinks a cup of coffee and reads the news on his phone. Then he takes his daughter to school. On Wednesday, he usually goes to the library before work, because it is quiet there. Dan likes his mornings, but he is often tired by the afternoon.",
      gloss: { wakes: 'מתעורר', drinks: 'שותה', news: 'חדשות', daughter: 'בת', usually: 'בדרך כלל', library: 'ספרייה', quiet: 'שקט', often: 'לעתים קרובות', tired: 'עייף', afternoon: 'אחר הצהריים', because: 'כי' },
      questions: [
        { q: 'What time does Dan wake up?', opts: ['At five', 'At six', 'At seven'], a: 1 },
        { q: 'Why does Dan go to the library?', opts: ['Because it is quiet', 'To meet friends', 'To buy books'], a: 0 },
        { q: 'How does Dan often feel in the afternoon?', opts: ['Happy', 'Hungry', 'Tired'], a: 2 }
      ]
    },
    {
      id: 'en_r2', lvl: 1, t: 'work', title: 'A Message from the Office',
      text: "Hi Sarah, the meeting tomorrow will start at ten, not at nine. Please bring the new schedule and the information about the project. If you are not available, write to me before the end of the day. Thank you, Michael.",
      gloss: { meeting: 'פגישה', tomorrow: 'מחר', bring: 'להביא', schedule: 'לוח זמנים', information: 'מידע', project: 'פרויקט', available: 'זמין', before: 'לפני' },
      questions: [
        { q: 'When will the meeting start?', opts: ['At nine', 'At ten', 'At eleven'], a: 1 },
        { q: 'What should Sarah bring?', opts: ['Coffee', 'The schedule and information', 'Her laptop'], a: 1 },
        { q: 'What should Sarah do if she is not available?', opts: ['Call Michael', 'Write to Michael', 'Come later'], a: 1 }
      ]
    },
    {
      id: 'en_r3', lvl: 2, t: 'daily', title: 'Learning a New Language',
      text: "Many adults believe it is too late to learn a new language. However, research shows that adults can learn very successfully. The secret is to practice a little every day instead of a lot once a week. It is also important not to be embarrassed by mistakes. Every mistake is an opportunity to learn something new. Reading short texts, writing messages and listening to podcasts are all excellent ways to improve.",
      gloss: { adults: 'מבוגרים', believe: 'מאמינים', however: 'עם זאת', research: 'מחקר', successfully: 'בהצלחה', secret: 'סוד', instead: 'במקום', embarrassed: 'נבוכים', mistakes: 'טעויות', opportunity: 'הזדמנות', excellent: 'מצוינות', improve: 'להשתפר' },
      questions: [
        { q: 'According to the text, what is the secret of learning?', opts: ['Studying a lot once a week', 'Practicing a little every day', 'Learning only as a child'], a: 1 },
        { q: 'How should we think about mistakes?', opts: ['As an opportunity to learn', 'As something embarrassing', 'As something to hide'], a: 0 },
        { q: 'Which of these is NOT mentioned as a way to improve?', opts: ['Listening to podcasts', 'Writing messages', 'Watching movies'], a: 2 }
      ]
    },
    {
      id: 'en_r4', lvl: 2, t: 'work', title: 'Working From Home',
      text: "Since the pandemic, many companies allow their employees to work from home. Employees save time because they do not need to travel to the office. On the other hand, some people feel lonely and find it difficult to separate work from their personal life. Managers also need new ways to communicate with their teams. Many companies now use a hybrid model: two or three days in the office and the rest at home.",
      gloss: { pandemic: 'מגפה', companies: 'חברות', allow: 'מאפשרות', employees: 'עובדים', save: 'חוסכים', travel: 'לנסוע', lonely: 'בודדים', difficult: 'קשה', separate: 'להפריד', personal: 'אישי', communicate: 'לתקשר', hybrid: 'משולב' },
      questions: [
        { q: 'What is one advantage of working from home?', opts: ['Saving travel time', 'Meeting more people', 'Higher salary'], a: 0 },
        { q: 'What problem do some people have?', opts: ['They travel too much', 'They feel lonely', 'They work less'], a: 1 },
        { q: 'What is a hybrid model?', opts: ['Only working at home', 'Only working in the office', 'Some days at home and some in the office'], a: 2 }
      ]
    },
    {
      id: 'en_r5', lvl: 3, t: 'work', title: 'Writing a Professional Email',
      text: "A professional email should be clear, polite and concise. Begin with an appropriate greeting and, if necessary, a brief introduction. State the purpose of your message in the first paragraph, so the reader immediately understands what you need. Avoid long sentences and unnecessary details. Before sending, always proofread your message: spelling mistakes can give the impression that you are careless, even if your ideas are excellent. Finally, end with a courteous closing, such as \"Best regards\" or \"Sincerely\".",
      gloss: { professional: 'מקצועי', polite: 'מנומס', concise: 'תמציתי', appropriate: 'מתאים', greeting: 'פתיחה, ברכה', brief: 'קצר', purpose: 'מטרה', immediately: 'מיד', avoid: 'הימנע', unnecessary: 'מיותרים', proofread: 'להגיה, לבדוק', impression: 'רושם', careless: 'רשלני', courteous: 'אדיב', closing: 'סיום' },
      questions: [
        { q: 'Where should you state the purpose of the email?', opts: ['In the first paragraph', 'At the end', 'In the subject only'], a: 0 },
        { q: 'Why is it important to proofread?', opts: ['To make the email longer', 'Mistakes can make you look careless', 'It is required by law'], a: 1 },
        { q: "What does 'concise' mean?", opts: ['Long and detailed', 'Short and clear', 'Friendly'], a: 1 }
      ]
    },
    {
      id: 'en_r6', lvl: 3, t: 'daily', title: 'Why English Spelling Is So Strange',
      text: "English spelling is notoriously difficult, and there are historical reasons for this. Hundreds of years ago, words such as 'knight' and 'knife' were actually pronounced with the 'k'. Over time the pronunciation changed, but the spelling remained the same. In addition, English borrowed thousands of words from French, Latin and Greek, and each language brought its own spelling conventions. That is why 'ph' in 'phone' sounds like 'f', a pattern inherited from Greek. Understanding these patterns can make spelling feel less random and much easier to remember.",
      gloss: { notoriously: 'ידוע לשמצה', historical: 'היסטוריות', pronounced: 'הוגו', pronunciation: 'הגייה', remained: 'נשאר', borrowed: 'שאלה', conventions: 'מוסכמות', pattern: 'דפוס', inherited: 'עבר בירושה', random: 'אקראי', 'in addition': 'בנוסף' },
      questions: [
        { q: "Why does 'knife' have a silent 'k'?", opts: ['It was a printing mistake', 'The k used to be pronounced', 'It came from Greek'], a: 1 },
        { q: "Where does the 'ph' spelling come from?", opts: ['French', 'Latin', 'Greek'], a: 2 },
        { q: 'What is the main idea of the text?', opts: ['English spelling has historical reasons', 'English is easier than French', 'Spelling is not important'], a: 0 }
      ]
    }
  ]
};
