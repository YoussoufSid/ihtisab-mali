// أسئلة التقرير الشهري — بترتيب استمارة مؤسسة النصيحة
// t: n رقم، t نص، yn نعم/لا — s: رقم القسم — k: اسم مختصر للمؤشرات الرقمية — agg: last = يؤخذ آخر رقم في السنة لا المجموع
window.SECS = [
  {ar: 'النزول الميداني', fr: 'Sorties sur le terrain', en: 'Field outings'},
  {ar: 'النصائح والشكاوى والبلاغات', fr: 'Conseils, plaintes et signalements', en: 'Advice, complaints and reports'},
  {ar: 'المنشورات والمواد', fr: 'Publications et contenus', en: 'Publications and materials'},
  {ar: 'اللقاءات والشراكات والاستقطاب', fr: 'Rencontres, partenariats et recrutement', en: 'Meetings, partnerships and recruitment'},
  {ar: 'الحملات والمحاضرات والدورات', fr: 'Campagnes, conférences et formations', en: 'Campaigns, lectures and courses'},
  {ar: 'الإعلام والمقالات والدروس والخطب', fr: 'Médias, articles, cours et sermons', en: 'Media, articles, lessons and sermons'},
  {ar: 'القراءة والاجتماعات والمتطوعون', fr: 'Lecture, réunions et bénévoles', en: 'Reading, meetings and volunteers'},
  {ar: 'أخرى وختام', fr: 'Autres et conclusion', en: 'Other and closing'}
];
window.QS = [
  {s: 0, t: 'n', k: {ar: 'النزولات الميدانية', fr: 'Sorties terrain', en: 'Field outings'},
   ar: 'كم عدد النزولات الميدانية التي أقيمت خلال هذا الشهر؟', fr: 'Combien de sorties sur le terrain ont été menées ce mois-ci ?', en: 'How many field outings were carried out this month?'},
  {s: 0, t: 't', ar: 'اذكر اسم الأماكن أو المنكرات التي أقمتم فيها النزول الميداني مع تفصيل عن النزول', fr: 'Citez les lieux ou les actes blâmables visés par les sorties, avec des détails', en: 'Name the places or wrongdoings targeted by the outings, with details'},
  {s: 0, t: 'n', k: {ar: 'المشاركون في النزولات', fr: 'Participants aux sorties', en: 'Outing participants'},
   ar: 'كم عدد المشاركين من المتعاونين في النزولات الميدانية؟', fr: 'Combien de collaborateurs ont participé aux sorties ?', en: 'How many collaborators took part in the outings?'},
  {s: 0, t: 't', ar: 'اذكر أبرز النتائج لنزولاتكم الميدانية في هذا الشهر', fr: 'Principaux résultats des sorties de ce mois', en: 'Main results of this month\'s outings'},

  {s: 1, t: 'n', k: {ar: 'النصائح المباشرة', fr: 'Conseils directs', en: 'Direct advice'},
   ar: 'كم عدد النصائح المباشرة للجهات والشخصيات التي تساهم في نشر القيم السلبية؟', fr: 'Combien de conseils directs adressés aux parties qui propagent des valeurs négatives ?', en: 'How many direct pieces of advice were given to parties spreading negative values?'},
  {s: 1, t: 't', ar: 'اذكر الظواهر السلبية التي تم تقديم النصائح المباشرة لأجلها', fr: 'Quels phénomènes négatifs ont motivé ces conseils ?', en: 'Which negative phenomena prompted this advice?'},
  {s: 1, t: 'n', k: {ar: 'الشكاوى والبلاغات الرسمية', fr: 'Plaintes officielles', en: 'Official complaints'},
   ar: 'كم عدد الشكاوى والبلاغات التي رُفعت إلى الجهات الرسمية ضد المنكرات أو أصحابها؟', fr: 'Combien de plaintes ou signalements adressés aux autorités officielles ?', en: 'How many complaints or reports were filed with official authorities?'},
  {s: 1, t: 't', ar: 'هل هناك محاولة لمعالجة المنكرات التي رُفعت الشكوى أو البلاغ ضدها قبل ذلك؟', fr: 'Y a-t-il eu une tentative de traiter ces actes avant la plainte ?', en: 'Was there an attempt to address these wrongdoings before the complaint?'},
  {s: 1, t: 't', ar: 'ما هي المنكرات التي رُفعت الشكاوى أو البلاغات ضدها؟', fr: 'Quels actes blâmables ont fait l\'objet de plaintes ?', en: 'Which wrongdoings were the complaints about?'},
  {s: 1, t: 'n', k: {ar: 'بلاغات ضد الصفحات', fr: 'Signalements de pages', en: 'Page reports'},
   ar: 'كم عدد البلاغات التي رُفعت ضد الصفحات الإلكترونية الفاسدة؟', fr: 'Combien de signalements contre des pages en ligne nuisibles ?', en: 'How many reports were filed against harmful online pages?'},
  {s: 1, t: 't', ar: 'ما هي المنكرات التي تم إبلاغ الصفحات الإلكترونية بسببها؟', fr: 'Pour quels actes blâmables ces pages ont-elles été signalées ?', en: 'For which wrongdoings were these pages reported?'},

  {s: 2, t: 'n', k: {ar: 'المنشورات الإلكترونية', fr: 'Publications en ligne', en: 'Online posts'},
   ar: 'كم عدد المنشورات الإلكترونية الاحتسابية التي تم نشرها في هذا الشهر؟', fr: 'Combien de publications en ligne sur la hisba ce mois-ci ?', en: 'How many online hisba posts were published this month?'},
  {s: 2, t: 't', ar: 'ما هي عناوين المنشورات الورقية الاحتسابية التي تم توزيعها خلال هذا الشهر؟', fr: 'Titres des dépliants papier distribués ce mois', en: 'Titles of the printed leaflets distributed this month'},
  {s: 2, t: 't', ar: 'اكتب عناوين المنشورات الاحتسابية التي كتبت ونشرت في مواقع التواصل الاجتماعي', fr: 'Titres des publications diffusées sur les réseaux sociaux', en: 'Titles of the posts published on social media'},
  {s: 2, t: 'n', k: {ar: 'المنشورات الورقية', fr: 'Dépliants papier', en: 'Printed leaflets'},
   ar: 'كم عدد المنشورات الورقية الاحتسابية التي تم توزيعها؟', fr: 'Combien de dépliants papier ont été distribués ?', en: 'How many printed leaflets were distributed?'},
  {s: 2, t: 'n', k: {ar: 'مواد صوتية وكتب', fr: 'Audios et livres', en: 'Audio and books'},
   ar: 'كم عدد المواد الاحتسابية التوعوية والثقافية التي تم إعدادها ونشرها (التسجيلات الصوتية أو الكتب)؟', fr: 'Combien de contenus éducatifs (audios ou livres) préparés et diffusés ?', en: 'How many educational materials (audio or books) were prepared and published?'},
  {s: 2, t: 'n', k: {ar: 'مقاطع الفيديو', fr: 'Vidéos', en: 'Videos'},
   ar: 'كم عدد مقاطع الفيديو المتعلقة بالاحتساب التي تم إعدادها ونشرها أو إعادة نشرها؟', fr: 'Combien de vidéos sur la hisba préparées, publiées ou republiées ?', en: 'How many hisba videos were prepared, published or reshared?'},
  {s: 2, t: 't', ar: 'ما أبرز عناوين المواد الاحتسابية التثقيفية التي تم نشرها (صوتيات وكتب وفيديوهات)؟', fr: 'Principaux titres des contenus diffusés (audios, livres, vidéos)', en: 'Main titles of the materials published (audio, books, videos)'},

  {s: 3, t: 'n', k: {ar: 'اللقاءات والزيارات', fr: 'Rencontres et visites', en: 'Meetings and visits'},
   ar: 'كم عدد اللقاءات أو الزيارات للعلماء أو الوجهاء أو المسؤولين أو المؤسسات لمناقشة فريضة الاحتساب؟', fr: 'Combien de rencontres ou visites auprès de savants, notables, responsables ou institutions ?', en: 'How many meetings or visits with scholars, notables, officials or institutions?'},
  {s: 3, t: 't', ar: 'اكتب أبرز من تم اللقاء بهم أو زيارتهم بخصوص نشر فريضة الاحتساب', fr: 'Principales personnes rencontrées ou visitées', en: 'Main people met or visited'},
  {s: 3, t: 't', ar: 'ما هي أبرز نتائج اللقاءات والزيارات التي قمتم بها في هذا الشهر؟', fr: 'Principaux résultats des rencontres et visites', en: 'Main results of the meetings and visits'},
  {s: 3, t: 'n', k: {ar: 'الشراكات', fr: 'Partenariats', en: 'Partnerships'},
   ar: 'كم عدد شراكات التعاون التي عقدت في مجال الحسبة؟', fr: 'Combien de partenariats conclus dans le domaine de la hisba ?', en: 'How many cooperation partnerships were concluded in the hisba field?'},
  {s: 3, t: 't', ar: 'ما هي الجهات التي تم بناء الشراكات أو علاقة العمل معها في هذا الشهر وما نتائجها؟', fr: 'Avec quelles parties ces partenariats ont-ils été établis, et avec quels résultats ?', en: 'With which parties were partnerships built this month, and with what results?'},
  {s: 3, t: 'n', k: {ar: 'المستقطبون للميدان', fr: 'Recrutés (terrain)', en: 'Recruited (field)'},
   ar: 'كم عدد الشخصيات التي تم استقطابها وإقناعها للمشاركة في العمل الاحتسابي التطوعي الميداني؟', fr: 'Combien de personnes recrutées pour le bénévolat de terrain ?', en: 'How many people were recruited for volunteer field work?'},
  {s: 3, t: 'n', k: {ar: 'المؤثرون المستقطبون', fr: 'Influenceurs recrutés', en: 'Influencers recruited'},
   ar: 'كم عدد الشخصيات المؤثرة التي تم استقطابها للعمل الاحتسابي في وسائل التواصل الاجتماعي؟', fr: 'Combien d\'influenceurs recrutés pour la hisba sur les réseaux sociaux ?', en: 'How many influencers were recruited for hisba on social media?'},

  {s: 4, t: 'n', k: {ar: 'الحملات', fr: 'Campagnes', en: 'Campaigns'},
   ar: 'كم عدد الحملات الاحتسابية الميدانية أو الإلكترونية التي نفذت؟', fr: 'Combien de campagnes (terrain ou en ligne) ont été menées ?', en: 'How many field or online campaigns were carried out?'},
  {s: 4, t: 't', ar: 'ما عناوين الحملات التي تمت وماذا كان الغرض منها؟', fr: 'Titres des campagnes et leur objectif', en: 'Campaign titles and their purpose'},
  {s: 4, t: 'n', k: {ar: 'المحاضرات', fr: 'Conférences', en: 'Lectures'},
   ar: 'كم عدد المحاضرات الاحتسابية التي أقيمت في هذا الشهر؟', fr: 'Combien de conférences sur la hisba ce mois-ci ?', en: 'How many hisba lectures were held this month?'},
  {s: 4, t: 't', ar: 'اذكر عناوين المحاضرات الاحتسابية التي أقيمت في هذا الشهر', fr: 'Titres des conférences de ce mois', en: 'Titles of this month\'s lectures'},
  {s: 4, t: 't', ar: 'ما هي الفئات التي تم استهدافها في تلك المحاضرات؟', fr: 'Quels publics ces conférences ont-elles visés ?', en: 'Which audiences did these lectures target?'},
  {s: 4, t: 'n', k: {ar: 'الدورات والندوات', fr: 'Formations et séminaires', en: 'Courses and seminars'},
   ar: 'كم عدد الدورات أو الندوات الاحتسابية التي أقيمت في هذا الشهر؟', fr: 'Combien de formations ou séminaires ce mois-ci ?', en: 'How many courses or seminars were held this month?'},
  {s: 4, t: 't', ar: 'اكتب عناوين الدورات أو الندوات الاحتسابية التي أقمتها في هذا الشهر', fr: 'Titres des formations ou séminaires', en: 'Titles of the courses or seminars'},
  {s: 4, t: 't', ar: 'ما هي الفئات التي تم استهدافها في تلك الدورات أو الندوات؟', fr: 'Quels publics ont été visés ?', en: 'Which audiences were targeted?'},

  {s: 5, t: 'n', k: {ar: 'البرامج الإذاعية والتلفزيونية', fr: 'Émissions radio et TV', en: 'Radio and TV programmes'},
   ar: 'كم عدد المشاركات في البرامج الإذاعية أو التلفزيونية التي ناقشت المنكرات أو نشرت ثقافة الاحتساب؟', fr: 'Combien de participations à des émissions de radio ou de télévision ?', en: 'How many radio or TV programme appearances?'},
  {s: 5, t: 'n', k: {ar: 'المقالات', fr: 'Articles', en: 'Articles'},
   ar: 'كم عدد المقالات الاحتسابية التي تم نشرها في وسائل التواصل الاجتماعي؟', fr: 'Combien d\'articles publiés sur les réseaux sociaux ?', en: 'How many articles were published on social media?'},
  {s: 5, t: 't', ar: 'ما أبرز عناوين المقالات الاحتسابية التي تم نشرها؟', fr: 'Principaux titres des articles', en: 'Main article titles'},
  {s: 5, t: 'n', k: {ar: 'الدروس العلمية', fr: 'Cours', en: 'Lessons'},
   ar: 'كم عدد الدروس العلمية التي تم تنفيذها في هذا الشهر فيما يتعلق بفريضة الاحتساب؟', fr: 'Combien de cours sur la hisba ont été donnés ce mois-ci ?', en: 'How many lessons on hisba were given this month?'},
  {s: 5, t: 't', ar: 'اذكر أسماء الكتب العلمية التي تقدم في دروسكم', fr: 'Livres étudiés dans vos cours', en: 'Books taught in your lessons'},
  {s: 5, t: 'n', k: {ar: 'الخطب', fr: 'Sermons', en: 'Sermons'},
   ar: 'كم عدد الخطب الاحتسابية التي تم إلقاؤها خلال هذا الشهر؟', fr: 'Combien de sermons sur la hisba ce mois-ci ?', en: 'How many hisba sermons were delivered this month?'},
  {s: 5, t: 't', ar: 'ما أبرز عناوين الخطب التي أقيمت في هذا الشهر؟', fr: 'Principaux titres des sermons', en: 'Main sermon titles'},

  {s: 6, t: 'n', k: {ar: 'المضافون للمجموعات', fr: 'Ajoutés aux groupes', en: 'Added to groups'},
   ar: 'كم عدد الأشخاص الذين أضيفوا في مجموعات الواتساب أو التلجرام بغرض حثهم على الاحتساب؟', fr: 'Combien de personnes ajoutées aux groupes WhatsApp ou Telegram ?', en: 'How many people were added to WhatsApp or Telegram groups?'},
  {s: 6, t: 'n', k: {ar: 'الكتب المقروءة', fr: 'Livres lus', en: 'Books read'},
   ar: 'كم عدد ما تم قراءته وتلخيصه من كتب الاحتساب؟', fr: 'Combien de livres sur la hisba lus et résumés ?', en: 'How many hisba books were read and summarised?'},
  {s: 6, t: 't', ar: 'ما هي الكتب الاحتسابية التي تمت قراءتها في هذا الشهر؟', fr: 'Quels livres ont été lus ce mois ?', en: 'Which books were read this month?'},
  {s: 6, t: 't', ar: 'ما أهم الأمور التي وقفت عليها أو استفدت منها خلال قراءتك لتلك الكتب؟', fr: 'Principaux enseignements tirés de ces lectures', en: 'Main lessons learned from these books'},
  {s: 6, t: 'n', k: {ar: 'الاجتماعات الإدارية', fr: 'Réunions administratives', en: 'Admin meetings'},
   ar: 'كم عدد الاجتماعات الإدارية التي شاركت فيها؟', fr: 'À combien de réunions administratives avez-vous participé ?', en: 'How many administrative meetings did you attend?'},
  {s: 6, t: 'n', k: {ar: 'اجتماعات المتطوعين', fr: 'Réunions des bénévoles', en: 'Volunteer meetings'},
   ar: 'كم عدد الاجتماعات التي أقمتها مع متطوعيك؟', fr: 'Combien de réunions avec vos bénévoles ?', en: 'How many meetings did you hold with your volunteers?'},
  {s: 6, t: 't', ar: 'اكتب ملخصاً مفصلاً حول لقائك الشهري مع متطوعيك', fr: 'Résumé détaillé de la rencontre mensuelle avec vos bénévoles', en: 'Detailed summary of your monthly meeting with volunteers'},
  {s: 6, t: 'n', agg: 'last', k: {ar: 'عدد المتطوعين', fr: 'Nombre de bénévoles', en: 'Number of volunteers'},
   ar: 'كم عدد المتعاونين المتطوعين من جميع المواقع والتخصصات والمسؤوليات؟', fr: 'Nombre total de bénévoles, tous lieux et rôles confondus', en: 'Total number of volunteers across all places and roles'},

  {s: 7, t: 't', ar: 'أعط ملخصاً لأهم ما تم عمله فيما يتعلق بالحسبة النسائية وتفعيلها', fr: 'Résumé des actions concernant la hisba féminine', en: 'Summary of work on women\'s hisba'},
  {s: 7, t: 'yn', ar: 'هل تمت معرفة ودراسة القوانين واللوائح المحلية المتعلقة بالمنكرات لتحديد آليات الاستفادة منها؟', fr: 'Les lois et règlements locaux relatifs aux actes blâmables ont-ils été étudiés ?', en: 'Have the local laws and regulations on wrongdoings been studied?'},
  {s: 7, t: 't', ar: 'اكتب بقية الأنشطة التي قمت بها ولم يتم الإشارة إليها في هذا التقرير', fr: 'Autres activités non mentionnées dans ce rapport', en: 'Other activities not mentioned in this report'},
  {s: 7, t: 'n', k: {ar: 'ساعات العمل', fr: 'Heures de travail', en: 'Working hours'},
   ar: 'كم عدد ساعات العمل التي عملت فيها خلال هذا الشهر؟', fr: 'Combien d\'heures de travail ce mois-ci ?', en: 'How many working hours this month?'},
  {s: 7, t: 't', ar: 'اكتب ما تود طرحه من نصح أو مقترحات أو عقبات أو أفكار', fr: 'Conseils, suggestions, obstacles ou idées', en: 'Advice, suggestions, obstacles or ideas'}
];
QS.forEach((q, i) => { q.id = 'q' + (i + 1); q.o = i; });
// ترتيب العرض فقط (تبقى أرقام الأسئلة كما في الاستمارة): كل عدد ثم عناوينه
QS[13].o = 11.3; QS[14].o = 11.6; QS[12].o = 11.9;
// أسئلة إضافية مقترحة (ليست في الاستمارة الرسمية، ويمكن إخفاؤها لأي دولة)
[{s: 4, t: 'n', o: 32.5, add: true, k: {ar: 'الحضور والمستفيدون', fr: 'Participants et bénéficiaires', en: 'Attendees and beneficiaries'},
  ar: 'كم عدد الحاضرين أو المستفيدين من المحاضرات والدورات والندوات والخطب في هذا الشهر (تقريباً)؟', fr: 'Combien de participants ou bénéficiaires aux conférences, formations, séminaires et sermons ce mois-ci (environ) ?', en: 'How many attendees or beneficiaries of lectures, courses, seminars and sermons this month (approximately)?'},
 {s: 7, t: 'n', o: 47.5, add: true, k: {ar: 'أنشطة الحسبة النسائية', fr: 'Activités de hisba féminine', en: 'Women’s hisba activities'},
  ar: 'كم عدد أنشطة الحسبة النسائية التي نُفذت في هذا الشهر؟', fr: 'Combien d’activités de hisba féminine ce mois-ci ?', en: 'How many women’s hisba activities were carried out this month?'},
 {s: 7, t: 't', o: 51.5, add: true,
  ar: 'ما العقبات والصعوبات التي واجهتكم في هذا الشهر؟', fr: 'Quels obstacles et difficultés avez-vous rencontrés ce mois-ci ?', en: 'What obstacles and difficulties did you face this month?'}
].forEach((q, i) => { q.id = 'q' + (54 + i); QS.push(q); });

// تعريفات قصيرة: ما يُحسب وما لا يُحسب، حتى لا يُعدّ النشاط مرتين (لا تغيّر صياغة الاستمارة)
const HINTS = {
  q1: ['نزول إلى مكان لإنكار منكر أو نصح أهله. لا تحسب هنا النزولات التي هي جزء من حملة، فالحملة لها سؤالها.', 'An outing to a place to address a wrongdoing. Do not count outings that are part of a campaign.', 'Sortie sur un lieu pour traiter un acte blâmable. Ne comptez pas celles qui font partie d’une campagne.'],
  q5: ['نصيحة مباشرة لشخص أو جهة بعينها. إن كانت خلال زيارة رسمية فاحسبها هنا فقط، لا في اللقاءات.', 'Direct advice to a specific person or party. If given during an official visit, count it here only, not under meetings.', 'Conseil direct à une personne ou une partie. Si donné lors d’une visite officielle, comptez-le ici seulement.'],
  q7: ['شكوى أو بلاغ مكتوب أو رسمي إلى جهة حكومية أو نظامية. عدّ كل شكوى مرة واحدة ولو تابعتها مرات.', 'A written or official complaint to a government or regulatory body. Count each complaint once, even if followed up several times.', 'Plainte écrite ou officielle à une autorité. Comptez chaque plainte une fois, même suivie plusieurs fois.'],
  q9: ['⚠️ اكتب نوع المنكر والمكان فقط، لا أسماء الأشخاص.', '⚠️ Write the type of wrongdoing and the place only, not people’s names.', '⚠️ Indiquez le type d’acte et le lieu seulement, pas les noms des personnes.'],
  q11: ['⚠️ اكتب نوع المنكر فقط، لا أسماء الصفحات أو أصحابها.', '⚠️ Write the type of wrongdoing only, not page or owner names.', '⚠️ Indiquez le type d’acte seulement, pas les noms des pages ou propriétaires.'],
  q12: ['منشور قصير على مواقع التواصل. لا تحسب هنا المقالات ولا مقاطع الفيديو، فلكل منهما سؤاله.', 'A short social-media post. Do not count articles or videos here; each has its own question.', 'Publication courte. Ne comptez ni les articles ni les vidéos ; chacun a sa question.'],
  q16: ['ما أعددتموه بأنفسكم من تسجيل صوتي أو كتاب أو كتيّب.', 'Audio recordings, books or booklets you produced yourselves.', 'Audios, livres ou livrets produits par vous-mêmes.'],
  q17: ['احسب ما أعددتموه بأنفسكم، ولا تحسب إعادة نشر مقاطع غيركم.', 'Count videos you produced; do not count reshares of others’ videos.', 'Comptez les vidéos produites par vous ; pas les repartages.'],
  q19: ['لقاء أو زيارة لعالم أو وجيه أو مسؤول أو مؤسسة للتعريف بالاحتساب. إن كان غرضها نصيحة مباشرة فاحسبها في النصائح.', 'A meeting with a scholar, notable, official or institution to promote hisba. If its purpose was direct advice, count it under advice.', 'Rencontre pour promouvoir la hisba. Si son but était un conseil direct, comptez-la dans les conseils.'],
  q20: ['⚠️ يكفي ذكر الصفة أو الجهة، مثل «إمام مسجد» أو «مدير مدرسة».', '⚠️ The role or body is enough, e.g. “mosque imam” or “school head”.', '⚠️ La fonction suffit, ex. « imam » ou « directeur d’école ».'],
  q22: ['اتفاق تعاون فعلي مع جهة. لا تحسب اللقاء الذي لم ينته باتفاق.', 'An actual cooperation agreement. Do not count a meeting that ended without an agreement.', 'Accord de coopération effectif. Pas une rencontre sans accord.'],
  q24: ['من بدأ فعلاً يشارك في العمل الميداني هذا الشهر.', 'People who actually started taking part in field work this month.', 'Personnes ayant réellement commencé le travail de terrain ce mois.'],
  q26: ['حملة منظمة لها عنوان وغرض ومدة. احسب الحملة مرة واحدة، ولا تحسب نزولاتها ومنشوراتها مرة أخرى في أسئلتها.', 'An organised campaign with a title, purpose and period. Count it once; do not count its outings and posts again.', 'Campagne organisée avec titre, objectif et durée. Comptez-la une fois, sans recompter ses sorties et publications.'],
  q28: ['محاضرة عامة لمرة واحدة. الدرس المتسلسل من كتاب له سؤاله، وكذلك الخطبة.', 'A one-off public lecture. Serial lessons from a book and sermons have their own questions.', 'Conférence publique ponctuelle. Les cours suivis et les sermons ont leurs questions.'],
  q31: ['برنامج تدريبي أو ندوة لعدة متحدثين أو لعدة جلسات.', 'A training programme or a seminar with several speakers or sessions.', 'Programme de formation ou séminaire à plusieurs intervenants ou séances.'],
  q35: ['نص مطوّل منشور. لا تحسبه مرة أخرى في المنشورات.', 'A long published text. Do not count it again as a post.', 'Texte long publié. Ne le recomptez pas comme publication.'],
  q37: ['درس في كتاب ضمن سلسلة منتظمة. عدّ كل جلسة درساً.', 'A lesson from a book in a regular series. Count each session.', 'Cours suivi dans un livre. Comptez chaque séance.'],
  q41: ['الأشخاص الجدد هذا الشهر فقط، لا مجموع الأعضاء.', 'Only people newly added this month, not the total members.', 'Seulement les nouveaux ajoutés ce mois, pas le total.'],
  q42: ['كتاب أكملتم قراءته هذا الشهر، لُخّص أو لم يُلخّص.', 'A book finished this month, summarised or not.', 'Livre terminé ce mois, résumé ou non.'],
  q45: ['اجتماعات فريق الدولة كله، لا اجتماعاتك وحدك.', 'Meetings of the whole country team, not yours alone.', 'Réunions de toute l’équipe du pays.'],
  q48: ['العدد الحالي لكل المتطوعين، لا الجدد فقط.', 'The current number of all volunteers, not only new ones.', 'Nombre actuel de tous les bénévoles.'],
  q52: ['مجموع ساعات فريق الدولة تقريباً، لا ساعاتك وحدك.', 'Approximate total hours of the country team, not yours alone.', 'Total approximatif des heures de l’équipe du pays.']
};
Object.entries(HINTS).forEach(([id, h]) => { const q = QS.find(x => x.id === id); if (q) q.h = {ar: h[0], en: h[1], fr: h[2]}; });
// أسئلة أثر إضافية: ما تحقق، لا ما فُعل فقط
[{s: 0, t: 'n', o: 3.5, add: true, k: {ar: 'منكرات زالت أو خفّت', fr: 'Actes blâmables cessés ou réduits', en: 'Wrongdoings stopped or reduced'},
  ar: 'كم منكراً زال أو خفّ هذا الشهر نتيجة جهودكم (تقريباً)؟', fr: 'Combien d’actes blâmables ont cessé ou diminué ce mois grâce à vos efforts (environ) ?', en: 'How many wrongdoings stopped or decreased this month as a result of your efforts (approximately)?',
  h: {ar: 'ما تأكدتم منه فعلاً، لا ما تتوقعونه.', en: 'Only what you have confirmed, not what you expect.', fr: 'Seulement ce que vous avez constaté.'}},
 {s: 1, t: 'n', o: 8.5, add: true, k: {ar: 'شكاوى استُجيب لها', fr: 'Plaintes suivies d’effet', en: 'Complaints acted on'},
  ar: 'كم شكوى أو بلاغاً رسمياً استجابت له الجهة المعنية هذا الشهر؟', fr: 'Combien de plaintes officielles ont été suivies d’effet ce mois-ci ?', en: 'How many official complaints did the authority act on this month?',
  h: {ar: 'يشمل شكاوى الأشهر السابقة إن جاءت الاستجابة هذا الشهر.', en: 'Includes complaints from earlier months if the response came this month.', fr: 'Inclut les plaintes antérieures si la réponse est venue ce mois.'}},
 {s: 1, t: 'n', o: 10.5, add: true, k: {ar: 'صفحات أُغلقت أو حُذف محتواها', fr: 'Pages fermées ou contenus supprimés', en: 'Pages closed or content removed'},
  ar: 'كم صفحة أُغلقت أو حُذف محتواها المخالف بعد البلاغ؟', fr: 'Combien de pages ont été fermées ou leur contenu supprimé après signalement ?', en: 'How many pages were closed or had their content removed after reporting?'}
].forEach((q, i) => { q.id = 'q' + (57 + i); QS.push(q); });
