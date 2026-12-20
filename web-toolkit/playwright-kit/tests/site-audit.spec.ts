import { test, expect, Page } from '@playwright/test';
import fs from 'node:fs';

// Pages to audit. Override with PAGES="/,/work,/contact".
const PAGES = (process.env.PAGES || '/').split(',');

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', m => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('response', r => r.status() >= 400 && errors.push(`http ${r.status()}: ${r.url()}`));
  page.on('requestfailed', r => errors.push(`failed: ${r.url()} ${r.failure()?.errorText}`));
  return errors;
}

for (const path of PAGES) {
  test(`audit ${path}`, async ({ page }, info) => {
    const errors = await collectErrors(page);
    const t0 = Date.now();
    await page.goto(path, { waitUntil: 'networkidle' });
    const loadMs = Date.now() - t0;

    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const vw = window.innerWidth;
      const overflowing = [...document.querySelectorAll('body *')]
        .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1; })
        .slice(0, 10).map(el => `${el.tagName.toLowerCase()}.${(el as HTMLElement).className}`.slice(0, 80));
      const smallTargets = [...document.querySelectorAll('a,button,input,select,textarea,[role=button]')]
        .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24); })
        .slice(0, 10).map(el => (el.textContent || el.tagName).trim().slice(0, 40));
      const imgsNoAlt = [...document.querySelectorAll('img:not([alt])')].length;
      const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => h.tagName);
      return {
        domContentLoaded: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd),
        docScrollOverflow: document.documentElement.scrollWidth - vw, overflowing, smallTargets, imgsNoAlt,
        h1Count: headings.filter(h => h === 'H1').length, title: document.title,
      };
    });

    const name = `${info.project.name}${path.replace(/\W+/g, '_')}`;
    fs.mkdirSync('shots', { recursive: true });
    await page.screenshot({ path: `shots/${name}.png`, fullPage: true });
    fs.writeFileSync(`shots/${name}.json`, JSON.stringify({ path, loadMs, ...metrics, errors }, null, 2));

    // Every internal link resolves.
    const links = await page.$$eval('a[href]', as => [...new Set(as.map(a => (a as HTMLAnchorElement).href))]);
    const origin = new URL(page.url()).origin;
    for (const href of links.filter(h => h.startsWith(origin) && !h.includes('#'))) {
      const r = await page.request.get(href);
      expect.soft(r.status(), `link ${href}`).toBeLessThan(400);
    }

    expect.soft(metrics.docScrollOverflow, `horizontal overflow: ${metrics.overflowing.join(', ')}`).toBeLessThanOrEqual(0);
    expect.soft(metrics.h1Count, 'exactly one h1').toBe(1);
    expect.soft(metrics.imgsNoAlt, 'images without alt').toBe(0);
    expect.soft(metrics.title.length, 'has <title>').toBeGreaterThan(0);
    expect.soft(errors, 'console / network errors').toEqual([]);
    if (metrics.smallTargets.length) console.warn(`[${name}] small tap targets: ${metrics.smallTargets.join(' | ')}`);
  });
}

test('keyboard focus is visible', async ({ page }) => {
  await page.goto(PAGES[0]);
  await page.keyboard.press('Tab');
  const outline = await page.evaluate(() => {
    const el = document.activeElement as HTMLElement; if (!el || el === document.body) return 'none';
    const s = getComputedStyle(el); return `${s.outlineStyle} ${s.outlineWidth} ${s.boxShadow}`;
  });
  expect(outline, 'focused element shows a ring').not.toMatch(/^none 0px none$/);
});

test('reduced motion is respected', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(process.env.BASE_URL ? new URL(PAGES[0], process.env.BASE_URL).href : `http://localhost:4173${PAGES[0]}`);
  const longAnims = await page.evaluate(() => document.getAnimations().filter(a => {
    const t = (a.effect as KeyframeEffect)?.getTiming(); return t && Number(t.duration) > 300 && t.iterations === Infinity;
  }).length);
  expect(longAnims, 'infinite animations under reduced motion').toBe(0);
  await ctx.close();
});
