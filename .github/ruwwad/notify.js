// إشعارات تطبيق «رواد إفريقيا» — تعمل مع إشعارات المتابعة عبر GitHub Actions (7 و12 و17 بتوقيت غرينتش)
const admin = require('firebase-admin');
admin.initializeApp({credential: admin.credential.cert(JSON.parse(process.env.SA))}, 'rw');
const app = admin.app('rw'), db = app.firestore();
const LINK = 'https://ruwwad-africa.web.app/';
const OWNER = 'sidibey487@gmail.com';
const today = new Date().toISOString().slice(0, 10), day = +today.slice(8);
const addM = (m, d) => { let [y, mo] = m.split('-').map(Number); mo += d; while (mo < 1) { mo += 12; y--; } while (mo > 12) { mo -= 12; y++; } return `${y}-${String(mo).padStart(2, '0')}`; };
const MN = {ar: ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  fr: ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']};
const CN = {NG: ["نيجيريا", "Nigeria", "Nigeria"], ML: ["مالي", "Mali", "Mali"], NE: ["النيجر", "Niger", "Niger"], SN: ["السنغال", "Senegal", "Sénégal"], GN: ["غينيا", "Guinea", "Guinée"], BF: ["بوركينا فاسو", "Burkina Faso", "Burkina Faso"], CI: ["ساحل العاج", "Côte d’Ivoire", "Côte d’Ivoire"], GH: ["غانا", "Ghana", "Ghana"], TD: ["تشاد", "Chad", "Tchad"], CM: ["الكاميرون", "Cameroon", "Cameroun"], BJ: ["بنين", "Benin", "Bénin"], TG: ["توغو", "Togo", "Togo"], MR: ["موريتانيا", "Mauritania", "Mauritanie"], GM: ["غامبيا", "Gambia", "Gambie"], SL: ["سيراليون", "Sierra Leone", "Sierra Leone"], LR: ["ليبيريا", "Liberia", "Libéria"], GW: ["غينيا بيساو", "Guinea-Bissau", "Guinée-Bissau"], CF: ["إفريقيا الوسطى", "Central African Rep.", "Centrafrique"], SD: ["السودان", "Sudan", "Soudan"], ET: ["إثيوبيا", "Ethiopia", "Éthiopie"], SO: ["الصومال", "Somalia", "Somalie"], DJ: ["جيبوتي", "Djibouti", "Djibouti"], KE: ["كينيا", "Kenya", "Kenya"], TZ: ["تنزانيا", "Tanzania", "Tanzanie"], UG: ["أوغندا", "Uganda", "Ouganda"], MZ: ["موزمبيق", "Mozambique", "Mozambique"], MG: ["مدغشقر", "Madagascar", "Madagascar"], KM: ["جزر القمر", "Comoros", "Comores"], CD: ["الكونغو الديمقراطية", "DR Congo", "RD Congo"], CG: ["الكونغو", "Congo", "Congo"], GA: ["الغابون", "Gabon", "Gabon"], ZA: ["جنوب إفريقيا", "South Africa", "Afrique du Sud"], MW: ["ملاوي", "Malawi", "Malawi"], RW: ["رواندا", "Rwanda", "Rwanda"], BI: ["بوروندي", "Burundi", "Burundi"]};
const LI = {ar: 0, en: 1, fr: 2};
const mName = (m, l) => `${MN[l][+m.slice(5) - 1]} ${m.slice(0, 4)}`;
let CD = {};
const cName = (c, l) => (CD[c] && CD[c].name) || (CN[c] || [c, c, c])[LI[l]];
// نصوص الإشعارات بثلاث لغات
const MSG = {
  due: (l, m, d) => ({ar: ['تذكير: التقرير الشهري', `تقرير ${mName(m, l)} لم يُرفع بعد. آخر موعد ${d}.`],
    en: ['Reminder: monthly report', `The ${mName(m, l)} report is not submitted yet. Deadline ${d}.`],
    fr: ['Rappel : rapport mensuel', `Le rapport de ${mName(m, l)} n'est pas encore envoyé. Date limite ${d}.`]}[l]),
  late: (l, m) => ({ar: ['التقرير متأخر', `انتهى موعد رفع تقرير ${mName(m, l)}. ارفعه اليوم من فضلك.`],
    en: ['Report overdue', `The deadline for the ${mName(m, l)} report has passed. Please submit it today.`],
    fr: ['Rapport en retard', `La date limite du rapport de ${mName(m, l)} est passée. Merci de l'envoyer aujourd'hui.`]}[l]),
  ret: (l, m, n) => ({ar: ['أُعيد التقرير للتعديل', `تقرير ${mName(m, l)}: ${n}`], en: ['Report returned', `${mName(m, l)} report: ${n}`], fr: ['Rapport renvoyé', `Rapport de ${mName(m, l)} : ${n}`]}[l]),
  ap: (l, m) => ({ar: ['اعتُمد التقرير ✓', `اعتُمد تقرير ${mName(m, l)}. جزاكم الله خيراً.`], en: ['Report approved ✓', `The ${mName(m, l)} report is approved. May Allah reward you.`], fr: ['Rapport approuvé ✓', `Le rapport de ${mName(m, l)} est approuvé. Qu'Allah vous récompense.`]}[l]),
  sub: (l, c, m) => ({ar: ['تقرير بانتظار اعتمادك', `${cName(c, l)} — ${mName(m, l)}`], en: ['Report awaiting your approval', `${cName(c, l)} — ${mName(m, l)}`], fr: ['Rapport à approuver', `${cName(c, l)} — ${mName(m, l)}`]}[l]),
  actp: (l, n, who) => ({ar: ['نشاط بانتظار اعتمادك', n > 1 ? `${n} أنشطة جديدة من المتطوعين` : `نشاط جديد من ${who}`], en: ['Activity awaiting approval', n > 1 ? `${n} new activities from volunteers` : `New activity from ${who}`], fr: ['Activité à approuver', n > 1 ? `${n} nouvelles activités des bénévoles` : `Nouvelle activité de ${who}`]}[l]),
  apa: (l, n) => ({ar: ['اعتُمد نشاطك ✓', n > 1 ? `اعتمد الرائد ${n} من أنشطتك. جزاك الله خيراً.` : 'اعتمد الرائد نشاطك. جزاك الله خيراً.'], en: ['Activity approved ✓', n > 1 ? `The pioneer approved ${n} of your activities. May Allah reward you.` : 'The pioneer approved your activity. May Allah reward you.'], fr: ['Activité approuvée ✓', n > 1 ? `Le pionnier a approuvé ${n} de vos activités. Qu'Allah vous récompense.` : "Le pionnier a approuvé votre activité. Qu'Allah vous récompense."]}[l]),
  fund: (l, amt) => ({ar: ['قسط مالي في الطريق إليك', `أرسلت المؤسسة ${amt}. أكّد استلامه في «المالية» حين يصلك.`], en: ['Installment on its way', `The foundation sent ${amt}. Confirm receipt in “Finance” when it arrives.`], fr: ['Versement en route', `La fondation a envoyé ${amt}. Confirmez la réception dans « Finances ».`]}[l]),
  fq: (l, q) => ({ar: ['استفسار عن مصروف', q], en: ['Query about an expense', q], fr: ['Question sur une dépense', q]}[l]),
  fqa: (l, c, a) => ({ar: [`رد على استفسار مالي — ${cName(c, l)}`, a], en: [`Reply to a finance query — ${cName(c, l)}`, a], fr: [`Réponse à une question financière — ${cName(c, l)}`, a]}[l]),
  bud: (l, c, p) => ({ar: [`الميزانية: ${cName(c, l)}`, `صُرف ${p}% من ميزانية السنة.`], en: [`Budget: ${cName(c, l)}`, `${p}% of the year’s budget has been spent.`], fr: [`Budget : ${cName(c, l)}`, `${p}% du budget annuel dépensé.`]}[l]),
  bk: l => ({ar: ['النسخة الاحتياطية الأسبوعية', 'افتح «الإدارة» واضغط «نسخة احتياطية كاملة»، واحفظ الملف في مكان آمن.'], en: ['Weekly backup', 'Open “Admin”, tap “Full backup” and keep the file somewhere safe.'], fr: ['Sauvegarde hebdomadaire', 'Ouvrez « Gestion », touchez « Sauvegarde complète » et conservez le fichier.']}[l]),
  lateGS: (l, m, cs) => ({ar: ['دول لم ترفع تقريرها', `${mName(m, l)}: ${cs.map(c => cName(c, l)).join('، ')}`], en: ['Countries without a report', `${mName(m, l)}: ${cs.map(c => cName(c, l)).join(', ')}`], fr: ['Pays sans rapport', `${mName(m, l)} : ${cs.map(c => cName(c, l)).join(', ')}`]}[l])
};

(async () => {
  const [us, cs, rs, ts, ss, ns] = await Promise.all([db.collection('rw_users').get(), db.collection('rw_countries').get(), db.collection('rw_reports').get(),
    db.collection('rw_tokens').get(), db.collection('rw_settings').doc('main').get(), db.collection('rw_notif').where('at', '>=', addM(today.slice(0, 7), -3)).get()]);
  // كلمات مرور جديدة لحسابات الهاتف: تُطبَّق ثم تُحذف فوراً
  try { const pr = await db.collection('rw_pwreset').get();
    for (const d of pr.docs) { try { const u = await app.auth().getUserByEmail(d.id); await app.auth().updateUser(u.uid, {password: d.data().pw}); console.log('pw reset ✓'); }
      catch (e) { console.error('pw reset:', e.code || e.message); } await d.ref.delete(); } }
  catch (e) { console.error('pwreset:', e.message); }
  // أسعار التحويل مقابل الدولار، مرة في اليوم (لتطبيق المالية)
  try { const fx = await db.collection('rw_settings').doc('fx').get();
    if (!fx.exists || fx.data().d !== today) { const r = await (await fetch('https://open.er-api.com/v6/latest/USD')).json();
      if (r && r.result === 'success' && r.rates) { await db.collection('rw_settings').doc('fx').set({d: today, r: r.rates, src: 'open.er-api.com'}); console.log('fx updated', Object.keys(r.rates).length); } } }
  catch (e) { console.error('fx:', e.message); }
  const AA = (await db.collection('rw_acts').where('m', '>=', addM(today.slice(0, 7), -1)).get()).docs.map(d => Object.assign({id: d.id}, d.data())).filter(a => a.st === 'approved');
  const AP = (await db.collection('rw_acts').where('st', '==', 'pending').get()).docs.map(d => Object.assign({id: d.id}, d.data()));
  const U = {}; us.forEach(d => U[d.id] = d.data());
  const C = []; cs.forEach(d => { CD[d.id] = d.data(); if (d.data().on !== false) C.push(d.id); });
  const R = {}; rs.forEach(d => R[d.id] = d.data());
  const T = {}; ts.forEach(d => { const x = d.data(); (T[x.email] = T[x.email] || []).push({tk: d.id, lang: LI[x.lang] != null ? x.lang : 'ar'}); });
  const due = (ss.exists && ss.data().due) || 5, sent = new Set(ns.docs.map(d => d.id));
  const gss = Object.keys(U).filter(e => U[e].role === 'gs').concat(OWNER);
  const cls = c => Object.keys(U).filter(e => U[e].role === 'cl' && U[e].c === c);
  const out = [], marks = new Set();
  const push = (to, key, fn) => { if (sent.has(key) || marks.has(key)) return; marks.add(key); out.push({to, fn}); };

  // 1) تذكير الرائد قبل آخر موعد بيومين، ويوم الموعد، ثم بعده إن تأخر
  const pm = addM(today.slice(0, 7), -1), dueC = c => CD[c].due || due, dueD = c => `${today.slice(0, 7)}-${String(dueC(c)).padStart(2, '0')}`;
  C.forEach(c => { const r = R[`${c}_${pm}`], st = r ? (r.st || 'draft') : 'none', due = dueC(c);
    if (['submitted', 'approved'].includes(st)) return;
    const when = day === due - 2 ? 'b2' : day === due ? 'd0' : day === due + 1 ? 'late' : null; if (!when) return;
    cls(c).forEach(u => push(u, `due_${c}_${pm}_${when}_${u}`, l => when === 'late' ? MSG.late(l, pm) : MSG.due(l, pm, dueD(c))));
  });
  // 2) إعادة التقرير أو اعتماده → الرائد
  Object.entries(R).forEach(([id, r]) => {
    if (r.st === 'returned' && r.rev) cls(r.c).forEach(u => push(u, `ret_${id}_${r.rev}_${u}`, l => MSG.ret(l, r.m, String(r.note || '').slice(0, 140))));
    if (r.st === 'approved' && r.rev && r.rev.slice(0, 10) >= addM(today.slice(0, 7), -1) + '-01') cls(r.c).forEach(u => push(u, `ap_${id}_${r.rev}_${u}`, l => MSG.ap(l, r.m)));
    // 3) تقرير مرفوع → المشرف العام
    if (r.st === 'submitted' && r.sub) gss.forEach(g => push(g, `sub_${id}_${r.sub}_${g}`, l => MSG.sub(l, r.c, r.m)));
  });
  // 4) قائمة الدول المتأخرة للمشرف العام، مرة بعد آخر موعد
  { const late = C.filter(c => day > dueC(c) && !['submitted', 'approved'].includes((R[`${c}_${pm}`] || {}).st));
    if (late.length) gss.forEach(g => push(g, `lategs_${pm}_${late.join("")}_${g}`, l => MSG.lateGS(l, pm, late))); }

  // 5) أنشطة المتطوعين الجديدة → رائد الدولة
  C.forEach(c => { const l = AP.filter(a => a.c === c && !sent.has(`actp_${a.id}`)); if (!l.length) return;
    l.forEach(a => marks.add(`actp_${a.id}`)); cls(c).forEach(u => out.push({to: u, fn: lg => MSG.actp(lg, l.length, l[0].byName || '')})); });

  // 7) المالية: قسط أُرسل → الرائد، استفسار → الرائد، رد → المشرف، بلوغ 80% و100% من الميزانية → المشرف
  const [FS, FDS] = await Promise.all([db.collection('rw_fin').where('m', '>=', addM(today.slice(0, 7), -13)).get(), db.collection('rw_fund').get()]);
  FDS.forEach(d => { const x = d.data(); if (!(+x.ramt > 0) && x.d >= addM(today.slice(0, 7), -2)) cls(x.c).forEach(u => push(u, `fund_${d.id}_${u}`, l => MSG.fund(l, `${Number(x.amt).toLocaleString('en-US')} ${x.cur}`))); });
  const yr = today.slice(0, 4), spentY = {};
  FS.forEach(d => { const x = d.data(); if (x.del) return;
    if (x.q && !x.qa && x.qat) cls(x.c).forEach(u => push(u, `fq_${d.id}_${x.qat}_${u}`, l => MSG.fq(l, String(x.q).slice(0, 140))));
    if (x.q && x.qa && x.qaat) gss.forEach(g => push(g, `fqa_${d.id}_${x.qaat}_${g}`, l => MSG.fqa(l, x.c, String(x.qa).slice(0, 140))));
    if (x.m.startsWith(yr)) spentY[x.c] = (spentY[x.c] || 0) + (+x.usd || 0); });
  Object.entries(spentY).forEach(([c, v]) => { const b = +((CD[c] && CD[c].bud) || {})[yr] || 0; if (!b) return; const p = Math.round(v / b * 100);
    [80, 100].forEach(th => { if (p >= th) gss.forEach(g => push(g, `bud${th}_${c}_${yr}_${g}`, l => MSG.bud(l, c, p))); }); });

  // 8) تذكير أسبوعي بالنسخة الاحتياطية (كل جمعة) → المشرف العام والمطوّر
  if (new Date().getUTCDay() === 5) gss.forEach(g => push(g, `bk_${today}_${g}`, l => MSG.bk(l)));

  // 6) نشاط المتطوع اعتُمد → المتطوع
  const byVol = {};
  AA.forEach(a => { if (U[a.by] && U[a.by].role === 'vol' && !sent.has(`apa_${a.id}`)) { marks.add(`apa_${a.id}`); (byVol[a.by] = byVol[a.by] || []).push(a); } });
  Object.entries(byVol).forEach(([v, l]) => out.push({to: v, fn: lg => MSG.apa(lg, l.length)}));

  // الإرسال بلغة كل جهاز
  let ok = 0; const bad = [];
  for (const o of out) for (const {tk, lang} of (T[o.to] || [])) {
    const [title, body] = o.fn(lang);
    try { await app.messaging().send({token: tk, data: {title, body, link: LINK}, webpush: {headers: {Urgency: 'high', TTL: '86400'}}}); ok++; }
    catch (x) { if (/registration-token-not-registered|invalid-registration-token|invalid-argument/.test(x.code || '')) bad.push(tk); }
  }
  const b = db.batch(); [...marks].slice(0, 450).forEach(k => b.set(db.collection('rw_notif').doc(k), {at: today})); bad.forEach(t => b.delete(db.collection('rw_tokens').doc(t)));
  await b.commit();
  console.log(`رواد إفريقيا — messages: ${out.length}, delivered: ${ok}, removed tokens: ${bad.length}`);
})().catch(e => { console.error('رواد إفريقيا:', e.message); process.exit(0); });
