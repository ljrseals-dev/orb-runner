const { test, expect } = require('@playwright/test');

test('loads and starts', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__game);
  await page.click('#go');
  expect(await page.evaluate(() => window.__game.playing)).toBe(true);
});

test('ball moves with keyboard input', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__game);
  await page.click('#go');
  const z0 = await page.evaluate(() => window.__game.pos.z);
  await page.keyboard.down('KeyW');
  await page.waitForTimeout(500);
  await page.keyboard.up('KeyW');
  expect(await page.evaluate(() => window.__game.pos.z)).toBeLessThan(z0 - 0.5);
});

test('jump leaves the ground', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__game);
  await page.click('#go');
  await page.waitForTimeout(800);
  const y0 = await page.evaluate(() => window.__game.pos.y);
  await page.keyboard.press('Space');
  await page.waitForTimeout(200);
  expect(await page.evaluate(() => window.__game.pos.y)).toBeGreaterThan(y0 + 0.3);
});
