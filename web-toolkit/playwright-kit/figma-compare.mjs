import { chromium } from '/home/user/webtest/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const errs = [];
for (const [n, w, h] of [['desktop',1440,789],['tablet',834,1112],['mobile',390,844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto('file:///home/user/figtest/site/' + (process.env.PAGE||'index.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status==='loaded').map(f => f.family));
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await p.screenshot({ path: `/home/user/figtest/${n}.png`, fullPage: true });
  console.log(n, 'overflow', ov, 'fonts', [...new Set(fonts)].join(','));
}
console.log('errors', errs);
await b.close();
