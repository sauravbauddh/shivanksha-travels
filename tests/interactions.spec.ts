import { expect, test } from '@playwright/test';

test('phone menu opens and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu button is only shown on phones');
  await page.goto('/');
  const burger = page.locator('.burger');
  await burger.click();
  await expect(burger).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(burger).toHaveAttribute('aria-expanded', 'false');
});

test('language switch keeps the same page', async ({ page }) => {
  await page.goto('/destinations/kedarnath');
  await page.locator('a[hreflang="en"]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/destinations\/kedarnath$/);
});

test('gallery viewer opens, steps and closes with the keyboard', async ({ page }) => {
  await page.goto('/gallery');
  await page.locator('.ggrid button').first().click();
  const viewer = page.locator('#lb');
  await expect(viewer).toHaveAttribute('data-open', 'true');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(viewer).not.toHaveAttribute('data-open', 'true');
});

test('destination filter chips hide other categories', async ({ page }) => {
  await page.goto('/destinations');
  await page.getByRole('button', { name: 'हिमाचल' }).click();
  await expect(page.locator('.dcard:visible')).toHaveCount(1);
  await page.getByRole('button', { name: 'सभी' }).click();
  expect(await page.locator('.dcard:visible').count()).toBeGreaterThan(5);
});

test('contact form opens WhatsApp with the message filled in', async ({ page, context }) => {
  await context.route('https://wa.me/**', (r) => r.fulfill({ body: 'ok' })); // never contact WhatsApp from tests
  await page.goto('/en/contact');
  await page.getByLabel('Your name').fill('Test Yatri');
  const popup = context.waitForEvent('page');
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click();
  const wa = await popup;
  expect(decodeURIComponent(wa.url())).toContain('Test Yatri');
});
