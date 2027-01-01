// يضيف رابط التطبيق إلى النطاقات المسموح لها بالدخول بحساب Google
const {GoogleAuth} = require('google-auth-library');
(async () => {
  const dom = process.argv[2], P = 'ihtisab-mali';
  const c = await new GoogleAuth({scopes: ['https://www.googleapis.com/auth/cloud-platform']}).getClient();
  const url = `https://identitytoolkit.googleapis.com/admin/v2/projects/${P}/config`, h = {'x-goog-user-project': P};
  const r = await c.request({url, headers: h});
  const ds = r.data.authorizedDomains || [];
  console.log('النطاقات الحالية:', ds.join(', '));
  if (ds.includes(dom)) return console.log('موجود ✓');
  await c.request({url: url + '?updateMask=authorizedDomains', method: 'PATCH', headers: h, data: {authorizedDomains: ds.concat(dom)}});
  console.log('أُضيف ✓', dom);
})().catch(e => { console.error('تعذّرت الإضافة:', e.response ? JSON.stringify(e.response.data) : e.message); process.exit(0); });
