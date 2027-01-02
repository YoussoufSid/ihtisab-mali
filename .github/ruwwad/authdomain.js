// إعداد الدخول لتطبيق «رواد إفريقيا»: النطاق المسموح، وتفعيل الدخول بالبريد وكلمة المرور، ولغة رسائل البريد
const {GoogleAuth} = require('google-auth-library');
(async () => {
  const dom = process.argv[2], P = 'ihtisab-mali';
  const c = await new GoogleAuth({scopes: ['https://www.googleapis.com/auth/cloud-platform']}).getClient();
  const url = `https://identitytoolkit.googleapis.com/admin/v2/projects/${P}/config`, h = {'x-goog-user-project': P};
  const r = (await c.request({url, headers: h})).data;
  const ds = r.authorizedDomains || [];
  if (!ds.includes(dom)) { await c.request({url: url + '?updateMask=authorizedDomains', method: 'PATCH', headers: h, data: {authorizedDomains: ds.concat(dom)}}); console.log('أُضيف النطاق ✓', dom); }
  else console.log('النطاق موجود ✓');
  const em = (r.signIn || {}).email || {};
  if (!em.enabled || !em.passwordRequired) {
    await c.request({url: url + '?updateMask=signIn.email.enabled,signIn.email.passwordRequired', method: 'PATCH', headers: h, data: {signIn: {email: {enabled: true, passwordRequired: true}}}});
    console.log('فُعّل الدخول بالبريد وكلمة المرور ✓');
  } else console.log('الدخول بالبريد مفعّل ✓');
  if (((r.notification || {}).defaultLocale) !== 'ar') {
    try { await c.request({url: url + '?updateMask=notification.defaultLocale', method: 'PATCH', headers: h, data: {notification: {defaultLocale: 'ar'}}}); console.log('لغة الرسائل: العربية ✓'); }
    catch (e) { console.log('لغة الرسائل لم تُضبط:', e.response ? JSON.stringify(e.response.data).slice(0, 200) : e.message); }
  }
})().catch(e => { console.error('تعذّر الإعداد:', e.response ? JSON.stringify(e.response.data) : e.message); process.exit(0); });
