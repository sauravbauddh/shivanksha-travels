import { expect, test } from '@playwright/test';
import { canonical, hi, STATIC_PAGES } from './routes';

const NOINDEX = ['/privacy', '/terms', '/refund']; // draft text until confirmed (content/policies.ts)

for (const path of STATIC_PAGES) {
  for (const lang of ['hi', 'en'] as const) {
    const url = lang === 'en' ? path : hi(path);

    test(`${url} renders, has correct SEO tags and no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

      const res = await page.goto(url, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), 'status').toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);

      // Exactly one H1, a real title and description.
      await expect(page.locator('h1')).toHaveCount(1);
      const title = await page.title();
      expect(title.length, 'title length').toBeGreaterThan(10);
      expect(title.length, 'title length').toBeLessThan(110);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc?.length ?? 0, 'meta description length').toBeGreaterThan(40);

      // Canonical + hreflang pairs.
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical(path, lang));
      await expect(page.locator('link[hreflang="hi-IN"]')).toHaveAttribute('href', canonical(path, 'hi'));
      await expect(page.locator('link[hreflang="en-IN"]')).toHaveAttribute('href', canonical(path, 'en'));

      const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
      if (NOINDEX.includes(path)) expect(robots).toContain('noindex');
      else expect(robots).not.toContain('noindex');

      // Structured data must be valid JSON.
      for (const ld of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(() => JSON.parse(ld)).not.toThrow();
      }

      // Every image has an alt attribute (empty is fine for decoration).
      const noAlt = await page.locator('img:not([alt])').count();
      expect(noAlt, 'images without alt').toBe(0);

      // No photo spills out of its frame (e.g. a full-width photo covering the hero).
      const spills = await page.evaluate(() =>
        [...document.querySelectorAll('main img')].flatMap((img) => {
          const r = img.getBoundingClientRect();
          const p = img.parentElement!.getBoundingClientRect();
          return r.width > p.width + 2 || r.height > p.height + 2 ? [`${img.getAttribute('src')?.slice(0, 60)} ${Math.round(r.width)}x${Math.round(r.height)} in ${Math.round(p.width)}x${Math.round(p.height)}`] : [];
        })
      );
      expect(spills, 'images larger than their frame').toEqual([]);

      // The round logo stays round (not squeezed into an oval).
      for (const box of await page.locator('.brand img').evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => [r.width, r.height]))) {
        expect(Math.abs(box[0] - box[1]), `logo ${box[0]}x${box[1]} must be square`).toBeLessThanOrEqual(1);
      }

      // Nothing sticks out sideways on phones or desktops.
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(1);

      // WhatsApp and call buttons are always reachable.
      expect(await page.locator('a[href^="https://wa.me/"]').count()).toBeGreaterThan(0);
      expect(await page.locator('a[href^="tel:"]').count()).toBeGreaterThan(0);

      expect(errors, 'browser errors').toEqual([]);
    });
  }
}

test('unknown pages give a styled 404 in the right language', async ({ page }) => {
  let res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1 span:visible')).toHaveText('This page was not found');
  res = await page.goto('/hi/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1 span:visible')).toHaveText('यह पेज नहीं मिला');
  res = await page.goto('/destinations/not-a-place');
  expect(res?.status()).toBe(404);
});

test('/en/... (the old English address) redirects to the root so each page has one URL', async ({ request }) => {
  const res = await request.get('/en/packages', { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers()['location']).toMatch(/\/packages$/);
});

test('old URLs redirect to their new pages', async ({ request }) => {
  for (const [from, to] of [
    ['/destinations/char-dham', '/packages?type=chardham'],
    ['/package-demo', '/packages'],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect([301, 308]).toContain(res.status());
    expect(res.headers()['location']).toContain(to);
  }
});

test('sitemap and robots are valid', async ({ request }) => {
  const sm = await (await request.get('/sitemap.xml')).text();
  expect(sm).toContain('<urlset');
  for (const p of ['/packages', '/destinations/kedarnath', '/hi/gallery']) expect(sm).toContain(`https://www.shivankshatravels.in${p}<`);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://www.shivankshatravels.in/sitemap.xml');
});

test('no internal link is broken', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of ['/', '/hi', '/packages', '/destinations', '/gallery']) {
    await page.goto(p, { waitUntil: 'domcontentloaded' });
    for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      seen.add(href.split('#')[0]);
    }
  }
  const broken: string[] = [];
  for (const href of seen) {
    const res = await request.get(href);
    if (res.status() >= 400) broken.push(`${href} → ${res.status()}`);
  }
  expect(broken).toEqual([]);
});

// Covers every package page from Sanity too (CI builds with the real Sanity project).
test('every page in the sitemap loads with one H1 and a self canonical', async ({ page, request }) => {
  test.setTimeout(180_000);
  const xml = await (await request.get('/sitemap.xml')).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(urls.length).toBeGreaterThan(20);
  const bad: string[] = [];
  for (const path of urls) {
    const res = await page.goto(path, { waitUntil: 'domcontentloaded' });
    const h1 = await page.locator('h1').count();
    const can = await page.locator('link[rel="canonical"]').getAttribute('href');
    const want = 'https://www.shivankshatravels.in' + (path === '/' ? '' : path);
    if (res?.status() !== 200 || h1 !== 1 || can !== want) bad.push(`${path}: status ${res?.status()}, h1 ${h1}, canonical ${can}`);
  }
  expect(bad).toEqual([]);
});

test('no broken photos on the main pages', async ({ page, request }) => {
  test.setTimeout(300_000);
  const xml = await (await request.get('/sitemap.xml')).text();
  const pkg = [...xml.matchAll(/<loc>[^<]*?(\/packages\/[^<]+)<\/loc>/g)].map((m) => m[1]).find((p) => !p.startsWith('/hi'));
  for (const path of ['/', '/packages', '/gallery', '/destinations/kedarnath', ...(pkg ? [pkg] : [])]) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    // Bring lazy photos into view, then wait for them.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    // Wait until every photo has finished (loaded or failed); photos are resized on first request.
    await page.waitForFunction(() => [...document.querySelectorAll('main img')].every((i) => (i as HTMLImageElement).complete), null, { timeout: 90_000 });
    const broken = await page.evaluate(() =>
      [...document.querySelectorAll('main img')].filter((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth === 0).map((i) => i.getAttribute('src'))
    );
    expect(broken, `broken photos on ${path}`).toEqual([]);
  }
});
