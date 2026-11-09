import { chromium } from 'playwright';
import { createServer } from 'vite';
import assert from 'node:assert/strict';
import { charactersFor, characterThemes } from './src/config/player-characters.js';

const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const loginFixture = { username: 'browser-fixture', password: 'fixture-only-not-a-real-password' };
Object.assign(process.env, { AUTH_USERNAME: loginFixture.username, AUTH_PASSWORD: loginFixture.password,
  AUTH_SESSION_SECRET: 'browser-fixture-session-signing-only' });
process.env.VIDU_API_KEY = '';
const base = `http://127.0.0.1:${server.httpServer.address().port}`;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : undefined),
  headless: true, args: ['--disable-crash-reporter', '--disable-breakpad', '--noerrdialogs', '--disable-features=Crashpad,RLZ'],
});
const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
page.on('console', message => { if (/Error: <.*attribute d:/.test(message.text())) errors.push(message.text()); });
const key = 'dreamcraft.player-choices.v1';
const choices = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), key);
const enter = id => page.locator(`[data-enter-world="${id}"]`).click();
const confirm = async (gender, target = page) => {
  await target.locator(`[data-entry-gender="${gender}"]`).click();
  await target.locator('[data-action="confirm-character"]').click();
  await target.locator('.game-stage').waitFor();
};
const back = () => page.locator('.follow-player');
const returnToLobby = () => page.locator('[data-page="worlds"]').click();

try {
  await context.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
  await context.addInitScript(() => {
    window.__mediaAttempts = 0;
    navigator.mediaDevices.getUserMedia = async () => { window.__mediaAttempts++; throw new Error('No devices should be requested by the picker'); };
  });
  await page.goto(base);
  await page.locator('#login-username').fill(loginFixture.username);
  await page.locator('#login-password').fill(loginFixture.password);
  await page.locator('.login-submit').click();

  await enter('qing');
  assert.equal(await page.locator('.game-stage,.npc-presence,.game-dock').count(), 0);
  assert.equal(await page.locator('[data-action="confirm-character"]').isDisabled(), true);
  assert.equal(await page.locator('[data-entry-gender][aria-pressed="true"]').count(), 0);
  await page.waitForFunction(() => [...document.querySelectorAll('.entry-character-design img')].every(image => image.complete && image.naturalWidth > 0));
  await page.waitForFunction(() => [...document.querySelectorAll('.entry-character-design img')].every(image => getComputedStyle(image).opacity === '1'));
  assert.deepEqual(await page.locator('.entry-character-info strong').allTextContents(), ['宫苑佳人', '清雅公子']);
  await page.keyboard.press('e');
  await page.keyboard.press('c');
  assert.equal(await page.evaluate(() => window.__mediaAttempts), 0);
  if (process.env.PLAYER_PICKER_SCREENSHOT) await page.screenshot({ path: process.env.PLAYER_PICKER_SCREENSHOT });
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.equal(await page.locator('[data-action="confirm-character"]').evaluate(element => {
    const rect = element.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight;
  }), true);
  if (process.env.PLAYER_PICKER_MOBILE_SCREENSHOT) await page.screenshot({ path: process.env.PLAYER_PICKER_MOBILE_SCREENSHOT });
  await page.locator('[data-entry-gender="male"]').click();
  assert.equal(await page.locator('[data-action="confirm-character"]').isEnabled(), true);
  await page.keyboard.press('Escape');
  assert.equal(await choices(), null);
  await enter('qing');
  assert.equal(await page.locator('[data-action="confirm-character"]').isDisabled(), true);
  await confirm('male');
  assert.equal((await choices()).qing, 'male');
  assert.equal(await back().getAttribute('data-character-name'), '清雅公子');
  assert.equal(await page.evaluate(() => window.__mediaAttempts), 0);
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.game-hud-top')).opacity === '1' && getComputedStyle(document.querySelector('.game-dock')).opacity === '1');
  if (process.env.PLAYER_MAP_SCREENSHOT) await page.screenshot({ path: process.env.PLAYER_MAP_SCREENSHOT });

  await page.locator('[data-panel="map"]').click();
  await page.locator('[data-scene="2"]').click();
  assert.equal(await back().getAttribute('data-character-gender'), 'male');
  await page.locator('[data-camera="free"]').click();
  await page.locator('[data-panel="studio"]').click();
  await page.locator('button[data-player-gender="female"]').click();
  assert.equal(await back().getAttribute('data-character-name'), '宫苑佳人');
  assert.equal((await choices()).qing, 'female');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.game-stage').getAttribute('data-camera'), 'free');
  assert.equal(await page.locator('.minimap-label strong').textContent(), '御花园');
  assert.equal(await back().getAttribute('aria-hidden'), 'false');
  if (process.env.PLAYER_MAP_FEMALE_SCREENSHOT) await page.screenshot({ path: process.env.PLAYER_MAP_FEMALE_SCREENSHOT });
  await page.locator('[data-camera="first"]').click();
  await page.locator('[data-panel="studio"]').click();
  await page.locator('button[data-player-gender="male"]').click();
  assert.equal(await back().getAttribute('aria-hidden'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await back().isVisible(), false);
  await page.locator('[data-camera="follow"]').click();
  await returnToLobby();
  await enter('baker');
  assert.equal(await page.locator('.character-picker').count(), 1);
  await page.locator('[data-page="worlds"]').click();
  assert.equal((await choices()).baker, undefined);
  await enter('baker');
  await confirm('female');
  assert.equal(await back().getAttribute('data-character-name'), '伦敦侦探');
  await returnToLobby();
  await enter('qing');
  assert.equal(await page.locator('.character-picker').count(), 0);
  assert.equal(await back().getAttribute('data-character-gender'), 'male');
  assert.equal(await page.locator('.minimap-label strong').textContent(), '御花园');
  await page.reload();
  await enter('qing');
  assert.equal(await page.locator('.character-picker').count(), 0);
  assert.equal(await back().getAttribute('data-character-gender'), 'male');

  // Exercise both actual UI choices for every world, including differing dress/trouser silhouettes.
  const sprites = new Set();
  for (const theme of characterThemes) {
    await returnToLobby();
    await enter(theme);
    if (await page.locator('.character-picker').count()) await confirm('female');
    await page.locator('[data-panel="studio"]').click();
    for (const character of charactersFor(theme)) {
      await page.locator(`button[data-player-gender="${character.gender}"]`).click();
      assert.equal(await back().getAttribute('data-character-name'), character.name);
      assert.equal(await back().getAttribute('data-character-gender'), character.gender);
      sprites.add(await back().locator('svg').innerHTML());
      assert.equal(await back().locator('.player-arm').count(), 2);
      assert.equal(await back().locator('.player-leg').count(), 2);
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('.follow-player path')]
        .every(path => Number.isFinite(path.getTotalLength()) && path.getTotalLength() > 0)), true);
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('.follow-player path')].every(path => {
        const bounds = path.getBBox();
        return bounds.x >= 0 && bounds.y >= 0 && bounds.x + bounds.width <= 180 && bounds.y + bounds.height <= 350;
      })), true, `${theme}/${character.gender}: artwork stays inside the sprite`);
    }
    await page.keyboard.press('Escape');
  }
  assert.equal(sprites.size, 26);
  assert.equal(await page.evaluate(() => window.__mediaAttempts), 0);

  // Creation uses the same entry gate; a custom world has an independent choice.
  await returnToLobby();
  await page.locator('[data-action="create"]').click();
  await page.locator('#world-name').fill('形象测试世界');
  await page.locator('#world-dream').fill('一座漂浮在云海上的城');
  await page.locator('#create-form button[type="submit"]').click();
  const custom = page.locator('[data-world-card]').filter({ hasText: '形象测试世界' });
  const customId = await custom.getAttribute('data-world-card');
  await custom.locator('[data-enter-world]').click();
  assert.equal(await page.locator('.character-picker').count(), 1);
  await confirm('female');
  assert.equal((await choices())[customId], 'female');

  // Corrupt/invalid saved values must show selection, and unavailable storage remains usable.
  const cookies = await context.cookies();
  for (const mode of ['corrupt', 'invalid', 'blocked']) {
    const isolated = await browser.newContext({ storageState: { cookies, origins: [] } });
    await isolated.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
    await isolated.addInitScript(({ key, mode }) => {
      if (mode === 'blocked') {
        Storage.prototype.getItem = Storage.prototype.setItem = () => { throw new DOMException('Unavailable', 'SecurityError'); };
      } else localStorage.setItem(key, mode === 'corrupt' ? '{bad json' : JSON.stringify({ qing: 'invalid', baker: 'male' }));
    }, { key, mode });
    const isolatedPage = await isolated.newPage();
    await isolatedPage.goto(base);
    await isolatedPage.locator('[data-enter-world="qing"]').click();
    assert.equal(await isolatedPage.locator('.character-picker').count(), 1);
    await confirm('male', isolatedPage);
    await isolatedPage.locator('[data-page="worlds"]').click();
    await isolatedPage.locator('[data-enter-world="qing"]').click();
    assert.equal(await isolatedPage.locator('.character-picker').count(), 0);
    await isolated.close();
  }
  assert.deepEqual(errors, []);
  console.log('PASS: first-entry selection before map/media, cancel and confirm, 26 distinct role backs, map/studio/viewpoint sync, per-world and reload persistence, custom world gate, mobile, corrupt and unavailable storage');
} finally { await browser.close(); await server.close(); }
