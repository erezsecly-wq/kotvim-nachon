// אנגלית מאפס: מסלול למי שלא יודע אנגלית בכלל (או כמעט).
// מופעל לפי פרופיל (S.lang().zero) – מבחן הרמה ממליץ עליו, ואפשר להפעיל ידנית במסלול הלימוד.
// אחרי 10 הצעדים האלה ממשיכים למסלול הצלילים הרגיל (שלב 1: התנועות הקצרות).
(function () {
  const EN = window.LANG_DATA.en;

  EN.zero = {
    welcome: 'באנגלית לא תמיד כותבים כמו ששומעים, ולכן לומדים כל מילה בשלושה צעדים: שומעים, רואים איך היא כתובה (עם תרגום ואיך אומרים אותה בעברית), וכותבים בעצמנו. מתחילים ממילים שצריך כל יום.',
    courseIntro: 'מסלול <b>מאפס</b>: 10 צעדים של מילים ומשפטים ראשונים (שלום, מספרים, משפחה, "אני / יש לי", זמנים, שאלות, עבודה ונסיעות). ליד כל מילה יש תרגום ואיך אומרים אותה. אחרי הצעדים האלה ממשיכים לחלק של <b>הצלילים והאותיות</b>, שם לומדים למה המילים נכתבות כמו שהן נכתבות.',
    lessons: [
      {
        id: 'z_abc', icon: '🔠', title: 'צעד 1: האותיות ומילים ראשונות',
        body: `
          <p>באנגלית יש <b>26 אותיות</b>. כותבים משמאל לימין, ולכל אות יש צורה גדולה (<span class="ltr">A B C</span>) וקטנה (<span class="ltr">a b c</span>). אות גדולה כותבים בתחילת משפט, בשמות, ותמיד במילה <span class="ltr"><b>I</b></span> (אני).</p>
          <p>לכל אות יש <b>שם</b> (איך אומרים אותה כשמאייתים) ו<b>צליל</b> (איך היא נשמעת בתוך מילה). למשל לאות <span class="ltr">b</span> קוראים "בִּי", אבל במילה <span class="ltr">big</span> היא נשמעת "בּ".</p>
          <p><b>5 אותיות תנועה:</b> <span class="ltr">a e i o u</span>. הן ממלאות את תפקיד הניקוד בעברית. כמעט בכל מילה יש לפחות אחת.</p>
          <p class="muted">אל תדאג אם עוד לא ברור למה מילה נכתבת כך. בשלב הזה לומדים לזהות ולכתוב מילים קצרות, ואת הכללים לומדים בהמשך המסלול.</p>`,
        sounds: [['a', 'שם: אֵיי · צליל: אַ', 'cat, bag'], ['e', 'שם: אִי · צליל: אֶ', 'yes, ten'], ['i', 'שם: אַיי · צליל: אִ', 'it, big'], ['o', 'שם: אוֹ · צליל: אָ', 'on, box'], ['u', 'שם: יוּ · צליל: אַ', 'up, bus']],
        words: [
          { w: 'yes', he: 'כן', tip: 'יֶס' }, { w: 'no', he: 'לא', tip: 'נוֹ' }, { w: 'and', he: 'ו- (וגם)', tip: 'אֶנְד' },
          { w: 'the', he: 'ה- (הידיעה)', tip: 'דְ׳ה – th נשמע בין "ד" ל"ז"' }, { w: 'is', he: 'הוא / זה (נמצא)', tip: 'אִיז' },
          { w: 'it', he: 'זה', tip: 'אִיט' }, { w: 'in', he: 'בתוך, ב-', tip: 'אִין' }, { w: 'on', he: 'על', tip: 'אוֹן' },
          { w: 'big', he: 'גדול', tip: 'בִּיג' }, { w: 'box', he: 'קופסה', tip: 'בּוֹקְס – x נשמע "קס"' },
          { w: 'cat', he: 'חתול', tip: 'קֶאט' }, { w: 'bus', he: 'אוטובוס', tip: 'בַּאס' }
        ]
      },
      {
        id: 'z_hello', icon: '👋', title: 'צעד 2: שלום, תודה ונימוס',
        body: `
          <p>המשפטים הראשונים שכל אחד צריך:</p>
          <ul>
            <li><span class="ltr">Hello! / Hi!</span> שלום · <span class="ltr">Good morning</span> בוקר טוב · <span class="ltr">Good night</span> לילה טוב · <span class="ltr">Bye / Goodbye</span> להתראות</li>
            <li><span class="ltr">How are you?</span> מה שלומך? · <span class="ltr">I am fine, thank you.</span> אני בסדר, תודה.</li>
            <li><span class="ltr">My name is Dan.</span> קוראים לי דן. · <span class="ltr">Nice to meet you.</span> נעים להכיר.</li>
            <li><span class="ltr">Please</span> בבקשה · <span class="ltr">Thank you / Thanks</span> תודה · <span class="ltr">Sorry</span> סליחה (התנצלות) · <span class="ltr">Excuse me</span> סליחה (לפנות למישהו)</li>
          </ul>
          <p><b>שים לב לכתיב:</b> ב-<span class="ltr">hello</span> ו-<span class="ltr">sorry</span> יש אות כפולה (<span class="ltr">ll, rr</span>), אבל שומעים אותה פעם אחת. ב-<span class="ltr">night</span> האותיות <span class="ltr">gh</span> שקטות לגמרי.</p>`,
        sounds: [],
        words: [
          { w: 'hello', he: 'שלום', tip: 'הֶלוֹ – שתי l' }, { w: 'thank you', he: 'תודה', tip: 'תֶ׳נְק יוּ – th כמו ת׳ עם לשון בין השיניים' },
          { w: 'please', he: 'בבקשה', tip: 'פְּלִיז – ea נשמע "אִי", ובסוף e שקטה' }, { w: 'sorry', he: 'סליחה', tip: 'סוֹרִי – שתי r' },
          { w: 'good', he: 'טוב', tip: 'גוּד – שתי o' }, { w: 'morning', he: 'בוקר', tip: 'מוֹרְנִינְג' },
          { w: 'night', he: 'לילה', tip: 'נַייט – gh שקטות' }, { w: 'name', he: 'שם', tip: 'נֵיים – e בסוף שקטה ו"מאריכה" את a' },
          { w: 'nice', he: 'נחמד', tip: 'נַייס – c נשמעת "ס"' }, { w: 'friend', he: 'חבר', tip: 'פְרֶנְד – ie, למרות שנשמע רק "אֶ"' },
          { w: 'goodbye', he: 'להתראות', tip: 'גוּדְבַּיי' }, { w: 'fine', he: 'בסדר', tip: 'פַיין' }
        ]
      },
      {
        id: 'z_numbers', icon: '🔢', title: 'צעד 3: מספרים',
        body: `
          <p>0-10: <span class="ltr">zero, one, two, three, four, five, six, seven, eight, nine, ten</span>.</p>
          <p>11-12 מיוחדים: <span class="ltr">eleven, twelve</span>. 13-19 נגמרים ב-<span class="ltr"><b>teen</b></span>: <span class="ltr">thirteen, fifteen...</span></p>
          <p>עשרות נגמרות ב-<span class="ltr"><b>ty</b></span>: <span class="ltr">twenty (20), thirty (30), forty (40), fifty (50)</span>. ואז <span class="ltr">hundred (100), thousand (1,000), million</span>.</p>
          <p><b>מלכודות כתיב:</b> <span class="ltr">one</span> נשמע "וואן", <span class="ltr">two</span> נשמע "טוּ" (ה-w שקטה), <span class="ltr">eight</span> נשמע "אֵייט", ו-<span class="ltr">forty</span> בלי u (אבל <span class="ltr">four</span> עם u).</p>
          <p><b>בעבודה:</b> אחוז = <span class="ltr">percent</span>. נקודה עשרונית אומרים <span class="ltr">point</span>: 2.5 = <span class="ltr">two point five</span>.</p>`,
        sounds: [['1-5', '', 'one, two, three, four, five'], ['6-10', '', 'six, seven, eight, nine, ten']],
        words: [
          { w: 'one', he: '1', tip: 'וַואן – נכתב one!' }, { w: 'two', he: '2', tip: 'טוּ – w שקטה' }, { w: 'three', he: '3', tip: 'תְ׳רִי' },
          { w: 'four', he: '4', tip: 'פוֹר' }, { w: 'five', he: '5', tip: 'פַייב' }, { w: 'six', he: '6', tip: 'סִיקְס' },
          { w: 'seven', he: '7', tip: 'סֶבֶן' }, { w: 'eight', he: '8', tip: 'אֵייט – eigh נשמע "אֵיי"' }, { w: 'nine', he: '9', tip: 'נַיין' },
          { w: 'ten', he: '10', tip: 'טֶן' }, { w: 'twenty', he: '20', tip: 'טְוֶנְטִי' }, { w: 'hundred', he: '100', tip: 'הַאנְדְרֶד' },
          { w: 'thousand', he: '1000', tip: 'תָ׳אוּזֶנְד' }, { w: 'percent', he: 'אחוז', tip: 'פֶּרְסֶנְט' }
        ]
      },
      {
        id: 'z_people', icon: '👨‍👩‍👧', title: 'צעד 4: אני, אתה, משפחה',
        body: `
          <p><b>כינויי גוף:</b> <span class="ltr">I</span> אני (תמיד באות גדולה!) · <span class="ltr">you</span> אתה / את / אתם · <span class="ltr">he</span> הוא · <span class="ltr">she</span> היא · <span class="ltr">it</span> זה (לדבר, לא לאדם) · <span class="ltr">we</span> אנחנו · <span class="ltr">they</span> הם / הן.</p>
          <p><b>שייכות:</b> <span class="ltr">my</span> שלי · <span class="ltr">your</span> שלך · <span class="ltr">his</span> שלו · <span class="ltr">her</span> שלה · <span class="ltr">our</span> שלנו. לדוגמה: <span class="ltr">my brother</span> = אחי.</p>
          <p>באנגלית אין זכר ונקבה בשמות עצם ובפעלים, כך ש-<span class="ltr">you</span> מתאים לכולם. זה הרבה יותר פשוט מבעברית.</p>`,
        sounds: [],
        words: [
          { w: 'you', he: 'אתה / את', tip: 'יוּ' }, { w: 'he', he: 'הוא', tip: 'הִי' }, { w: 'she', he: 'היא', tip: 'שִׁי' },
          { w: 'we', he: 'אנחנו', tip: 'וִוי' }, { w: 'they', he: 'הם', tip: 'דְ׳ֵיי' }, { w: 'my', he: 'שלי', tip: 'מַיי – y בסוף נשמע "אַיי"' },
          { w: 'mother', he: 'אמא', tip: 'מַאדֶ׳ר – o נשמעת "אַ"' }, { w: 'father', he: 'אבא', tip: 'פָאדֶ׳ר' },
          { w: 'brother', he: 'אח', tip: 'בְּרַאדֶ׳ר' }, { w: 'sister', he: 'אחות', tip: 'סִיסְטֶר' },
          { w: 'son', he: 'בן', tip: 'סַאן – נכתב עם o' }, { w: 'daughter', he: 'בת', tip: 'דוֹטֶר – gh שקטות' },
          { w: 'family', he: 'משפחה', tip: 'פֶמִילִי' }, { w: 'children', he: 'ילדים', tip: 'צִ׳ילְדְרֶן' }
        ]
      },
      {
        id: 'z_be_have', icon: '🧩', title: 'צעד 5: אני... / יש לי...',
        body: `
          <p>בעברית אומרים "אני עייף" בלי פועל. באנגלית <b>חייבים</b> פועל באמצע: <span class="ltr">I <b>am</b> tired</span>.</p>
          <table class="snd-table"><tr><th>להיות (to be)</th><th>שיש לי (to have)</th></tr>
            <tr><td class="ltr">I am</td><td class="ltr">I have</td></tr>
            <tr><td class="ltr">you / we / they are</td><td class="ltr">you / we / they have</td></tr>
            <tr><td class="ltr">he / she / it is</td><td class="ltr">he / she / it has</td></tr></table>
          <p><b>שלילה:</b> מוסיפים <span class="ltr">not</span>: <span class="ltr">I am not tired</span>. ב"יש לי" משתמשים ב-<span class="ltr">don't</span>: <span class="ltr">I don't have a car</span> (אין לי מכונית).</p>
          <p><b>קיצורים בדיבור:</b> <span class="ltr">I'm, you're, it's, don't</span>. הגרש (<span class="ltr">'</span>) מחליף את האות שנעלמה.</p>`,
        sounds: [],
        words: [
          { w: 'am', he: '(אני) הוא/נמצא', tip: 'אֶם' }, { w: 'are', he: '(אתה/אנחנו/הם) נמצאים', tip: 'אַר – e שקטה' },
          { w: 'have', he: 'יש לי (לנו, לכם)', tip: 'הֶב – e שקטה' }, { w: 'has', he: 'יש לו / לה', tip: 'הֶז' },
          { w: 'not', he: 'לא', tip: 'נוֹט' }, { w: 'tired', he: 'עייף', tip: 'טַיירְד' },
          { w: 'happy', he: 'שמח', tip: 'הֶפִּי – שתי p' }, { w: 'busy', he: 'עסוק', tip: 'בִּיזִי – נכתב עם u!' },
          { w: 'ready', he: 'מוכן', tip: 'רֶדִי – ea נשמע "אֶ"' }, { w: 'here', he: 'כאן', tip: 'הִיר' },
          { w: 'there', he: 'שם', tip: 'דֶ׳ר' }, { w: 'car', he: 'מכונית', tip: 'קַאר' }
        ]
      },
      {
        id: 'z_things', icon: '🏠', title: 'צעד 6: דברים בבית ובכיתה',
        body: `
          <p><b>a / an</b> = "אחד" או "איזשהו": <span class="ltr">a book</span> (ספר), <span class="ltr">an apple</span> (תפוח). לפני צליל של תנועה כותבים <span class="ltr">an</span>, כדי שיהיה קל להגיד.</p>
          <p><b>רבים:</b> בדרך כלל מוסיפים <span class="ltr">s</span>: <span class="ltr">book → books</span>. אחרי <span class="ltr">s, x, ch, sh</span> מוסיפים <span class="ltr">es</span>: <span class="ltr">box → boxes</span>.</p>
          <p><b>this / that:</b> <span class="ltr">this</span> = הזה (קרוב), <span class="ltr">that</span> = ההוא (רחוק).</p>`,
        sounds: [],
        words: [
          { w: 'book', he: 'ספר', tip: 'בּוּק' }, { w: 'pen', he: 'עט', tip: 'פֶּן' }, { w: 'table', he: 'שולחן', tip: 'טֵייבֶּל – le בסוף' },
          { w: 'chair', he: 'כיסא', tip: 'צֶ׳ר – ch = צ׳' }, { w: 'door', he: 'דלת', tip: 'דוֹר – שתי o' }, { w: 'window', he: 'חלון', tip: 'וִינְדוֹאוּ' },
          { w: 'house', he: 'בית', tip: 'הָאוּס' }, { w: 'room', he: 'חדר', tip: 'רוּם' }, { w: 'water', he: 'מים', tip: 'ווֹטֶר' },
          { w: 'food', he: 'אוכל', tip: 'פוּד' }, { w: 'phone', he: 'טלפון', tip: 'פוֹן – ph נשמע "פ"' }, { w: 'this', he: 'זה (הזה)', tip: 'דִ׳יס' }
        ]
      },
      {
        id: 'z_time', icon: '📅', title: 'צעד 7: ימים, זמנים ושעות',
        body: `
          <p><b>ימי השבוע</b> תמיד באות גדולה: <span class="ltr">Sunday</span> (ראשון), <span class="ltr">Monday</span> (שני), <span class="ltr">Tuesday</span> (שלישי), <span class="ltr">Wednesday</span> (רביעי), <span class="ltr">Thursday</span> (חמישי), <span class="ltr">Friday</span> (שישי), <span class="ltr">Saturday</span> (שבת).</p>
          <p><span class="ltr">today</span> היום · <span class="ltr">tomorrow</span> מחר · <span class="ltr">yesterday</span> אתמול · <span class="ltr">now</span> עכשיו · <span class="ltr">later</span> אחר כך.</p>
          <p><b>שעות:</b> <span class="ltr">at 8 o'clock</span> בשעה 8 · <span class="ltr">at 8:30</span> = <span class="ltr">eight thirty</span>. <span class="ltr">in the morning</span> בבוקר, <span class="ltr">in the evening</span> בערב.</p>
          <p class="muted">מלכודת ידועה: ב-<span class="ltr">Wednesday</span> כותבים <span class="ltr">d</span> שלא שומעים ("וֶנְזְדֵיי"). טיפ לזכירה: Wed-nes-day.</p>`,
        sounds: [],
        words: [
          { w: 'today', he: 'היום', tip: 'טוּדֵיי' }, { w: 'tomorrow', he: 'מחר', tip: 'טוּמוֹרוֹ – m אחת, שתי r' },
          { w: 'yesterday', he: 'אתמול', tip: 'יֶסְטֶרְדֵיי' }, { w: 'week', he: 'שבוע', tip: 'וִויק – שתי e' },
          { w: 'month', he: 'חודש', tip: 'מַאנְת׳' }, { w: 'year', he: 'שנה', tip: 'יִיר' }, { w: 'hour', he: 'שעה', tip: 'אָאוּאֶר – h שקטה!' },
          { w: 'minute', he: 'דקה', tip: 'מִינִיט' }, { w: 'Sunday', he: 'יום ראשון', tip: 'סַאנְדֵיי' }, { w: 'Monday', he: 'יום שני', tip: 'מַאנְדֵיי' },
          { w: 'Wednesday', he: 'יום רביעי', tip: 'וֶנְזְדֵיי – d שקטה' }, { w: 'now', he: 'עכשיו', tip: 'נָאוּ' }
        ]
      },
      {
        id: 'z_questions', icon: '❓', title: 'צעד 8: מילות שאלה',
        body: `
          <p>כמעט כל מילות השאלה מתחילות ב-<span class="ltr"><b>wh</b></span>, ושומעים רק "וו":</p>
          <ul>
            <li><span class="ltr">What?</span> מה? · <span class="ltr">Where?</span> איפה? · <span class="ltr">When?</span> מתי? · <span class="ltr">Why?</span> למה? · <span class="ltr">Which?</span> איזה?</li>
            <li><span class="ltr">Who?</span> מי? (נשמע "הוּ") · <span class="ltr">How?</span> איך? · <span class="ltr">How much?</span> כמה (כסף/כמות)? · <span class="ltr">How many?</span> כמה (דברים שסופרים)?</li>
          </ul>
          <p><b>בניית שאלה:</b> מקדימים את הפועל: <span class="ltr">You are ready → <b>Are you</b> ready?</span> ועם פעלים אחרים מוסיפים <span class="ltr">do</span>: <span class="ltr"><b>Do</b> you speak English?</span></p>`,
        sounds: [['wh', 'וו', 'what, where, when']],
        words: [
          { w: 'what', he: 'מה', tip: 'ווֹט – h שקטה' }, { w: 'where', he: 'איפה', tip: 'וֶור' }, { w: 'when', he: 'מתי', tip: 'וֶון' },
          { w: 'why', he: 'למה', tip: 'וַואי' }, { w: 'who', he: 'מי', tip: 'הוּ – w שקטה' }, { w: 'how', he: 'איך', tip: 'הָאוּ' },
          { w: 'which', he: 'איזה', tip: 'וִויץ׳' }, { w: 'much', he: 'הרבה (כמות)', tip: 'מַאץ׳' }, { w: 'many', he: 'הרבה (מספר)', tip: 'מֶנִי – a נשמעת "אֶ"' },
          { w: 'speak', he: 'לדבר', tip: 'סְפִּיק' }, { w: 'know', he: 'לדעת', tip: 'נוֹאוּ – k שקטה' }
        ]
      },
      {
        id: 'z_work', icon: '🏭', title: 'צעד 9: מילים מהעבודה',
        body: `
          <p>המילים הבסיסיות של מפעל ומשרד. רבות מהן מוכרות לך מעברית, אבל הכתיב שונה.</p>
          <ul>
            <li><span class="ltr">The machine is not working.</span> המכונה לא עובדת.</li>
            <li><span class="ltr">We have a meeting at ten.</span> יש לנו ישיבה בעשר.</li>
            <li><span class="ltr">Safety first!</span> בטיחות קודם כול!</li>
          </ul>
          <p><b>שים לב:</b> ב-<span class="ltr">machine</span> האותיות <span class="ltr">ch</span> נשמעות "ש" (מילה מצרפתית). ב-<span class="ltr">quality</span> ה-<span class="ltr">q</span> תמיד באה עם <span class="ltr">u</span>.</p>
          <p class="muted">כשתסיים את המסלול, יחכו לך כ-90 מילים מקצועיות נוספות ב"אנגלית ללוח".</p>`,
        sounds: [],
        words: [
          { w: 'work', he: 'עבודה / לעבוד', tip: 'וֶורְק' }, { w: 'factory', he: 'מפעל', tip: 'פֶקְטוֹרִי' }, { w: 'machine', he: 'מכונה', tip: 'מַשִׁין – ch = ש' },
          { w: 'worker', he: 'עובד', tip: 'וֶורְקֶר' }, { w: 'manager', he: 'מנהל', tip: 'מֶנֶג׳ֶר' }, { w: 'meeting', he: 'ישיבה', tip: 'מִיטִינְג' },
          { w: 'problem', he: 'בעיה', tip: 'פְּרוֹבְּלֶם' }, { w: 'safety', he: 'בטיחות', tip: 'סֵייפְטִי' }, { w: 'quality', he: 'איכות', tip: 'קְווֹלִיטִי – qu' },
          { w: 'office', he: 'משרד', tip: 'אוֹפִיס – שתי f' }, { w: 'team', he: 'צוות', tip: 'טִים – ea' }, { w: 'line', he: 'קו (ייצור)', tip: 'לַיין' }
        ]
      },
      {
        id: 'z_travel', icon: '✈️', title: 'צעד 10: נסיעה לחו״ל',
        body: `
          <p>משפטים שימושיים בשדה התעופה ובמלון:</p>
          <ul>
            <li><span class="ltr">Where is the hotel?</span> איפה המלון? · <span class="ltr">Turn left / right.</span> פנה שמאלה / ימינה.</li>
            <li><span class="ltr">I need a taxi, please.</span> אני צריך מונית, בבקשה.</li>
            <li><span class="ltr">How much is the ticket?</span> כמה עולה הכרטיס?</li>
            <li><span class="ltr">I have a reservation.</span> יש לי הזמנה.</li>
          </ul>`,
        sounds: [],
        words: [
          { w: 'airport', he: 'שדה תעופה', tip: 'אֶרְפּוֹרְט' }, { w: 'flight', he: 'טיסה', tip: 'פְלַייט – gh שקטות' }, { w: 'hotel', he: 'מלון', tip: 'הוֹטֶל' },
          { w: 'ticket', he: 'כרטיס', tip: 'טִיקֶט – ck' }, { w: 'taxi', he: 'מונית', tip: 'טֶקְסִי' }, { w: 'train', he: 'רכבת', tip: 'טְרֵיין – ai' },
          { w: 'passport', he: 'דרכון', tip: 'פֶּסְפּוֹרְט – שתי s' }, { w: 'left', he: 'שמאל', tip: 'לֶפְט' }, { w: 'right', he: 'ימין / נכון', tip: 'רַייט – gh שקטות' },
          { w: 'street', he: 'רחוב', tip: 'סְטְרִיט' }, { w: 'need', he: 'צריך', tip: 'נִיד' }, { w: 'money', he: 'כסף', tip: 'מַאנִי' }
        ]
      }
    ]
  };

  // משפטים להכתבה למסלול מאפס (z: true = מוצגים רק במסלול מאפס, עם תרגום)
  [
    ['Hello, my name is Dan.', 'שלום, קוראים לי דן.', 'daily'],
    ['How are you?', 'מה שלומך?', 'daily'],
    ['I am fine, thank you.', 'אני בסדר, תודה.', 'daily'],
    ['This is my family.', 'זאת המשפחה שלי.', 'daily'],
    ['I have two brothers.', 'יש לי שני אחים.', 'daily'],
    ['She is my sister.', 'היא אחותי.', 'daily'],
    ['The book is on the table.', 'הספר על השולחן.', 'daily'],
    ['Where is the hotel?', 'איפה המלון?', 'daily'],
    ['I need a taxi, please.', 'אני צריך מונית, בבקשה.', 'daily'],
    ['Today is Monday.', 'היום יום שני.', 'daily'],
    ['See you tomorrow.', 'נתראה מחר.', 'daily'],
    ['What is your name?', 'איך קוראים לך?', 'daily'],
    ['We have a meeting at ten.', 'יש לנו ישיבה בעשר.', 'work'],
    ['The machine is not working.', 'המכונה לא עובדת.', 'work'],
    ['I am ready.', 'אני מוכן.', 'daily'],
    ['Safety first.', 'בטיחות קודם כול.', 'work'],
    ['The office is here.', 'המשרד כאן.', 'work'],
    ['I work in a factory.', 'אני עובד במפעל.', 'work']
  ].forEach(([s, he, t]) => EN.dictation.push({ s, he, lvl: 1, t, z: true }));

  // מילות המסלול מאפס נכנסות למאגר המילים (z: true = רק במסלול מאפס)
  const have = new Set(EN.words.map(w => w.w.toLowerCase()));
  EN.zero.lessons.forEach(l => l.words.forEach(wd => {
    if (have.has(wd.w.toLowerCase())) return;
    have.add(wd.w.toLowerCase());
    EN.words.push({ w: wd.w, he: wd.he, tip: wd.tip, p: 'other', lvl: 1, t: l.id === 'z_work' ? 'work' : 'daily', z: true });
  }));
})();
