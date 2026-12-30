// Renders the Financial Reporting loop and its still from reporting-film.html, in English or French
// (French writes 48 260 where English writes 48,260).
// Usage: node scripts/art/render-film.cjs en|fr [output folder]   (needs Playwright with Chromium, and ffmpeg)
const { chromium } = require('playwright');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
const { pathToFileURL } = require('node:url');
const lang = process.argv[2] === 'fr' ? 'fr' : 'en';
const out = process.argv[3] || path.join(__dirname, '../../public/media');
const name = lang === 'fr' ? 'preparation-etats-financiers-comptable-quebec' : 'financial-statement-preparation-accountant-quebec';
const FPS = 24, FRAMES = 216, START = 180, WORKERS = 4; // START: every figure showing, so the loop begins on its still
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reporting-'));
  const browser = await chromium.launch();
  const open = async (scale) => {
    const page = await browser.newPage({ viewport: { width: 1760, height: 1100 }, deviceScaleFactor: scale });
    await page.addInitScript(() => { window.__frames = true; });
    await page.goto(pathToFileURL(path.join(__dirname, 'reporting-film.html')).href);
    await page.evaluate(async (fr) => {
      if (fr) document.querySelectorAll('.num').forEach((n) => { n.textContent = n.textContent.replace(',', '\u00a0'); });
      await document.fonts.ready;
    }, lang === 'fr');
    return page;
  };
  await Promise.all(Array.from({ length: WORKERS }, async (_, w) => {
    const page = await open(0.75);
    for (let i = w; i < FRAMES; i += WORKERS) {
      await page.evaluate((t) => setT(t), ((START + i) % FRAMES) / FPS);
      await page.screenshot({ path: path.join(dir, `${String(i).padStart(4, '0')}.png`) });
    }
  }));
  const still = await open(1);
  await still.evaluate((t) => setT(t), START / FPS);
  await still.screenshot({ path: path.join(out, `${name}.jpg`), type: 'jpeg', quality: 86 });
  await browser.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.png'), '-vf', 'scale=1320:824:flags=lanczos',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '23', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, `${name}.mp4`)]);
  fs.rmSync(dir, { recursive: true });
  console.log('wrote', lang);
})();
