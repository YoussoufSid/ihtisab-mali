// إشعارات «متابعة أعمال الاحتساب» — تعمل عبر GitHub Actions وترسل عبر Firebase Cloud Messaging
const admin = require('firebase-admin');
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.SA)) });
const db = admin.firestore();
const APP = 'https://youssoufsid.github.io/ihtisab-mali/';
const OWNER = 'sidibey487@gmail.com';
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const TN = {lec:'محاضرة', sem:'ندوة', wom:'لقاء الحسبة النسائية', crs:'دورة تدريبية', uni:'حصة جامعة التعاون', read:'كتاب مقروء', camp:'حملة احتسابية', adv:'نصيحة مباشرة', field:'نزول ميداني', rep:'بلاغ', radio:'برنامج إذاعي', rebro:'إعادة بث', leaf:'مطوية', post:'منشور', art:'مقال', media:'مادة صوتية أو مرئية', vis:'زيارة شخصية', off:'تواصل مع جهة', part:'شراكة', khut:'خطبة جمعة', less:'درس علمي', vmeet:'لقاء المتطوعين', admin:'اجتماع إداري', newm:'أعضاء جدد', recr:'مستقطبون', exp:'مصروف إداري'};
const today = new Date().toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const days = (a, b) => Math.round((new Date(a + 'T12:00:00Z') - new Date(b + 'T12:00:00Z')) / 864e5);
const fmtD = d => `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]}`;
const mName = m => MONTHS[+m.slice(5) - 1] + ' ' + m.slice(0, 4);
const prevM = m => { const y = +m.slice(0, 4), mo = +m.slice(5); return mo === 1 ? `${y - 1}-12` : `${y}-${String(mo - 1).padStart(2, '0')}`; };
const st = e => e.st || 'approved';

(async () => {
  const [us, es, ms, ts, cs, ns] = await Promise.all(['users', 'entries', 'months', 'tokens', 'contacts'].map(c => db.collection(c).get())
    .concat(db.collection('notif').where('at', '>=', addDays(today, -90)).get()));
  const U = {}; us.forEach(d => U[d.id] = d.data()); U[OWNER] = Object.assign({role: 'admin'}, U[OWNER] || {});
  const fins = Object.keys(U).filter(e => ['admin', 'leader'].includes(U[e].role));
  const admins = Object.keys(U).filter(e => U[e].role === 'admin');
  const T = {}; ts.forEach(d => { const e = d.data().email; (T[e] = T[e] || []).push(d.id); });
  const sent = new Set(ns.docs.map(d => d.id));
  const E = es.docs.map(d => d.data()), M = {}; ms.forEach(d => M[d.id] = d.data());
  const msgs = [], marks = new Set();
  const push = (to, title, body, keys) => { if (keys.every(k => sent.has(k))) return; msgs.push({to, title, body}); keys.forEach(k => marks.add(k)); };
  const name = e => `${TN[e.k] || e.k}${e.t ? ': ' + e.t : ''}`;

  // 1) أنشطة جديدة بانتظار الاعتماد
  const newp = E.filter(e => st(e) === 'pending' && e.k !== 'exp' && !sent.has('newp_' + e.id));
  if (newp.length) fins.forEach(f => push(f, 'بانتظار اعتمادك', newp.length === 1 ? name(newp[0]) + ' — ' + fmtD(newp[0].d) : `${newp.length} أنشطة جديدة بانتظار الاعتماد`, newp.map(e => 'newp_' + e.id)));
  // 2) أنشطة مردودة
  E.filter(e => st(e) === 'rejected' && e.by_user && !sent.has('rej_' + e.id)).forEach(e => push(e.by_user, 'رُدّ نشاط سجّلته', `${name(e)} — السبب: ${e.rj || ''}`, ['rej_' + e.id]));
  // 3) تذكير المكلَّفين بمواعيدهم (قبل يومين، وقبل يوم، ويوم الموعد)
  Object.values(M).forEach(mo => Object.entries(mo.prep || {}).forEach(([pid, pr]) => {
    if (!pr.who || !pr.d) return; const left = days(pr.d, today); if (left < 0 || left > 2) return;
    if (E.some(e => e.pid === pid && st(e) !== 'rejected')) return;
    const b = 'd' + left;
    push(pr.who, left === 0 ? 'موعدك اليوم' : left === 1 ? 'موعدك غداً' : `موعدك بعد ${left} أيام`, `${TN[pr.k] || ''}: ${pr.t || ''}${pr.p ? ' – ' + pr.p : ''} (${fmtD(pr.d)})`, [`asg_${pid}_${b}`]);
  }));
  // 4) التقرير الشهري
  const day = +today.slice(8), pm = prevM(today.slice(0, 7)), pst = (M[pm] || {}).status || 'draft';
  const hasPm = E.some(e => (e.m || String(e.d).slice(0, 7)) === pm);
  if (day <= 6 && hasPm && pst === 'draft') fins.filter(f => U[f].role === 'leader' || f === OWNER).forEach(f => push(f, 'التقرير الشهري', `تقرير ${mName(pm)} لم يُرفع بعد. آخر موعد 5 ${MONTHS[+today.slice(5, 7) - 1]}.`, [`rep_${pm}_${today}_${f}`]));
  if (pst === 'submitted') admins.forEach(a => push(a, 'تقرير بانتظار اعتمادك', `تقرير ${mName(pm)} مرفوع للاعتماد.`, [`repsub_${pm}_${a}`]));
  // 5) المراجعة الشهرية
  const cm = today.slice(0, 7);
  if (day >= 25 && !(M[cm] || {}).review) fins.forEach(f => push(f, 'المراجعة الشهرية', `حان موعد مراجعة أعمال ${mName(cm)} وتجهيز خطة الشهر القادم.`, [`rev_${cm}_${day >= 28 ? 'b' : 'a'}_${f}`]));
  // 6) متابعات الشخصيات والجهات
  cs.forEach(d => { const c = d.data(), n = c.next || {}; if (!n.d || n.done) return; const left = days(n.d, today); if (left > 1) return;
    const to = c.owner ? [c.owner] : fins; to.forEach(t => push(t, left < 0 ? 'متابعة متأخرة' : 'متابعة مستحقة', `${c.name}${n.what ? ' — ' + n.what : ''} (${fmtD(n.d)})`, [`fu_${d.id}_${n.d}_${left < 0 ? 'late' : 'due'}_${t}`])); });

  // 9) خاطرة اليوم — صباحاً، بالاختيار نفسه الذي يعرضه التطبيق
  if (new Date().getUTCHours() < 10) {
    let KHB = []; try { KHB = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '../../khawatir.json'), 'utf8')); } catch (x) {}
    let KHC = []; try { KHC = (await db.collection('kh').get()).docs.map(d => Object.assign({id: d.id}, d.data())); } catch (x) {}
    const dayNo = d => Math.floor(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 864e5);
    const list = KHB.concat(KHC.filter(k => !k.d).sort((a, b) => String(a.at).localeCompare(String(b.at)) || String(a.id).localeCompare(String(b.id))));
    const k = KHC.find(c => c.d === today) || (list.length ? list[dayNo(today) % list.length] : null);
    if (k) { const q = k.q.length > 110 ? k.q.slice(0, 108) + '…' : k.q;
      Object.keys(U).filter(u => U[u].role).forEach(u => push(u, '💡 خاطرة اليوم', `${q} [${k.s}]`, [`kh_${today}_${u}`])); }
  }

  // 8) تقرير منتصف الشهر (يوم 15 و16) من آخر ملخص نشره المشرف أو الرائد
  const dom = +today.slice(8), curM = today.slice(0, 7);
  if (dom === 15 || dom === 16) {
    let mid = null; try { const pd = await db.collection('public').doc('summary').get(); mid = pd.exists ? (JSON.parse(pd.data().json || '{}').mid || null) : null; } catch (x) {}
    if (mid && mid.m === curM && mid.at >= curM + '-14') {
      const body = `من ${mid.pl} موعداً في الخطة: نُفّذ ${mid.done}، تأخر ${mid.late}، بقي ${mid.todo}. الأنشطة المسجلة: ${mid.acts}.` + (mid.late ? ' راجع المتأخر في «مواعيد الخطة».' : '');
      Object.keys(U).filter(u => U[u].role).forEach(u => push(u, `منتصف ${mName(curM)}`, body, [`mid_${curM}_${u}`]));
    } else if (dom === 15) fins.forEach(f => push(f, 'تقرير منتصف الشهر', 'افتح التطبيق ليُحدَّث تقرير منتصف الشهر ويصل إلى الفريق.', [`midask_${curM}_${f}`]));
  }

  // 7) التذكير الأسبوعي والملخص (الخميس، الدفعة المسائية)
  const now = new Date();
  if (now.getUTCDay() === 4 && now.getUTCHours() >= 16) {
    const from = addDays(today, -6), wk = E.filter(e => !e.imp && e.k !== 'exp' && String(e.d) >= from && String(e.d) <= today);
    const did = u => wk.some(e => e.by_user === u || (e.byu || []).includes(u));
    const team = Object.keys(U).filter(u => U[u].role);
    const idle = team.filter(u => !did(u));
    idle.forEach(u => push(u, 'تذكير أسبوعي', 'لم تسجّل نشاطاً هذا الأسبوع. سجّل ما أنجزته ولو قليلاً، فالتسجيل يحفظ العمل ويُظهر أثره.', [`wk_${today}_${u}`]));
    const ap = wk.filter(e => st(e) === 'approved').length, pe = E.filter(e => st(e) === 'pending' && e.k !== 'exp').length;
    const nm = u => (U[u] && U[u].name) || u.split('@')[0];
    const body = `هذا الأسبوع: ${wk.length} نشاطاً (${ap} معتمد). بانتظار الاعتماد الآن: ${pe}.` + (idle.length ? ` لم يسجّل: ${idle.slice(0, 6).map(nm).join('، ')}${idle.length > 6 ? '…' : ''}.` : ' سجّل الجميع ✓');
    fins.forEach(f => push(f, 'ملخص الأسبوع', body, [`wksum_${today}_${f}`]));
  }

  // الإرسال
  let ok = 0, bad = [];
  for (const m of msgs) {
    const tk = T[m.to] || []; if (!tk.length) continue;
    const r = await admin.messaging().sendEachForMulticast({tokens: tk, data: {title: m.title, body: m.body, link: APP}, webpush: {headers: {Urgency: 'high', TTL: '86400'}}});
    r.responses.forEach((x, i) => { if (x.success) ok++; else if (/registration-token-not-registered|invalid-registration-token|invalid-argument/.test(x.error && x.error.code || '')) bad.push(tk[i]); });
  }
  const b = db.batch(); [...marks].slice(0, 450).forEach(k => b.set(db.collection('notif').doc(k), {at: today})); bad.forEach(t => b.delete(db.collection('tokens').doc(t)));
  await b.commit();
  console.log(`messages: ${msgs.length}, delivered: ${ok}, removed tokens: ${bad.length}`);
})().catch(e => { console.error(e.message); process.exit(1); });
