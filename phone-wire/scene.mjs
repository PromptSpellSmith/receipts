// scene.mjs: opens a main.js in the page it was written for, and reads its pixels.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const W = 1280,
  H = 720;
/** Frames in a row at each of the two moments, a sixtieth of a second apart. */
export const FRAMES = 12;
export const TIMES = [0.5, 3.1].flatMap((t) => Array.from({ length: FRAMES }, (_, i) => t + i / 60));

/** WebGL in software, so that every machine draws the same thing. */
export const launch = () =>
  chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

export async function open(browser, js) {
  const files = {
    '/': ['text/html', await fs.readFile(path.join(HERE, 'start/index.html'), 'utf8')],
    '/main.js': ['text/javascript', js],
    '/three.module.min.js': [
      'text/javascript',
      await fs.readFile(path.join(HERE, '../node_modules/three/build/three.module.min.js'), 'utf8'),
    ],
  };
  const page = await browser.newPage({ offline: true, viewport: { width: W, height: H } });
  await page.route('**/*', (r) => {
    const [contentType, body] = files[new URL(r.request().url()).pathname] ?? [];
    return body ? r.fulfill({ contentType, body }) : r.fulfill({ status: 404 });
  });
  await page.goto('http://receipts.test/?still');
  await page.waitForFunction(() => typeof window.renderAt === 'function', null, { timeout: 20000 });
  return page;
}

/** Brightness of every pixel at t seconds, averaged over n x n shifts of the camera. */
export async function draw(page, t, n = 1) {
  const text = await page.evaluate(
    ([t, n, W, H]) => {
      const sum = new Float32Array(W * H);
      const page = document.querySelector('canvas');
      const copy = Object.assign(document.createElement('canvas'), { width: W, height: H });
      const g = copy.getContext('2d', { willReadFrequently: true });
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          window.__shift = n > 1 ? [(x + 0.5) / n - 0.5, (y + 0.5) / n - 0.5] : null;
          window.renderAt(t);
          g.drawImage(page, 0, 0, W, H);
          const d = g.getImageData(0, 0, W, H).data;
          for (let i = 0; i < sum.length; i++) {
            const light = d[i * 4] * 0.2126 + d[i * 4 + 1] * 0.7152 + d[i * 4 + 2] * 0.0722;
            sum[i] += n > 1 ? light / (n * n) : Math.round(light);
          }
        }
      const bytes = new Uint8Array(sum.buffer);
      let s = '';
      for (let i = 0; i < bytes.length; i += 8190) s += String.fromCharCode(...bytes.subarray(i, i + 8190));
      return btoa(s);
    },
    [t, n, W, H],
  );
  return new Float32Array(Uint8Array.from(Buffer.from(text, 'base64')).buffer);
}
