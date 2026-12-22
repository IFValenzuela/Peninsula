#!/usr/bin/env node
// Screenshots a page of the running dev server on desktop and mobile, one screen at a time.
// (A full-page capture leaves the pinned home hero blank.)
//
//   node .claude/scripts/shoot.mjs [route] [--at "<css selector>"] [--base http://localhost:5173]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(name);
  return i < 0 ? undefined : args.splice(i, 2)[1];
};
const at = option('--at');
const base = option('--base') ?? 'http://localhost:5173';
const route = args[0] ?? '/';

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  try {
    return require('playwright');
  } catch {
    try {
      return require(join(execSync('npm root -g').toString().trim(), 'playwright'));
    } catch {
      console.error('Playwright not found. Run: npm install -g playwright && npx playwright install chromium');
      process.exit(1);
    }
  }
}

const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};
const SETTLE = 1300; // reveals take 800ms, headline masks 1100ms

const clean = (s) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
const name = [clean(route) || 'home', at && clean(at)].filter(Boolean).join('_');
const dir = '.screenshots';
mkdirSync(dir, { recursive: true });

async function shoot(browser, device) {
  const page = await browser.newPage(VIEWPORTS[device]);
  page.on('pageerror', (e) => console.error(`[${device}] page error: ${e.message}`));
  await page.goto(new URL(route, base).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2200); // hero entrance

  const prefix = `${name}-${device}-`;
  const { height } = VIEWPORTS[device].viewport;
  let from = 0;
  let to = await page.evaluate(() => document.documentElement.scrollHeight);
  if (at) {
    const target = page.locator(at).first();
    if (!(await target.count())) throw new Error(`Nothing on ${route} matches ${at}`);
    const box = await target.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
    });
    from = Math.max(0, box.top - 80); // clear the fixed header
    to = box.bottom;
  }

  // Replace earlier captures of this same view only
  for (const f of readdirSync(dir)) {
    if (f.startsWith(prefix) && /^\d+\.png$/.test(f.slice(prefix.length))) rmSync(join(dir, f));
  }

  const step = height - 80;
  let last = -1;
  for (let y = from, n = 1; y < to; y += step, n++) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    const actual = await page.evaluate(() => window.scrollY);
    if (actual === last) break; // bottom of the page
    last = actual;
    await page.waitForTimeout(SETTLE);
    const file = join(dir, `${prefix}${String(n).padStart(2, '0')}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  }
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
try {
  await Promise.all(Object.keys(VIEWPORTS).map((device) => shoot(browser, device)));
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
