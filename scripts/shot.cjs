// Screenshot check. The dev server must be running (npm run dev).
//   node scripts/shot.cjs / /equipo
//   node scripts/shot.cjs / --section "#triage"
// Options: --motion (keep animations), --base http://localhost:5174
const fs = require('fs');
const path = require('path');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright is not installed here. Run:\n  npm install --no-save playwright && npx playwright install chromium');
  process.exit(1);
}

const routes = [];
let section = null;
let motion = false;
let base = 'http://localhost:5173';
const args = process.argv.slice(2);
while (args.length) {
  const a = args.shift();
  if (a === '--motion') motion = true;
  else if (a === '--section' || a === '--base') {
    const value = args.shift();
    if (!value) { console.error(`${a} needs a value`); process.exit(1); }
    if (a === '--section') section = value;
    else base = value.replace(/\/$/, '');
  } else if (a.startsWith('/')) routes.push(a);
  else { console.error(`Unknown argument: ${a} (routes start with /)`); process.exit(1); }
}
if (!routes.length) routes.push('/');

const out = path.join(__dirname, '..', '.screenshots');
const sizes = { desktop: [1440, 900], mobile: [390, 844] };
const slug = (s) => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');

async function shoot(browser, route, size) {
  const [width, height] = sizes[size];
  const page = await browser.newPage({
    viewport: { width, height },
    hasTouch: size === 'mobile',
    isMobile: size === 'mobile',
    reducedMotion: motion ? 'no-preference' : 'reduce',
  });
  const problems = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  await page.goto(base + route, { waitUntil: 'load', timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);

  // Scroll through once so lazy images load and reveals run
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(2000);

  problems.push(...await page.evaluate(() => {
    const found = [...document.images]
      .filter((i) => i.complete && !i.naturalWidth)
      .map((i) => `broken image: ${i.currentSrc || i.src}`);
    const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    if (extra > 0) found.push(`sideways scroll: ${extra}px`);
    return found;
  }));

  const name = [slug(route) || 'home', section && slug(section), size].filter(Boolean).join('-');
  const files = [];
  if (section) {
    files.push(`${name}.png`);
    await page.locator(section).first().screenshot({ path: path.join(out, files[0]), timeout: 10000 });
  } else {
    files.push(`${name}-top.png`, `${name}-full.png`);
    await page.screenshot({ path: path.join(out, files[0]) });
    await page.screenshot({ path: path.join(out, files[1]), fullPage: true });
  }
  await page.close();
  return [...files.map((f) => `.screenshots/${f}`), ...problems.map((p) => `  ! ${size} ${route} ${p}`)];
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const route of routes) {
      const results = await Promise.all(Object.keys(sizes).map((s) => shoot(browser, route, s)));
      console.log(results.flat().join('\n'));
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(/ERR_CONNECTION_REFUSED/.test(e.message) ? `Nothing is running at ${base}. Start it with: npm run dev` : e.message);
  process.exit(1);
});
