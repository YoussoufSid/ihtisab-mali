// أسئلة التقرير الشهري — الصيغة المطوّرة (يناير 2027): دمج المكرر، منع العدّ المزدوج، أسئلة الأثر
// t: n رقم، t نص، yn نعم/لا — s: القسم — k: اسم المؤشر — agg: last = آخر رقم في السنة — h: تعريف قصير
// yearly: يظهر في تقرير ديسمبر فقط — add: سؤال جديد ليس في الاستمارة الأصلية — old: سؤال أُلغي (تُعرض إجاباته القديمة فقط)
// تبقى معرّفات الأسئلة الأصلية (q1…q53) لما بقي منها، حتى يصحّ الربط مع التقارير السابقة وتطبيق مالي
window.SECS = [
  {ar: 'النزول الميداني', fr: 'Sorties sur le terrain', en: 'Field outings'},
  {ar: 'النصائح والشكاوى والبلاغات', fr: 'Conseils, plaintes et signalements', en: 'Advice, complaints and reports'},
  {ar: 'المنشورات والمواد', fr: 'Publications et contenus', en: 'Publications and materials'},
  {ar: 'اللقاءات والشراكات والاستقطاب', fr: 'Rencontres, partenariats et recrutement', en: 'Meetings, partnerships and recruitment'},
  {ar: 'الحملات والمحاضرات والدورات', fr: 'Campagnes, conférences et formations', en: 'Campaigns, lectures and courses'},
  {ar: 'الإعلام والمقالات والدروس والخطب', fr: 'Médias, articles, cours et sermons', en: 'Media, articles, lessons and sermons'},
  {ar: 'القراءة والاجتماعات والمتطوعون', fr: 'Lecture, réunions et bénévoles', en: 'Reading, meetings and volunteers'},
  {ar: 'النتائج والختام', fr: 'Résultats et conclusion', en: 'Results and closing'}
];
const K = (ar, en, fr) => ({ar, en, fr});
window.QS = [
  // 1. النزول الميداني
  {id: 'q1', s: 0, t: 'n', k: K('النزولات الميدانية', 'Field outings', 'Sorties terrain'),
   ar: 'كم عدد النزولات الميدانية التي أقمتموها في هذا الشهر؟', en: 'How many field outings did you carry out this month?', fr: 'Combien de sorties sur le terrain avez-vous menées ce mois-ci ?',
   h: K('نزول إلى مكان لإنكار منكر أو نصح أهله. لا تحسب النزولات التي هي جزء من حملة، فالحملة لها سؤالها.', 'An outing to a place to address a wrongdoing. Do not count outings that are part of a campaign.', 'Sortie pour traiter un acte blâmable. Ne comptez pas celles qui font partie d’une campagne.')},
  {id: 'q3', s: 0, t: 'n', k: K('المشاركون في النزولات', 'Outing participants', 'Participants aux sorties'),
   ar: 'كم عدد المتعاونين الذين شاركوا في النزولات الميدانية؟', en: 'How many collaborators took part in the field outings?', fr: 'Combien de collaborateurs ont participé aux sorties ?'},
  {id: 'q57', s: 0, t: 'n', add: true, k: K('منكرات زالت أو خفّت', 'Wrongdoings stopped or reduced', 'Actes cessés ou réduits'),
   ar: 'كم منكراً زال أو خفّ في هذا الشهر نتيجة جهودكم (تقريباً)؟', en: 'How many wrongdoings stopped or decreased this month as a result of your efforts (approximately)?', fr: 'Combien d’actes blâmables ont cessé ou diminué ce mois grâce à vos efforts (environ) ?',
   h: K('ما تأكدتم منه فعلاً، لا ما تتوقعونه.', 'Only what you have confirmed, not what you expect.', 'Seulement ce que vous avez constaté.')},

  // 2. النصائح والشكاوى والبلاغات
  {id: 'q5', s: 1, t: 'n', k: K('النصائح المباشرة', 'Direct advice', 'Conseils directs'),
   ar: 'كم عدد النصائح المباشرة التي قدمتموها للجهات والشخصيات التي تساهم في نشر القيم السلبية؟', en: 'How many pieces of direct advice did you give to parties spreading negative values?', fr: 'Combien de conseils directs avez-vous adressés aux parties qui propagent des valeurs négatives ?',
   h: K('نصيحة مباشرة لشخص أو جهة بعينها. إن كانت خلال زيارة رسمية فاحسبها هنا فقط، لا في اللقاءات.', 'Direct advice to a specific person or party. If given during an official visit, count it here only, not under meetings.', 'Conseil direct à une personne ou une partie. Si donné lors d’une visite officielle, comptez-le ici seulement.')},
  {id: 'q7', s: 1, t: 'n', k: K('الشكاوى والبلاغات الرسمية', 'Official complaints', 'Plaintes officielles'),
   ar: 'كم عدد الشكاوى والبلاغات التي رفعتموها إلى الجهات الرسمية ضد المنكرات؟', en: 'How many complaints or reports did you file with official authorities against wrongdoings?', fr: 'Combien de plaintes ou signalements avez-vous adressés aux autorités ?',
   h: K('عدّ كل شكوى مرة واحدة ولو تابعتموها مرات.', 'Count each complaint once, even if followed up several times.', 'Comptez chaque plainte une fois, même suivie plusieurs fois.')},
  {id: 'q8', s: 1, t: 'yn', ar: 'هل سبقت الشكاوى محاولةٌ لمعالجة المنكر بالنصح والحوار؟', en: 'Did you try to address the wrongdoing through advice and dialogue before complaining?', fr: 'Avez-vous tenté de traiter l’acte par le conseil et le dialogue avant la plainte ?'},
  {id: 'q58', s: 1, t: 'n', add: true, k: K('شكاوى استُجيب لها', 'Complaints acted on', 'Plaintes suivies d’effet'),
   ar: 'كم شكوى أو بلاغاً رسمياً استجابت له الجهة المعنية في هذا الشهر؟', en: 'How many official complaints did the authority act on this month?', fr: 'Combien de plaintes officielles ont été suivies d’effet ce mois-ci ?',
   h: K('يشمل شكاوى الأشهر السابقة إن جاءت الاستجابة هذا الشهر.', 'Includes complaints from earlier months if the response came this month.', 'Inclut les plaintes antérieures si la réponse est venue ce mois.')},
  {id: 'q10', s: 1, t: 'n', k: K('بلاغات ضد الصفحات', 'Page reports', 'Signalements de pages'),
   ar: 'كم عدد البلاغات التي رفعتموها ضد الصفحات الإلكترونية المخالفة؟', en: 'How many reports did you file against harmful online pages?', fr: 'Combien de signalements avez-vous faits contre des pages en ligne nuisibles ?'},
  {id: 'q59', s: 1, t: 'n', add: true, k: K('صفحات أُغلقت أو حُذف محتواها', 'Pages closed or content removed', 'Pages fermées ou contenus supprimés'),
   ar: 'كم صفحة أُغلقت أو حُذف محتواها المخالف بعد البلاغ؟', en: 'How many pages were closed or had their content removed after reporting?', fr: 'Combien de pages ont été fermées ou leur contenu supprimé après signalement ?'},
  {id: 'q62', s: 1, t: 't', add: true, ar: 'ما أبرز المنكرات التي عالجتموها في هذا الشهر، وبأي وسيلة (نزول، نصيحة، شكوى، بلاغ إلكتروني)؟', en: 'What were the main wrongdoings you addressed this month, and by which means (outing, advice, complaint, online report)?', fr: 'Quels principaux actes blâmables avez-vous traités ce mois, et par quel moyen (sortie, conseil, plainte, signalement) ?',
   h: K('⚠️ اكتب نوع المنكر والمكان فقط، لا أسماء الأشخاص أو الصفحات.', '⚠️ Write the type of wrongdoing and the place only, not names of people or pages.', '⚠️ Indiquez le type d’acte et le lieu seulement, pas de noms.')},

  // 3. المنشورات والمواد
  {id: 'q12', s: 2, t: 'n', k: K('المنشورات الإلكترونية', 'Online posts', 'Publications en ligne'),
   ar: 'كم عدد المنشورات الإلكترونية الاحتسابية التي نشرتموها في هذا الشهر؟', en: 'How many online hisba posts did you publish this month?', fr: 'Combien de publications en ligne sur la hisba avez-vous diffusées ce mois-ci ?',
   h: K('منشور قصير على مواقع التواصل. لا تحسب هنا المقالات ولا مقاطع الفيديو، فلكل منهما سؤاله.', 'A short social-media post. Do not count articles or videos here; each has its own question.', 'Publication courte. Ne comptez ni les articles ni les vidéos.')},
  {id: 'q15', s: 2, t: 'n', k: K('المنشورات الورقية', 'Printed leaflets', 'Dépliants papier'),
   ar: 'كم عدد المنشورات الورقية الاحتسابية التي وزعتموها؟', en: 'How many printed hisba leaflets did you distribute?', fr: 'Combien de dépliants papier avez-vous distribués ?'},
  {id: 'q16', s: 2, t: 'n', k: K('المواد الصوتية', 'Audio materials', 'Contenus audio'),
   ar: 'كم عدد المواد الصوتية الاحتسابية التي أعددتموها ونشرتموها؟', en: 'How many hisba audio materials did you produce and publish?', fr: 'Combien de contenus audio avez-vous produits et diffusés ?'},
  {id: 'q60', s: 2, t: 'n', add: true, k: K('الكتب والكتيبات', 'Books and booklets', 'Livres et livrets'),
   ar: 'كم عدد الكتب أو الكتيبات الاحتسابية التي أعددتموها أو طبعتموها أو وزعتموها؟', en: 'How many hisba books or booklets did you prepare, print or distribute?', fr: 'Combien de livres ou livrets avez-vous préparés, imprimés ou distribués ?'},
  {id: 'q17', s: 2, t: 'n', k: K('مقاطع فيديو أعددتموها', 'Videos produced', 'Vidéos produites'),
   ar: 'كم عدد مقاطع الفيديو الاحتسابية التي أعددتموها بأنفسكم؟', en: 'How many hisba videos did you produce yourselves?', fr: 'Combien de vidéos sur la hisba avez-vous produites vous-mêmes ?'},
  {id: 'q61', s: 2, t: 'n', add: true, k: K('مقاطع أُعيد نشرها', 'Videos reshared', 'Vidéos repartagées'),
   ar: 'كم عدد مقاطع الفيديو الاحتسابية لغيركم التي أعدتم نشرها؟', en: 'How many hisba videos by others did you reshare?', fr: 'Combien de vidéos d’autres avez-vous repartagées ?'},

  // 4. اللقاءات والشراكات والاستقطاب
  {id: 'q19', s: 3, t: 'n', k: K('اللقاءات والزيارات', 'Meetings and visits', 'Rencontres et visites'),
   ar: 'كم عدد اللقاءات أو الزيارات للعلماء أو الوجهاء أو المسؤولين أو المؤسسات للتعريف بالاحتساب؟', en: 'How many meetings or visits with scholars, notables, officials or institutions to promote hisba?', fr: 'Combien de rencontres ou visites auprès de savants, notables, responsables ou institutions ?',
   h: K('إن كان غرض اللقاء نصيحة مباشرة فاحسبه في النصائح لا هنا.', 'If the purpose was direct advice, count it under advice, not here.', 'Si le but était un conseil direct, comptez-le dans les conseils.')},
  {id: 'q20', s: 3, t: 't', ar: 'من أبرز من التقيتم بهم أو زرتموهم؟', en: 'Who were the main people you met or visited?', fr: 'Quelles principales personnes avez-vous rencontrées ?',
   h: K('⚠️ يكفي ذكر الصفة أو الجهة، مثل «إمام مسجد» أو «مدير مدرسة».', '⚠️ The role or body is enough, e.g. “mosque imam” or “school head”.', '⚠️ La fonction suffit, ex. « imam » ou « directeur d’école ».')},
  {id: 'q22', s: 3, t: 'n', k: K('الشراكات', 'Partnerships', 'Partenariats'),
   ar: 'كم عدد شراكات التعاون التي عقدتموها في مجال الاحتساب؟', en: 'How many cooperation partnerships did you conclude in the hisba field?', fr: 'Combien de partenariats avez-vous conclus dans le domaine de la hisba ?',
   h: K('اتفاق تعاون فعلي مع جهة. لا تحسب اللقاء الذي لم ينته باتفاق.', 'An actual cooperation agreement. Do not count a meeting that ended without an agreement.', 'Accord effectif. Pas une rencontre sans accord.')},
  {id: 'q23', s: 3, t: 't', ar: 'ما الجهات التي عقدتم معها الشراكات أو علاقات العمل؟', en: 'Which parties did you build partnerships or working relations with?', fr: 'Avec quelles parties avez-vous établi des partenariats ?'},
  {id: 'q24', s: 3, t: 'n', k: K('المستقطبون للميدان', 'Recruited (field)', 'Recrutés (terrain)'),
   ar: 'كم عدد من استقطبتموهم للعمل الاحتسابي التطوعي الميداني؟', en: 'How many people did you recruit for volunteer field work?', fr: 'Combien de personnes avez-vous recrutées pour le bénévolat de terrain ?',
   h: K('من بدأ فعلاً يشارك في العمل هذا الشهر، لا من أُضيف إلى مجموعة فقط.', 'People who actually started taking part this month, not those only added to a group.', 'Personnes ayant réellement commencé, pas seulement ajoutées à un groupe.')},
  {id: 'q25', s: 3, t: 'n', k: K('المؤثرون المستقطبون', 'Influencers recruited', 'Influenceurs recrutés'),
   ar: 'كم عدد الشخصيات المؤثرة التي استقطبتموها للعمل الاحتسابي في وسائل التواصل؟', en: 'How many influencers did you recruit for hisba on social media?', fr: 'Combien d’influenceurs avez-vous recrutés pour la hisba sur les réseaux ?'},

  // 5. الحملات والمحاضرات والدورات
  {id: 'q26', s: 4, t: 'n', k: K('الحملات', 'Campaigns', 'Campagnes'),
   ar: 'كم عدد الحملات الاحتسابية الميدانية أو الإلكترونية التي نفذتموها؟', en: 'How many field or online campaigns did you carry out?', fr: 'Combien de campagnes (terrain ou en ligne) avez-vous menées ?',
   h: K('حملة منظمة لها عنوان وغرض ومدة. احسبها مرة واحدة، ولا تحسب نزولاتها ومنشوراتها مرة أخرى.', 'An organised campaign with a title, purpose and period. Count it once; do not count its outings and posts again.', 'Campagne organisée. Comptez-la une fois, sans recompter ses sorties et publications.')},
  {id: 'q28', s: 4, t: 'n', k: K('المحاضرات', 'Lectures', 'Conférences'),
   ar: 'كم عدد المحاضرات الاحتسابية التي أقمتموها في هذا الشهر؟', en: 'How many hisba lectures did you hold this month?', fr: 'Combien de conférences sur la hisba avez-vous données ce mois-ci ?',
   h: K('محاضرة عامة لمرة واحدة. الدرس المتسلسل من كتاب له سؤاله، وكذلك الخطبة.', 'A one-off public lecture. Serial lessons and sermons have their own questions.', 'Conférence ponctuelle. Les cours suivis et les sermons ont leurs questions.')},
  {id: 'q31', s: 4, t: 'n', k: K('الدورات والندوات', 'Courses and seminars', 'Formations et séminaires'),
   ar: 'كم عدد الدورات أو الندوات الاحتسابية التي أقمتموها في هذا الشهر؟', en: 'How many hisba courses or seminars did you hold this month?', fr: 'Combien de formations ou séminaires avez-vous organisés ce mois-ci ?',
   h: K('برنامج تدريبي لعدة جلسات، أو ندوة لعدة متحدثين.', 'A training programme with several sessions, or a seminar with several speakers.', 'Programme à plusieurs séances, ou séminaire à plusieurs intervenants.')},
  {id: 'q63', s: 4, t: 't', add: true, ar: 'ما الفئات التي استهدفتموها في المحاضرات والدورات والندوات؟', en: 'Which audiences did you target in lectures, courses and seminars?', fr: 'Quels publics avez-vous visés dans les conférences, formations et séminaires ?'},
  {id: 'q54', s: 4, t: 'n', add: true, k: K('الحضور والمستفيدون', 'Attendees and beneficiaries', 'Participants et bénéficiaires'),
   ar: 'كم عدد الحاضرين أو المستفيدين من المحاضرات والدورات والندوات والخطب (تقريباً)؟', en: 'How many attendees or beneficiaries of lectures, courses, seminars and sermons (approximately)?', fr: 'Combien de participants ou bénéficiaires aux conférences, formations, séminaires et sermons (environ) ?'},

  // 6. الإعلام والمقالات والدروس والخطب
  {id: 'q34', s: 5, t: 'n', k: K('البرامج الإذاعية والتلفزيونية', 'Radio and TV programmes', 'Émissions radio et TV'),
   ar: 'كم عدد مشاركاتكم في البرامج الإذاعية أو التلفزيونية عن الاحتساب؟', en: 'How many radio or TV programme appearances on hisba?', fr: 'Combien de participations à des émissions de radio ou de télévision sur la hisba ?'},
  {id: 'q35', s: 5, t: 'n', k: K('المقالات', 'Articles', 'Articles'),
   ar: 'كم عدد المقالات الاحتسابية التي نشرتموها؟', en: 'How many hisba articles did you publish?', fr: 'Combien d’articles sur la hisba avez-vous publiés ?',
   h: K('نص مطوّل منشور. لا تحسبه مرة أخرى في المنشورات.', 'A long published text. Do not count it again as a post.', 'Texte long publié. Ne le recomptez pas comme publication.')},
  {id: 'q37', s: 5, t: 'n', k: K('الدروس العلمية', 'Lessons', 'Cours'),
   ar: 'كم عدد الدروس العلمية عن الاحتساب التي أقمتموها في هذا الشهر؟', en: 'How many lessons on hisba did you give this month?', fr: 'Combien de cours sur la hisba avez-vous donnés ce mois-ci ?',
   h: K('درس في كتاب ضمن سلسلة منتظمة. عُدّ كل جلسة درساً.', 'A lesson from a book in a regular series. Count each session.', 'Cours suivi dans un livre. Comptez chaque séance.')},
  {id: 'q38', s: 5, t: 't', ar: 'ما الكتب العلمية التي تُدرَّس في دروسكم؟', en: 'Which books are taught in your lessons?', fr: 'Quels livres étudiez-vous dans vos cours ?'},
  {id: 'q39', s: 5, t: 'n', k: K('الخطب', 'Sermons', 'Sermons'),
   ar: 'كم عدد الخطب الاحتسابية التي ألقيتموها في هذا الشهر؟', en: 'How many hisba sermons did you deliver this month?', fr: 'Combien de sermons sur la hisba avez-vous prononcés ce mois-ci ?'},

  // 7. القراءة والاجتماعات والمتطوعون
  {id: 'q41', s: 6, t: 'n', k: K('المضافون للمجموعات', 'Added to groups', 'Ajoutés aux groupes'),
   ar: 'كم عدد الأشخاص الجدد الذين أضفتموهم في مجموعات الواتساب أو التلجرام لحثهم على الاحتساب؟', en: 'How many new people did you add to WhatsApp or Telegram groups to encourage hisba?', fr: 'Combien de nouvelles personnes avez-vous ajoutées aux groupes WhatsApp ou Telegram ?',
   h: K('الجدد هذا الشهر فقط، لا مجموع الأعضاء.', 'Only people newly added this month, not the total members.', 'Seulement les nouveaux ce mois, pas le total.')},
  {id: 'q42', s: 6, t: 'n', k: K('الكتب المقروءة', 'Books read', 'Livres lus'),
   ar: 'كم كتاباً في الاحتساب أتممتم قراءته في هذا الشهر؟', en: 'How many hisba books did you finish reading this month?', fr: 'Combien de livres sur la hisba avez-vous terminé de lire ce mois-ci ?'},
  {id: 'q64', s: 6, t: 't', add: true, ar: 'ما عناوين هذه الكتب، وما أهم ما استفدتموه منها؟', en: 'What were these books, and what were the main lessons learned from them?', fr: 'Quels sont ces livres et leurs principaux enseignements ?'},
  {id: 'q45', s: 6, t: 'n', k: K('الاجتماعات الإدارية', 'Admin meetings', 'Réunions administratives'),
   ar: 'كم عدد الاجتماعات الإدارية لفريق الدولة في هذا الشهر؟', en: 'How many administrative meetings did the country team hold this month?', fr: 'Combien de réunions administratives l’équipe du pays a-t-elle tenues ce mois-ci ?'},
  {id: 'q46', s: 6, t: 'n', k: K('اجتماعات المتطوعين', 'Volunteer meetings', 'Réunions des bénévoles'),
   ar: 'كم عدد الاجتماعات التي أقمتموها مع المتطوعين؟', en: 'How many meetings did you hold with volunteers?', fr: 'Combien de réunions avez-vous tenues avec les bénévoles ?'},
  {id: 'q47', s: 6, t: 't', ar: 'ملخص اللقاء الشهري مع المتطوعين (اختياري)', en: 'Summary of the monthly meeting with volunteers (optional)', fr: 'Résumé de la rencontre mensuelle avec les bénévoles (facultatif)'},
  {id: 'q48', s: 6, t: 'n', agg: 'last', k: K('عدد المتطوعين', 'Number of volunteers', 'Nombre de bénévoles'),
   ar: 'كم العدد الحالي للمتطوعين المتعاونين من جميع المواقع والتخصصات؟', en: 'What is the current number of volunteers across all places and roles?', fr: 'Quel est le nombre actuel de bénévoles, tous lieux et rôles confondus ?',
   h: K('العدد الحالي لكل المتطوعين، لا الجدد فقط.', 'The current number of all volunteers, not only new ones.', 'Nombre actuel de tous les bénévoles.')},

  // 8. النتائج والختام
  {id: 'q65', s: 7, t: 't', add: true, ar: 'ما أبرز نتائج أعمالكم في هذا الشهر (النزولات واللقاءات والشراكات وغيرها)؟', en: 'What were the main results of your work this month (outings, meetings, partnerships, etc.)?', fr: 'Quels sont les principaux résultats de vos actions ce mois (sorties, rencontres, partenariats…) ?'},
  {id: 'q66', s: 7, t: 't', add: true, ar: 'أبرز عناوين الأعمال المنفذة (المحاضرات والخطب والحملات والمنشورات والمقالات والمواد)', en: 'Main titles of the work carried out (lectures, sermons, campaigns, posts, articles, materials)', fr: 'Principaux titres des actions (conférences, sermons, campagnes, publications, articles, contenus)',
   h: K('يُملأ تلقائياً من الأنشطة المسجلة بزر «املأ من الأنشطة»، ويمكن تعديله.', 'Filled automatically from recorded activities with “Fill from activities”; you can edit it.', 'Rempli automatiquement depuis les activités ; modifiable.')},
  {id: 'q55', s: 7, t: 'n', add: true, k: K('أنشطة الحسبة النسائية', 'Women’s hisba activities', 'Activités de hisba féminine'),
   ar: 'كم عدد أنشطة الحسبة النسائية التي نفذتموها في هذا الشهر؟', en: 'How many women’s hisba activities did you carry out this month?', fr: 'Combien d’activités de hisba féminine avez-vous menées ce mois-ci ?'},
  {id: 'q49', s: 7, t: 't', ar: 'ملخص أهم ما عُمل في الحسبة النسائية وتفعيلها', en: 'Summary of work on women’s hisba', fr: 'Résumé des actions de hisba féminine'},
  {id: 'q50', s: 7, t: 'yn', yearly: true, ar: 'هل درستم القوانين واللوائح المحلية المتعلقة بالمنكرات لتحديد آليات الاستفادة منها؟ (سنوي)', en: 'Have you studied the local laws and regulations on wrongdoings? (yearly)', fr: 'Avez-vous étudié les lois et règlements locaux relatifs aux actes blâmables ? (annuel)'},
  {id: 'q51', s: 7, t: 't', ar: 'أنشطة أخرى قمتم بها ولم يُشر إليها في هذا التقرير', en: 'Other activities not mentioned in this report', fr: 'Autres activités non mentionnées dans ce rapport'},
  {id: 'q52', s: 7, t: 'n', k: K('ساعات العمل', 'Working hours', 'Heures de travail'),
   ar: 'كم مجموع ساعات عمل فريق الدولة في هذا الشهر (تقريباً)؟', en: 'What were the total working hours of the country team this month (approximately)?', fr: 'Total des heures de travail de l’équipe du pays ce mois-ci (environ) ?'},
  {id: 'q56', s: 7, t: 't', add: true, ar: 'ما العقبات والصعوبات التي واجهتكم في هذا الشهر؟', en: 'What obstacles and difficulties did you face this month?', fr: 'Quels obstacles et difficultés avez-vous rencontrés ce mois-ci ?'},
  {id: 'q53', s: 7, t: 't', ar: 'ما مقترحاتكم وأفكاركم ونصائحكم؟', en: 'Your suggestions, ideas and advice', fr: 'Vos suggestions, idées et conseils'},

  // أسئلة أُلغيت بالدمج — لا تظهر في النموذج، وتُعرض إجاباتها في التقارير القديمة فقط
  {id: 'q2', old: true, t: 't', ar: 'أماكن النزول أو المنكرات مع التفصيل'}, {id: 'q4', old: true, t: 't', ar: 'أبرز نتائج النزولات'},
  {id: 'q6', old: true, t: 't', ar: 'الظواهر السلبية التي قُدمت لها النصائح'}, {id: 'q9', old: true, t: 't', ar: 'المنكرات التي رُفعت الشكاوى ضدها'},
  {id: 'q11', old: true, t: 't', ar: 'المنكرات التي أُبلغ عن الصفحات بسببها'}, {id: 'q13', old: true, t: 't', ar: 'عناوين المنشورات الورقية'},
  {id: 'q14', old: true, t: 't', ar: 'عناوين المنشورات الإلكترونية'}, {id: 'q18', old: true, t: 't', ar: 'عناوين المواد المنشورة'},
  {id: 'q21', old: true, t: 't', ar: 'نتائج اللقاءات والزيارات'}, {id: 'q27', old: true, t: 't', ar: 'عناوين الحملات وأغراضها'},
  {id: 'q29', old: true, t: 't', ar: 'عناوين المحاضرات'}, {id: 'q30', old: true, t: 't', ar: 'الفئات المستهدفة في المحاضرات'},
  {id: 'q32', old: true, t: 't', ar: 'عناوين الدورات والندوات'}, {id: 'q33', old: true, t: 't', ar: 'الفئات المستهدفة في الدورات'},
  {id: 'q36', old: true, t: 't', ar: 'عناوين المقالات'}, {id: 'q40', old: true, t: 't', ar: 'عناوين الخطب'},
  {id: 'q43', old: true, t: 't', ar: 'الكتب المقروءة'}, {id: 'q44', old: true, t: 't', ar: 'الفوائد من القراءة'}
];
QS.forEach((q, i) => { q.o = i; if (q.old) { q.s = 99; q.en = q.en || q.ar; q.fr = q.fr || q.ar; } });
