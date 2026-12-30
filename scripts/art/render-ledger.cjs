// Renders the Bookkeeping loop and its still: node render-ledger.cjs fr|en → ledger-LANG.mp4 and .jpg in the current folder.
// Run it from a copy of this folder that has three@0.170.0 and @fontsource/caveat installed, served with
// "python3 -m http.server 8765" . Needs Playwright with Chromium, and ffmpeg.
const { chromium } = require('playwright'); const fs = require('fs'); const { execFileSync } = require('child_process'); const lang = process.argv[2], N = 144, W = 2, START = 30;
(async () => { const dir = `lf-${lang}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  await Promise.all([...Array(W).keys()].map(async (w) => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const p = await b.newPage({ viewport: { width: 1100, height: 1100 } });
    await p.goto(`http://127.0.0.1:8765/ledger-film.html?lang=${lang}`); await p.waitForFunction(() => window.ready);
    for (let i = w; i < N; i += W) { const u = await p.evaluate((t) => { setT(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.96); }, ((START + i) % N) / 24); fs.writeFileSync(`${dir}/${String(i).padStart(4, '0')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); } await b.close(); }));
  const vf = 'scale=1100:1100:flags=lanczos,vignette=angle=PI/5';
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '24', '-i', `${dir}/%04d.jpg`, '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '22', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `ledger-${lang}.mp4`]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `ledger-${lang}.mp4`, '-frames:v', '1', '-q:v', '3', `ledger-${lang}.jpg`]); console.log('done', lang); })();
