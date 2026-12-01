import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const projects = JSON.parse(readFileSync(new URL('../data/projects.json', import.meta.url), 'utf8'));

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`portfolio fits ${width}px and has accessible content`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('h1')).toContainText('Curiosity,');
    await expect(page.locator('.project')).toHaveCount(projects.length);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('.identity-card img').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('img').evaluateAll((images) => images.every((image) => image.complete && image.naturalWidth > 0))).toBe(true);
    await page.evaluate(() => scrollTo({top: 0, behavior: 'instant'}));
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']} })).violations.map(({id, nodes}) => ({id, targets: nodes.map((node) => node.target)})));
    expect(violations).toEqual([]);
    expect(errors).toEqual([]);
    if (width === 1440 || width === 375) await page.screenshot({ path: `test-results/portfolio-${width}.png`, fullPage: true, animations: 'disabled' });
  });
}

test('all pinned cards link to the real repositories in pin order', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('.project-link').evaluateAll((links) => links.map((link) => link.href))).toEqual(projects.map((project) => project.url));
  for (const project of projects) await expect(page.locator('.projects-grid')).toContainText(project.description);
});

test('signal explorer works with the keyboard', async ({ page }) => {
  await page.goto('/');
  const graph = page.getByRole('img', {name: /wave at/});
  const sine = page.getByRole('radio', { name: 'Sine', exact: true });
  await sine.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Square', exact: true })).toBeChecked();
  await expect(graph).toHaveAccessibleName(/Square wave at 2.0 hertz/);
  await page.keyboard.press('ArrowRight');
  await expect(graph).toHaveAccessibleName(/Triangle wave at 2.0 hertz/);
  const range = page.getByRole('slider', {name: /Frequency/});
  await range.focus();
  await page.keyboard.press('End');
  await expect(range).toHaveValue('5');
  await expect(page.locator('#frequency-display')).toHaveText('5.0 Hz');
  await expect(graph).toHaveAccessibleName(/Triangle wave at 5.0 hertz/);
  await page.keyboard.press('Home');
  await expect(page.locator('#frequency-display')).toHaveText('1.0 Hz');
});

test('skip link and section navigation work', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', {name: 'Skip to content'})).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  await page.getByRole('link', {name: 'Explore my work'}).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('.nav-links a[href="#work"]')).toHaveAttribute('aria-current', 'location');
});

test('reduced motion disables spatial animations', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/');
  expect(await page.locator('.hero-copy').evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
});

test('the biography and pinned work remain available without JavaScript', async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled: false});
  const page = await context.newPage();
  await page.goto(process.env.TEST_BASE_URL || 'http://127.0.0.1:4173');
  await expect(page.locator('.project')).toHaveCount(projects.length);
  await expect(page.locator('#about')).toContainText('Manuel David P. Delos Santos');
  await expect(page.locator('.lab-controls')).toBeHidden();
  await expect(page.getByRole('link', {name: 'Say hello on Facebook'})).toHaveAttribute('href', 'https://www.facebook.com/kasr.kin.2025/');
  await context.close();
});
