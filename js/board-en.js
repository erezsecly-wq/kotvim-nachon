// אנגלית מקצועית: "אנגלית ללוח" למהנדסים, מילים מקצועיות, ותוכן לבגרות (כיתה י')
(function () {
  const EN = window.LANG_DATA.en;

  // ---------- מילים מקצועיות לעבודה (מפעל, תהליכים, איכות, פרויקטים) ----------
  const workWords = [
    { w: 'procedure', he: 'נוהל', p: 'vowel', syl: 'pro·ce·d[u]re', tip: 'pro + ceed? לא! procedure עם e אחת: pro·ce·dure', lvl: 2, t: 'work' },
    { w: 'process', he: 'תהליך', p: 'double', syl: 'pro·ce[ss]', tip: 'c אחת, שתי s בסוף', lvl: 1, t: 'work' },
    { w: 'equipment', he: 'ציוד', p: 'other', syl: 'e·[qu]ip·ment', tip: 'equip + ment. בלי e נוספת: equipment ולא equipement', lvl: 2, t: 'work' },
    { w: 'requirement', he: 'דרישה', p: 'suffix', syl: 're·[qu]ire·ment', tip: 'require + ment. כאן ה-e נשארת, כי ment מתחילה בעיצור', lvl: 2, t: 'work' },
    { w: 'calibration', he: 'כיול', p: 'suffix', syl: 'cal·i·bra·[tion]', tip: 'calibrate → calibration', lvl: 2, t: 'work' },
    { w: 'deviation', he: 'סטייה', p: 'suffix', syl: 'de·vi·a·[tion]', tip: 'deviate → deviation', lvl: 2, t: 'work' },
    { w: 'quality', he: 'איכות', p: 'sound', syl: '[qu]al·i·ty', tip: 'q תמיד עם u. קוואליטי = qu·al·i·ty', lvl: 1, t: 'work' },
    { w: 'sequence', he: 'רצף / סדר פעולות', p: 'sound', syl: 'se·[qu]ence', tip: 'se + quence. סיומת ence', lvl: 2, t: 'work' },
    { w: 'throughput', he: 'תפוקה', p: 'silent', syl: 'thr[ough]·put', tip: 'through + put, שתי מילים שמחוברות', lvl: 3, t: 'work' },
    { w: 'bottleneck', he: 'צוואר בקבוק', p: 'double', syl: 'bo[tt]le·ne[ck]', tip: 'bottle + neck, בדיוק כמו בעברית', lvl: 2, t: 'work' },
    { w: 'efficiency', he: 'יעילות', p: 'double', syl: 'e[ff]i·[ci]en·cy', tip: 'ff כפולה. ci נשמע "ש"', lvl: 2, t: 'work' },
    { w: 'performance', he: 'ביצועים', p: 'suffix', syl: 'per·for·m[ance]', tip: 'perform + ance', lvl: 2, t: 'work' },
    { w: 'specification', he: 'מפרט', p: 'suffix', syl: 'spec·i·fi·ca·[tion]', tip: 'specify → specification (y הופכת ל-i)', lvl: 3, t: 'work' },
    { w: 'measurement', he: 'מדידה', p: 'vowel', syl: 'm[ea]·sure·ment', tip: 'measure + ment. ea נשמע "אֶ" כמו ב-bread', lvl: 2, t: 'work' },
    { w: 'approximately', he: 'בערך', p: 'double', syl: 'a[pp]·rox·i·mate·ly', tip: 'שתי p. בלוח אפשר לקצר: approx.', lvl: 3, t: 'work' },
    { w: 'analysis', he: 'ניתוח', p: 'vowel', syl: 'a·nal·[y]·sis', tip: 'y באמצע (מיוונית). רבים: analyses', lvl: 2, t: 'work' },
    { w: 'analyze', he: 'לנתח', p: 'vowel', syl: 'an·a·l[y]ze', tip: 'y ולא i: anal·Y·ze', lvl: 2, t: 'work' },
    { w: 'assembly', he: 'הרכבה / מכלול', p: 'double', syl: 'a[ss]·em·bly', tip: 'שתי s', lvl: 2, t: 'work' },
    { w: 'adjustment', he: 'כוונון', p: 'silent', syl: 'a[d]·just·ment', tip: 'ad + just + ment: יש d שכמעט לא שומעים', lvl: 2, t: 'work' },
    { w: 'supplier', he: 'ספק', p: 'y_rule', syl: 'su[pp]·l[i]·er', tip: 'supply → supplier (y הופכת ל-i), שתי p', lvl: 2, t: 'work' },
    { w: 'inventory', he: 'מלאי', p: 'vowel', syl: 'in·ven·t[o]·ry', tip: 'in·ven·TO·ry', lvl: 2, t: 'work' },
    { w: 'capacity', he: 'קיבולת', p: 'sound', syl: 'ca·pa·[c]i·ty', tip: 'c לפני i נשמעת "ס"', lvl: 2, t: 'work' },
    { w: 'production', he: 'ייצור', p: 'suffix', syl: 'pro·duc·[tion]', tip: 'produce → production', lvl: 1, t: 'work' },
    { w: 'operator', he: 'מפעיל', p: 'suffix', syl: 'op·er·a·t[or]', tip: 'סיומת or ולא er (operator, supervisor, contractor)', lvl: 1, t: 'work' },
    { w: 'technician', he: 'טכנאי', p: 'sound', syl: '[t]e[ch]·ni·[cian]', tip: 'ch = ק (כמו technology). cian = "שֶן" (מקצוע)', lvl: 2, t: 'work' },
    { w: 'engineer', he: 'מהנדס', p: 'vowel', syl: 'en·gi·n[ee]r', tip: 'en·gi·NEER. ee ארוכה בסוף', lvl: 1, t: 'work' },
    { w: 'mechanism', he: 'מנגנון', p: 'sound', syl: 'me·[ch]a·nism', tip: 'ch = ק (מיוונית), כמו mechanical', lvl: 2, t: 'work' },
    { w: 'mechanical', he: 'מכני', p: 'sound', syl: 'me·[ch]an·i·cal', tip: 'ch = ק', lvl: 2, t: 'work' },
    { w: 'hydraulic', he: 'הידראולי', p: 'vowel', syl: 'h[y]·dr[au]·lic', tip: 'hy (מים ביוונית) + draulic. au נשמע "או"', lvl: 3, t: 'work' },
    { w: 'pressure', he: 'לחץ', p: 'double', syl: 'pre[ss]·ure', tip: 'press + ure', lvl: 1, t: 'work' },
    { w: 'weight', he: 'משקל', p: 'silent', syl: 'w[eigh]t', tip: 'eigh נשמע "אֵיי", כמו eight', lvl: 1, t: 'work' },
    { w: 'length', he: 'אורך', p: 'missing', syl: 'len[g]th', tip: 'long → length. אל תשכח את ה-g', lvl: 1, t: 'work' },
    { w: 'width', he: 'רוחב', p: 'missing', syl: 'wi[d]th', tip: 'wide → width', lvl: 1, t: 'work' },
    { w: 'diameter', he: 'קוטר', p: 'vowel', syl: 'di·am·[e]·ter', tip: 'dia + meter', lvl: 2, t: 'work' },
    { w: 'sensor', he: 'חיישן', p: 'suffix', syl: 'sen·s[or]', tip: 'or בסוף, לא er', lvl: 1, t: 'work' },
    { w: 'conveyor', he: 'מסוע', p: 'suffix', syl: 'con·v[ey]·[or]', tip: 'convey + or', lvl: 2, t: 'work' },
    { w: 'chemical', he: 'כימי / חומר כימי', p: 'sound', syl: '[ch]em·i·cal', tip: 'ch = ק', lvl: 2, t: 'work' },
    { w: 'electrical', he: 'חשמלי', p: 'sound', syl: 'e·lec·tri·[c]al', tip: 'electric + al', lvl: 1, t: 'work' },
    { w: 'preventive', he: 'מונע', p: 'suffix', syl: 'pre·ven·t[ive]', tip: 'preventive maintenance = אחזקה מונעת. בלי ta באמצע', lvl: 3, t: 'work' },
    { w: 'deadline', he: 'מועד אחרון', p: 'vowel', syl: 'd[ea]d·line', tip: 'dead + line. ea = "אֶ"', lvl: 1, t: 'work' },
    { w: 'priority', he: 'עדיפות', p: 'vowel', syl: 'pri·[o]r·i·ty', tip: 'prior + ity', lvl: 2, t: 'work' },
    { w: 'achieve', he: 'להשיג', p: 'ie_ei', syl: 'a·ch[ie]ve', tip: 'i לפני e, חוץ מאחרי c. כאן אחרי h: ie', lvl: 2, t: 'work' },
    { w: 'implementation', he: 'יישום', p: 'suffix', syl: 'im·ple·men·ta·[tion]', tip: 'implement + ation', lvl: 3, t: 'work' },
    { w: 'improvement', he: 'שיפור', p: 'silent_e', syl: 'im·prove·ment', tip: 'improve + ment. ה-e נשארת לפני ment', lvl: 2, t: 'work' },
    { w: 'continuous', he: 'מתמשך / רציף', p: 'vowel', syl: 'con·tin·[u]·ous', tip: 'continue → continuous. Continuous improvement', lvl: 3, t: 'work' },
    { w: 'consistent', he: 'עקבי', p: 'suffix', syl: 'con·sis·t[e]nt', tip: 'ent ולא ant', lvl: 3, t: 'work' },
    { w: 'criteria', he: 'קריטריונים', p: 'vowel', syl: 'cri·t[e]·ri·a', tip: 'יחיד: criterion, רבים: criteria', lvl: 3, t: 'work' },
    { w: 'critical', he: 'קריטי', p: 'sound', syl: 'cri·ti·[c]al', tip: 'c בסוף לפני al נשמעת ק', lvl: 2, t: 'work' },
    { w: 'verify', he: 'לאמת', p: 'y_rule', syl: 'ver·i·f[y]', tip: 'verify → verified → verification', lvl: 2, t: 'work' },
    { w: 'validation', he: 'תיקוף / ולידציה', p: 'suffix', syl: 'val·i·da·[tion]', tip: 'validate → validation', lvl: 2, t: 'work' },
    { w: 'documentation', he: 'תיעוד', p: 'suffix', syl: 'doc·u·men·ta·[tion]', tip: 'document + ation', lvl: 2, t: 'work' },
    { w: 'accuracy', he: 'דיוק', p: 'double', syl: 'a[cc]·u·ra·cy', tip: 'שתי c', lvl: 3, t: 'work' },
    { w: 'tolerance', he: 'טולרנס / סבולת', p: 'suffix', syl: 'tol·er·[ance]', tip: 'tolerate → tolerance', lvl: 2, t: 'work' },
    { w: 'ensure', he: 'לוודא', p: 'sound', syl: 'en·[s]ure', tip: 'en + sure. s נשמעת "ש"', lvl: 2, t: 'work' },
    { w: 'approval', he: 'אישור', p: 'double', syl: 'a[pp]·ro·val', tip: 'approve → approval, שתי p', lvl: 2, t: 'work' },
    { w: 'budget', he: 'תקציב', p: 'silent', syl: 'bu[d]·get', tip: 'יש d שקטה לפני g: bud·get', lvl: 2, t: 'work' },
    { w: 'estimate', he: 'הערכה', p: 'vowel', syl: 'es·ti·mate', tip: 'בלוח: est. (estimated)', lvl: 2, t: 'work' },
    { w: 'facility', he: 'מתקן', p: 'sound', syl: 'fa·[c]il·i·ty', tip: 'c לפני i = ס. f ולא ph', lvl: 2, t: 'work' },
    { w: 'warehouse', he: 'מחסן', p: 'silent_e', syl: 'ware·house', tip: 'ware + house', lvl: 1, t: 'work' },
    { w: 'shipment', he: 'משלוח', p: 'other', syl: 'ship·ment', tip: 'ship + ment, p אחת', lvl: 1, t: 'work' },
    { w: 'downtime', he: 'זמן השבתה', p: 'other', syl: 'down·time', tip: 'down + time, מילה אחת', lvl: 1, t: 'work' },
    { w: 'workflow', he: 'זרימת עבודה', p: 'other', syl: 'work·flow', tip: 'work + flow, מילה אחת', lvl: 1, t: 'work' },
    { w: 'standard', he: 'תקן / סטנדרט', p: 'vowel', syl: 'stan·d[a]rd', tip: 'stan·DARD: שתי a', lvl: 1, t: 'work' },
    { w: 'safety', he: 'בטיחות', p: 'silent_e', syl: 'saf[e]·ty', tip: 'safe + ty. ה-e נשארת', lvl: 1, t: 'work' },
    { w: 'hazard', he: 'סיכון / מפגע', p: 'sound', syl: 'ha[z]·ard', tip: 'z ולא s', lvl: 2, t: 'work' },
    { w: 'installation', he: 'התקנה', p: 'double', syl: 'in·sta[ll]·a·tion', tip: 'install + ation, שתי l', lvl: 2, t: 'work' },
    { w: 'commissioning', he: 'הרצה / הפעלה ראשונית', p: 'double', syl: 'co[mm]·i[ss]·ion·ing', tip: 'mm ו-ss: commission + ing', lvl: 3, t: 'work' },
    { w: 'feasibility', he: 'היתכנות', p: 'vowel', syl: 'f[ea]·si·bil·i·ty', tip: 'feasible → feasibility. ea = אִי', lvl: 3, t: 'work' },
    { w: 'prototype', he: 'אב טיפוס', p: 'vowel', syl: 'pro·to·t[y]pe', tip: 'type עם y', lvl: 2, t: 'work' },
    { w: 'design', he: 'תכנון / עיצוב', p: 'silent', syl: 'de·si[g]n', tip: 'g שקטה, כמו sign', lvl: 1, t: 'work' },
    { w: 'alignment', he: 'יישור / התאמה', p: 'silent', syl: 'a·li[g]n·ment', tip: 'align: g שקטה (כמו sign)', lvl: 3, t: 'work' },
    { w: 'gauge', he: 'מד (מכשיר מדידה)', p: 'vowel', syl: 'g[au]ge', tip: 'נשמע "גֵייג׳" אבל כתוב g·AU·ge', lvl: 3, t: 'work' },
    { w: 'scheme', he: 'תוכנית / סכמה', p: 'sound', syl: 's[ch]eme', tip: 'sch = סק (כמו school)', lvl: 3, t: 'work' },
    { w: 'technical', he: 'טכני', p: 'sound', syl: 'te[ch]·ni·cal', tip: 'ch = ק', lvl: 2, t: 'work' },
    { w: 'acquire', he: 'לרכוש', p: 'sound', syl: 'a[cq]uire', tip: 'ac + quire: יש c לפני ה-q', lvl: 3, t: 'work' },
    { w: 'acknowledge', he: 'לאשר קבלה', p: 'silent', syl: 'ac·[k]now·le[dge]', tip: 'ac + know + ledge', lvl: 3, t: 'work' },
    { w: 'parallel', he: 'מקביל', p: 'double', syl: 'pa·ra[ll]·el', tip: 'll באמצע, l אחת בסוף. ה-ll נראות כמו קווים מקבילים', lvl: 3, t: 'work' },
    { w: 'parameter', he: 'פרמטר', p: 'vowel', syl: 'pa·ram·[e]·ter', tip: 'para + meter', lvl: 2, t: 'work' },
    { w: 'quantity', he: 'כמות', p: 'sound', syl: '[qu]an·ti·ty', tip: 'qu = קוו. בלוח: Qty', lvl: 2, t: 'work' },
    { w: 'frequency', he: 'תדירות', p: 'sound', syl: 'fre·[qu]en·cy', tip: 'qu = קוו', lvl: 2, t: 'work' },
    { w: 'therefore', he: 'לכן', p: 'other', syl: 'there·fore', tip: 'there + fore', lvl: 2, t: 'work' },
    { w: 'regarding', he: 'בנוגע ל', p: 'other', syl: 're·gard·ing', tip: 're + gard + ing. בלוח: re:', lvl: 2, t: 'work' },
    { w: 'according', he: 'לפי', p: 'double', syl: 'a[cc]·ord·ing', tip: 'שתי c: according to', lvl: 2, t: 'work' },
    { w: 'issue', he: 'בעיה / סוגיה', p: 'double', syl: 'i[ss]·ue', tip: 'שתי s, ו-ue בסוף', lvl: 1, t: 'work' },
    { w: 'solution', he: 'פתרון', p: 'suffix', syl: 'so·lu·[tion]', tip: 'solve → solution', lvl: 1, t: 'work' },
    { w: 'request', he: 'בקשה', p: 'sound', syl: 're·[qu]est', tip: 're + quest', lvl: 1, t: 'work' },
    { w: 'maintain', he: 'לתחזק', p: 'vowel', syl: 'm[ai]n·t[ai]n', tip: 'main + tain: ai פעמיים. אבל maintenance בלי ai שני!', lvl: 2, t: 'work' },
    { w: 'reliability', he: 'אמינות', p: 'y_rule', syl: 're·li·a·bil·i·ty', tip: 'rely → reliable → reliability', lvl: 3, t: 'work' },
    { w: 'utilization', he: 'ניצולת', p: 'suffix', syl: 'u·ti·li·za·[tion]', tip: 'utilize → utilization', lvl: 3, t: 'work' }
  ];

  // ---------- מילים לבגרות (כיתה י') ----------
  const schoolWords = [
    { w: 'advantage', he: 'יתרון', p: 'vowel', syl: 'ad·van·t[a]ge', tip: 'ad + van + tage', lvl: 2, t: 'school' },
    { w: 'disadvantage', he: 'חיסרון', p: 'other', syl: 'dis·ad·van·tage', tip: 'dis + advantage', lvl: 2, t: 'school' },
    { w: 'conclusion', he: 'מסקנה / סיכום', p: 'suffix', syl: 'con·clu·[sion]', tip: 'conclude → conclusion', lvl: 2, t: 'school' },
    { w: 'opinion', he: 'דעה', p: 'vowel', syl: 'o·pin·[i]·on', tip: 'In my opinion', lvl: 1, t: 'school' },
    { w: 'paragraph', he: 'פסקה', p: 'sound', syl: 'par·a·gra[ph]', tip: 'ph = f בסוף', lvl: 2, t: 'school' },
    { w: 'essay', he: 'חיבור', p: 'double', syl: 'e[ss]·ay', tip: 'שתי s', lvl: 2, t: 'school' },
    { w: 'however', he: 'אולם', p: 'other', syl: 'how·ev·er', tip: 'how + ever, מילה אחת', lvl: 1, t: 'school' },
    { w: 'furthermore', he: 'יתרה מזאת', p: 'other', syl: 'fur·ther·more', tip: 'further + more', lvl: 3, t: 'school' },
    { w: 'nevertheless', he: 'למרות זאת', p: 'double', syl: 'nev·er·the·le[ss]', tip: 'never + the + less', lvl: 3, t: 'school' },
    { w: 'consequently', he: 'כתוצאה מכך', p: 'sound', syl: 'con·se·[qu]ent·ly', tip: 'consequent + ly', lvl: 3, t: 'school' },
    { w: 'society', he: 'חברה (ציבור)', p: 'sound', syl: 'so·[ci]·e·ty', tip: 'ci נשמע "סַאי"', lvl: 2, t: 'school' },
    { w: 'influence', he: 'השפעה', p: 'suffix', syl: 'in·flu·[ence]', tip: 'ence בסוף', lvl: 2, t: 'school' },
    { w: 'research', he: 'מחקר', p: 'vowel', syl: 're·s[ear]ch', tip: 're + search', lvl: 2, t: 'school' },
    { w: 'experiment', he: 'ניסוי', p: 'vowel', syl: 'ex·per·[i]·ment', tip: 'ex·PER·i·ment', lvl: 2, t: 'school' },
    { w: 'scientist', he: 'מדען', p: 'silent', syl: 's[c]i·en·tist', tip: 'sc: ה-c שקטה (science)', lvl: 2, t: 'school' },
    { w: 'literature', he: 'ספרות', p: 'double', syl: 'lit·er·a·[ture]', tip: 't אחת! lit·er·a·ture', lvl: 3, t: 'school' },
    { w: 'vocabulary', he: 'אוצר מילים', p: 'vowel', syl: 'vo·cab·[u]·lar·y', tip: 'vo·CAB·u·lar·y', lvl: 3, t: 'school' },
    { w: 'pronunciation', he: 'הגייה', p: 'vowel', syl: 'pro·n[u]n·ci·a·tion', tip: 'pronounce → pronunciation: ה-o נעלמת!', lvl: 3, t: 'school' },
    { w: 'exercise', he: 'תרגיל / התעמלות', p: 'sound', syl: 'ex·er·[c]ise', tip: 'ex + er + cise', lvl: 2, t: 'school' },
    { w: 'knowledge', he: 'ידע', p: 'silent', syl: '[k]now·le[dge]', tip: 'know + ledge', lvl: 2, t: 'school' },
    { w: 'improve', he: 'לשפר', p: 'silent_e', syl: 'im·prove', tip: 'im + prove', lvl: 1, t: 'school' },
    { w: 'compare', he: 'להשוות', p: 'silent_e', syl: 'com·pare', tip: 'compare → comparison (בלי e!)', lvl: 2, t: 'school' }
  ];

  const have = new Set(EN.words.map(w => w.w.toLowerCase()));
  workWords.concat(schoolWords).forEach(w => { if (!have.has(w.w.toLowerCase())) { EN.words.push(w); have.add(w.w.toLowerCase()); } });

  // ---------- משפטים להכתבה ----------
  EN.dictation.push(
    { s: 'Please check the pressure before you start the machine.', lvl: 1, t: 'work' },
    { s: 'The quality team found an issue in the process.', lvl: 1, t: 'work' },
    { s: 'We need to verify the calibration of the sensor.', lvl: 2, t: 'work' },
    { s: 'The bottleneck is in the assembly line.', lvl: 2, t: 'work' },
    { s: 'The supplier will send the equipment next week.', lvl: 2, t: 'work' },
    { s: 'According to the procedure, the operator must wear safety glasses.', lvl: 2, t: 'work' },
    { s: 'Preventive maintenance reduces downtime and improves reliability.', lvl: 3, t: 'work' },
    { s: 'The feasibility analysis is critical before the implementation.', lvl: 3, t: 'work' },
    { s: 'We will ensure that every deviation is documented and approved.', lvl: 3, t: 'work' },
    { s: 'In my opinion, there are advantages and disadvantages.', lvl: 1, t: 'school' },
    { s: 'However, the scientist did not agree with the conclusion.', lvl: 2, t: 'school' },
    { s: 'Reading literature can improve your vocabulary.', lvl: 2, t: 'school' },
    { s: 'The research shows that exercise has a positive influence on society.', lvl: 3, t: 'school' },
    { s: 'Nevertheless, the experiment was a great success.', lvl: 3, t: 'school' }
  );
  EN.writePrompts.push(
    { p: 'Write the agenda for a meeting about a problem in the production line.', lvl: 2, t: 'work' },
    { p: 'Write a short summary of a meeting: what was decided, who is responsible, and when.', lvl: 2, t: 'work' },
    { p: 'Describe a process in your factory, step by step.', lvl: 3, t: 'work' },
    { p: 'Should students wear school uniforms? Give two advantages and two disadvantages.', lvl: 2, t: 'school' },
    { p: 'Write a paragraph about a person who influenced you.', lvl: 2, t: 'school' }
  );
  EN.reading.push({
    id: 'en_r_shift', lvl: 2, t: 'work', title: 'Shift Handover Note',
    text: 'Night shift summary: Line 2 stopped twice because of a pressure drop in the hydraulic unit. The technician replaced a valve and the line is running again. Throughput was 15% below target. Action items: the maintenance team must inspect the pump before the morning shift, and quality must verify the last batch. Please update the log and escalate to the plant manager if the problem occurs again.',
    gloss: { shift: 'משמרת', summary: 'סיכום', pressure: 'לחץ', drop: 'ירידה', hydraulic: 'הידראולי', technician: 'טכנאי', replaced: 'החליף', valve: 'שסתום', throughput: 'תפוקה', target: 'יעד', inspect: 'לבדוק', pump: 'משאבה', verify: 'לאמת', batch: 'אצווה', escalate: 'להסלים / להעביר לדרג גבוה', occurs: 'קורה' },
    questions: [
      { q: 'Why did Line 2 stop?', opts: ['A power failure', 'A pressure drop in the hydraulic unit', 'No operator'], a: 1 },
      { q: 'What did the technician do?', opts: ['Replaced a valve', 'Called the manager', 'Stopped the line'], a: 0 },
      { q: 'What must quality do?', opts: ['Inspect the pump', 'Verify the last batch', 'Update the log'], a: 1 }
    ]
  });

  // ---------- אנגלית ללוח ----------
  EN.board = {
    intro: 'הפחד מהלוח נעלם כשיש לך <b>מלאי קבוע</b> של ביטויים ומילים שאתה כותב בלי לחשוב. על הלוח לא כותבים משפטים ארוכים: כותבים <b>כותרות, נקודות וחיצים</b>. כאן מתרגלים בדיוק את זה, עד שזה יוצא מהיד.',
    cats: { meeting: 'ישיבות', process: 'תהליך וייצור', quality: 'איכות ובעיות', maint: 'אחזקה וציוד', project: 'פרויקטים וזמנים' },
    items: [
      // רמה 1: כותרות וביטויים קצרים
      { he: 'סדר יום', s: 'Agenda', lvl: 1, c: 'meeting' },
      { he: 'משימות לביצוע', s: 'Action items', alts: ['Action Items', 'To do'], lvl: 1, c: 'meeting' },
      { he: 'הצעדים הבאים', s: 'Next steps', lvl: 1, c: 'meeting' },
      { he: 'אחראי', s: 'Owner', alts: ['Responsible'], lvl: 1, c: 'meeting', why: 'בטבלת משימות כותבים Owner או Responsible' },
      { he: 'תאריך יעד', s: 'Due date', alts: ['Deadline'], lvl: 1, c: 'project' },
      { he: 'יתרונות וחסרונות', s: 'Pros and cons', alts: ['Pros / Cons', 'Pros & Cons'], lvl: 1, c: 'meeting' },
      { he: 'גורם שורש', s: 'Root cause', lvl: 1, c: 'quality' },
      { he: 'צוואר בקבוק', s: 'Bottleneck', lvl: 1, c: 'process' },
      { he: 'בדיקת איכות', s: 'Quality check', alts: ['Quality control', 'QC'], lvl: 1, c: 'quality' },
      { he: 'הוראות בטיחות', s: 'Safety instructions', alts: ['Safety rules'], lvl: 1, c: 'process' },
      { he: 'זמן השבתה', s: 'Downtime', lvl: 1, c: 'maint' },
      { he: 'אחזקה מונעת', s: 'Preventive maintenance', alts: ['PM'], lvl: 1, c: 'maint' },
      { he: 'מצב נוכחי', s: 'Current status', alts: ['Status', 'Current state'], lvl: 1, c: 'project' },
      { he: 'בעיות פתוחות', s: 'Open issues', lvl: 1, c: 'quality' },
      { he: 'החלטות', s: 'Decisions', lvl: 1, c: 'meeting' },
      { he: 'לוח זמנים', s: 'Schedule', alts: ['Timeline'], lvl: 1, c: 'project' },
      // רמה 2: משפטים קצרים של לוח
      { he: 'לבדוק את הכיול לפני ההפעלה', s: 'Check calibration before start-up', alts: ['Check the calibration before start-up', 'Verify calibration before start-up', 'Check calibration before startup'], lvl: 2, c: 'maint', why: 'על הלוח מוותרים על the: Check calibration' },
      { he: 'להחליף את השסתום במשאבה 2', s: 'Replace the valve in pump 2', alts: ['Replace valve in pump 2', 'Replace valve on pump 2'], lvl: 2, c: 'maint' },
      { he: 'הלחץ נמוך מדי', s: 'Pressure too low', alts: ['The pressure is too low', 'Low pressure'], lvl: 2, c: 'process' },
      { he: 'התפוקה ירדה ב-10%', s: 'Throughput dropped by 10%', alts: ['Throughput down 10%', 'Throughput decreased by 10%'], lvl: 2, c: 'process', why: 'dropped/decreased = ירד. בלוח אפשר גם: Throughput ↓ 10%' },
      { he: 'צריך אישור של מחלקת איכות', s: 'Quality approval required', alts: ['Need quality approval', 'Requires quality approval', 'QA approval required'], lvl: 2, c: 'quality' },
      { he: 'לעדכן את הנוהל', s: 'Update the procedure', alts: ['Update procedure'], lvl: 2, c: 'process' },
      { he: 'לתעד כל סטייה', s: 'Document every deviation', alts: ['Document all deviations', 'Record every deviation'], lvl: 2, c: 'quality' },
      { he: 'הספק יספק את הציוד בשבוע הבא', s: 'Supplier to deliver equipment next week', alts: ['The supplier will deliver the equipment next week', 'Supplier will deliver equipment next week'], lvl: 2, c: 'project', why: 'על הלוח "to deliver" = "צריך לספק / יספק"' },
      { he: 'הבעיה חוזרת על עצמה בכל משמרת', s: 'Recurring issue every shift', alts: ['The issue repeats every shift', 'Issue repeats every shift', 'Problem repeats every shift'], lvl: 2, c: 'quality' },
      { he: 'להגדיל את הקיבולת של הקו', s: 'Increase line capacity', alts: ['Increase the line capacity', 'Increase the capacity of the line'], lvl: 2, c: 'process' },
      { he: 'לבדוק אם יש דליפה', s: 'Check for leaks', alts: ['Check for a leak', 'Inspect for leaks'], lvl: 2, c: 'maint' },
      { he: 'הפגישה הבאה ביום רביעי', s: 'Next meeting on Wednesday', alts: ['Next meeting: Wednesday', 'Next meeting is on Wednesday'], lvl: 2, c: 'meeting' },
      { he: 'מי אחראי על זה?', s: 'Who is responsible?', alts: ['Who owns this?', 'Who is responsible for this?'], lvl: 2, c: 'meeting' },
      { he: 'אושר על ידי המנהל', s: 'Approved by the manager', alts: ['Approved by manager'], lvl: 2, c: 'project' },
      // רמה 3: ניסוח מקצועי
      { he: 'הגורם השורשי הוא שחיקה של המיסב', s: 'Root cause is bearing wear', alts: ['The root cause is bearing wear', 'Root cause: bearing wear'], lvl: 3, c: 'quality' },
      { he: 'פעולה מתקנת: להחליף את המיסב ולבדוק את היישור', s: 'Corrective action: replace the bearing and check alignment', alts: ['Corrective action: replace bearing and check alignment', 'Corrective action: replace the bearing and check the alignment'], lvl: 3, c: 'maint' },
      { he: 'צריך לבצע ניתוח היתכנות לפני היישום', s: 'Feasibility analysis required before implementation', alts: ['Do a feasibility analysis before implementation', 'Feasibility study required before implementation'], lvl: 3, c: 'project' },
      { he: 'הסבולת היא פלוס מינוס 0.5 מילימטר', s: 'Tolerance is plus or minus 0.5 mm', alts: ['Tolerance ±0.5 mm', 'Tolerance: ±0.5 mm', 'Tolerance is ±0.5 mm'], lvl: 3, c: 'quality', why: 'בלוח כותבים: Tolerance ±0.5 mm' },
      { he: 'הרצה של הקו החדש מתוכננת לסוף הרבעון', s: 'Commissioning of the new line planned for end of quarter', alts: ['New line commissioning planned for end of quarter', 'Commissioning of the new line is planned for the end of the quarter'], lvl: 3, c: 'project' },
      { he: 'שיפור מתמיד של זמני ההחלפה', s: 'Continuous improvement of changeover time', alts: ['Continuous improvement of changeover times', 'Reduce changeover time'], lvl: 3, c: 'process' },
      { he: 'הנתונים לא עקביים בין המשמרות', s: 'Data not consistent between shifts', alts: ['The data is not consistent between shifts', 'Inconsistent data between shifts'], lvl: 3, c: 'quality' },
      { he: 'צריך להסלים את הבעיה להנהלה', s: 'Escalate the issue to management', alts: ['Escalate to management', 'Escalate issue to management'], lvl: 3, c: 'meeting' },
      { he: 'לוודא שכל המפעילים עברו הדרכה', s: 'Ensure all operators are trained', alts: ['Make sure all operators are trained', 'Ensure all operators have been trained'], lvl: 3, c: 'process' },
      { he: 'לאמת את התהליך לפי המפרט', s: 'Validate the process according to the specification', alts: ['Validate process according to specification', 'Validate the process per specification', 'Validate process per spec'], lvl: 3, c: 'quality', why: 'per = לפי (קצר ללוח). spec = specification' }
    ],
    sheet: [
      {
        icon: '🗒️', title: 'תבנית: ישיבת עבודה', note: 'שלוש כותרות שמספיקות כמעט לכל ישיבה. כותבים אותן לפני שמתחילים, וזה כבר מוריד לחץ.',
        board: 'Agenda\n 1. Current status\n 2. Open issues\n 3. Next steps\n\nDecisions\n • ...\n\nAction items\n What            | Owner | Due date\n Update procedure | Dan   | 15/12'
      },
      {
        icon: '🔍', title: 'תבנית: ניתוח בעיה (5 Why)', note: 'שואלים "למה?" חמש פעמים עד שמגיעים לגורם השורש.',
        board: 'Problem: Line 2 stopped\nWhy? Low pressure\nWhy? Valve leak\nWhy? Worn seal\nWhy? No PM for 6 months\n→ Root cause: PM not scheduled\n→ Corrective action: add valve to PM plan'
      },
      {
        icon: '🐟', title: 'תבנית: דג (Fishbone, 6M)', note: 'שש קטגוריות לגורמים אפשריים.',
        rows: [['Man', 'אדם (מפעיל, הדרכה)'], ['Machine', 'מכונה'], ['Method', 'שיטה / נוהל'], ['Material', 'חומר גלם'], ['Measurement', 'מדידה'], ['Environment', 'סביבה (Mother Nature)']]
      },
      {
        icon: '⚖️', title: 'תבנית: השוואת חלופות',
        board: 'Option A            | Option B\n+ Low cost          | + Fast\n- Long lead time    | - High cost\n\nRecommendation: Option A'
      },
      {
        icon: '✂️', title: 'קיצורים שמותר לכתוב על לוח',
        rows: [['ASAP', 'בהקדם האפשרי'], ['TBD', 'ייקבע בהמשך'], ['ETA', 'מועד הגעה משוער'], ['FYI', 'לידיעתך'], ['w/ , w/o', 'עם, בלי'], ['approx.', 'בערך'], ['e.g.', 'לדוגמה'], ['i.e.', 'כלומר'], ['vs.', 'לעומת'], ['qty', 'כמות'], ['spec', 'מפרט'], ['PM', 'אחזקה מונעת'], ['QA / QC', 'הבטחת איכות / בקרת איכות'], ['KPI', 'מדד ביצוע'], ['→  ↑  ↓', 'מוביל ל, עלייה, ירידה']]
      },
      {
        icon: '🔗', title: 'מילות קישור קצרות',
        rows: [['because of', 'בגלל'], ['therefore', 'לכן'], ['due to', 'עקב'], ['according to / per', 'לפי'], ['regarding / re:', 'בנוגע ל'], ['instead of', 'במקום'], ['in order to', 'כדי'], ['as a result', 'כתוצאה מכך']]
      },
      {
        icon: '🧯', title: 'טריק נגד "פיק ברכיים"',
        note: 'לא בטוח באיות? כתוב מילה פשוטה יותר שאתה בטוח בה (fix במקום rectify, check במקום inspect), או השתמש בקיצור מהרשימה. על לוח אף אחד לא מצפה לחיבור ספרותי, רק לבהירות.'
      }
    ]
  };
})();
