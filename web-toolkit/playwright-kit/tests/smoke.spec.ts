import { test, expect } from '@playwright/test';
test('renders, no console errors, no horizontal overflow, interactions work', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', e => errors.push(String(e)));
  const t0 = Date.now();
  await page.goto('/', { waitUntil: 'networkidle' });
  const loadMs = Date.now() - t0;
  await expect(page.locator('h1')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow, 'horizontal overflow px').toBeLessThanOrEqual(0);
  await page.screenshot({ path: `shots/${info.project.name}.png`, fullPage: true });
  await page.click('#m'); await expect(page.locator('#m')).toHaveAttribute('aria-expanded', 'true');
  await page.fill('input[type=email]', 'a@b.co'); await page.click('form button'); await expect(page.locator('#ok')).toBeVisible();
  console.log(`${info.project.name}: load ${loadMs}ms, viewport ${JSON.stringify(page.viewportSize())}`);
  expect(errors).toEqual([]);
});
