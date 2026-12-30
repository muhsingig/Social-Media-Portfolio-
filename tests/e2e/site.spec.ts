import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { brands, chatter, messages, person, situations, wall } from '../../src/content/site.ts';

const watch = (page: Page) => {
  const bad: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') bad.push(m.text()); });
  page.on('pageerror', (e) => bad.push(String(e)));
  page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`); });
  return bad;
};
const pages = ['/', '/quick', ...brands.map((b) => `/voice/${b.slug}`)];

for (const path of pages) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const bad = watch(page);
    await page.goto(path);
    await page.evaluate(async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(await page.locator('h1').count()).toBe(1);
    const ids = await page.evaluate(() => { const all = [...document.querySelectorAll('[id]')].map((e) => e.id); return all.filter((x, i) => all.indexOf(x) !== i); });
    expect(ids).toEqual([]);
    expect(bad).toEqual([]);
  });
  test(`${path} passes the accessibility rules`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await page.waitForTimeout(500);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => `${n.target} ${n.failureSummary?.split('\n')[1] ?? ''}`).join(' | ')}`)).toEqual([]);
  });
}

test('the name, title, pitch and links are there from the first moment', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.getByRole('heading', { level: 1 })).toContainText(person.name);
  await expect(page.getByText(person.pitch)).toBeInViewport();
  await expect(page.getByRole('link', { name: 'Meet the voices' })).toBeInViewport();
  await expect(page.locator('.hero').getByRole('link', { name: 'The quick version' })).toBeInViewport();
});
test('the opening ends within five seconds', async ({ page }) => {
  const t = Date.now();
  await page.goto('/');
  await page.locator('.hero[data-ready]').waitFor({ timeout: 6500 });
  const inPage = await page.evaluate(() => performance.now());
  console.log('opening finished at', Math.round(inPage), 'ms after navigation, wall', Date.now() - t);
  expect(inPage).toBeLessThan(5000);
});
test('the opening never traps scrolling', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(700);
  await page.mouse.move(180, 300); await page.evaluate(() => scrollTo({ top: innerHeight * 1.2, behavior: 'instant' }));
  await page.waitForTimeout(250);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await expect(page.locator('.hero[data-ready]')).toHaveCount(1);
});
test('a tapped face says something new, and is announced once', async ({ page }) => {
  await page.goto('/'); await page.locator('.hero[data-ready]').waitFor();
  const live = page.locator('[data-live]'); const said = new Set<string>();
  for (let i = 0; i < 4; i++) { const f = (await page.locator('.seat[data-id="kettle"] svg').boundingBox())!; await page.mouse.click(f.x + f.width * 0.45, f.y + f.height * 0.5); await page.waitForTimeout(120); said.add((await live.textContent())!); }
  expect(said.size).toBe(4);
  said.forEach((s) => expect(chatter.kettle.map((l) => l.text)).toContain(s));
});
test('screen readers never hear the opening noise', async ({ page }) => {
  await page.goto('/'); await page.waitForTimeout(900);
  const shown = await page.locator('.hero .strip.on').evaluateAll((els) => els.filter((e) => !e.closest('[aria-hidden="true"]')).length);
  expect(shown).toBe(0);
  expect(await page.locator('[data-live]').textContent()).toBe('');
});
test('say it six ways: all six say the picked message', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto('/');
  const m = messages[3]!;
  await page.getByRole('button', { name: m.plain }).click();
  await expect(page.locator('[data-six-live]')).toContainText(m.says.peg);
  await expect(page.locator('.ways .peg .said .sr')).toHaveText(m.says.peg, { timeout: 20_000 });
});
test('a line can be saved as a picture', async ({ page }) => {
  await page.addInitScript(() => { Object.defineProperty(navigator, 'canShare', { value: undefined }); });
  await page.goto('/');
  const b = page.locator('[data-save]').nth(1); await b.scrollIntoViewIfNeeded();
  const [d] = await Promise.all([page.waitForEvent('download'), b.click()]);
  expect(d.suggestedFilename()).toMatch(/fairly-national-bank.*\.png/);
});
test('reply room: answers wait for yours, and serious ones stay silent', async ({ page }) => {
  await page.goto('/');
  for (const [i, s] of situations.entries()) {
    const c = page.locator(`[data-case="${s.id}"]`);
    await expect(c).toBeVisible();
    await expect(c.locator('[data-mine]')).toBeHidden();
    await c.locator('[data-choice]').first().click();
    await expect(c.getByText(s.choices[0]!.then)).toBeVisible();
    await expect(c.getByText(s.mine.why)).toBeVisible();
    // No character belongs beside any serious comment.
    await expect(c.locator('svg.face')).toHaveCount(s.serious ? 0 : 1);
    if (i < situations.length - 1) await c.locator('[data-next]').click();
  }
});
test('the wall sorts, opens and closes with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-sort="purpose"]').click();
  await expect(page.locator('[data-pile="sell"] [data-item]')).toHaveCount(wall.pieces.filter((p) => p.purpose === 'sell').length);
  await expect(page.locator('[data-pile="gaps"] [data-item]')).toHaveCount(wall.gaps.length);
  await page.locator('[data-sort="planned"]').click();
  await expect(page.locator('[data-pile="yes"] [data-item]')).toHaveCount(wall.pieces.filter((p) => p.planned).length);
  await page.locator('[data-sort="day"]').click();
  await expect(page.locator('[data-pile="all"] [data-item]')).toHaveCount(wall.pieces.length + wall.gaps.length);
  await page.waitForTimeout(800);
  const first = page.locator('[data-open="0"]'); await first.focus(); await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toContainText('Who finished the sugar?');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden(); await expect(first).toBeFocused();
});
test('the whole month is one press away on a phone', async ({ page }) => {
  await page.goto('/');
  const last = page.locator('[data-pile="all"] [data-item]').last(); const more = page.locator('[data-whole]');
  if (page.viewportSize()!.width >= 900) { await expect(more).toBeHidden(); await expect(last).toBeVisible(); return; }
  await expect(last).toBeHidden(); await more.click(); await expect(last).toBeVisible(); await expect(more).toBeHidden();
});
test('videos have our own buttons, and captions printed below the picture', async ({ page }) => {
  await page.goto('/voice/chugli-chai');
  const v = page.locator('video[data-work]').first(); await v.scrollIntoViewIfNeeded();
  const keys = page.locator('.work:has(video) + [data-keys]').first(); const play = keys.locator('[data-play]');
  expect(await v.evaluate((x: HTMLVideoElement) => [x.controls, x.muted])).toEqual([false, true]);
  await play.scrollIntoViewIfNeeded();
  const paused = () => v.evaluate((x: HTMLVideoElement) => x.paused);
  if (await paused()) await play.click();
  await expect(play).toHaveText('Pause'); await expect(keys.locator('[data-caps]')).not.toBeEmpty();
  await play.click(); await expect(play).toHaveText('Play'); expect(await paused()).toBe(true);
});
test('carousels turn with a button', async ({ page }) => {
  await page.goto('/voice/dekho-mujhe');
  const keys = page.locator('[data-keys]:has([data-turn])').first(); const count = keys.locator('[data-count]');
  await expect(count).toHaveText('1 of 3');
  for (const t of ['2 of 3', '3 of 3', '1 of 3']) { await keys.locator('[data-turn]').click(); await expect(count).toHaveText(t); }
});
test('jumping down during the opening lands in the right place and stays there', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.querySelector('#contact')!.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator('#contact.laid')).toHaveCount(1);
  for (const wait of [100, 900]) { await page.waitForTimeout(wait); const top = await page.evaluate(() => document.querySelector('#contact')!.getBoundingClientRect().top); expect(Math.abs(top)).toBeLessThan(90); }
});
test('the envelope wakes up and writes the email', async ({ page }) => {
  await page.goto('/');
  await page.locator('#contact').scrollIntoViewIfNeeded(); await expect(page.locator('#contact.laid')).toHaveCount(1);
  await page.locator('input[value="cafe"]').check({ force: true }); await page.locator('input[value="blunt"]').check({ force: true });
  await expect(page.locator('[data-first] .sr')).toContainText('croissant', { timeout: 9000 });
  const href = decodeURIComponent((await page.locator('[data-mail]').getAttribute('href'))!);
  expect(href).toContain(person.email); expect(href).toContain('a café'); expect(href).toContain('blunt'); expect(href).toContain('croissant');
});
test('everything important is readable without script', async ({ browser, baseURL }) => {
  const c = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL! }); const p = await c.newPage(); await p.goto('/');
  await expect(p.getByText(situations[4]!.mine.why)).toBeVisible();
  await expect(p.getByText(brands[0]!.headline).first()).toBeVisible();
  const mail = p.locator('#contact').getByRole('link', { name: person.email }); await expect(mail).toHaveCount(2);
  for (const l of await mail.all()) await expect(l).toBeVisible();
  await c.close();
});
test('every link inside the site leads somewhere', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) { await page.goto(path); for (const h of await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) { expect(h).not.toBe('#'); if (h.startsWith('/')) seen.add(h.split('#')[0]!); if (h.startsWith('#')) expect(await page.locator(h).count(), `${path} ${h}`).toBe(1); } }
  for (const h of seen) expect((await request.get(h || '/')).status(), h).toBe(200);
});
