// truth.mjs: what the wires should look like. Makes truth.bin.gz, which is already here, so
// you only need this if you don't believe it. It draws 3,072 pictures in software: be patient.
//
//   node truth.mjs
//
// The truth is the starting scene drawn 64 times, each shifted by part of a pixel, and
// averaged. We draw it with the wires and without: where the two differ is where the wires are.
import fs from 'node:fs/promises';
import path from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { draw, FRAMES, H, launch, open, TIMES, W } from './scene.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.join(HERE, 'truth.bin.gz');
/** Past the second pole, where the starting scene breaks into dots. Fixed before any run. */
const FAR = 620;
/** Every seventh pixel is enough to see whether the rest of the picture changed. */
const STEP = 7;

/** Keeps only the pixels we score. For each frame: how many, which, their value, their value a frame before. */
export function pack(withWires, without) {
  const out = [];
  withWires.forEach((now, i) => {
    const where = [];
    for (let k = 0; k < now.length; k++) if (k % W >= FAR && Math.abs(now[k] - without[i][k]) > 1.5) where.push(k);
    const before = i % FRAMES ? withWires[i - 1] : now;
    out.push(
      [where.length],
      where,
      where.map((k) => now[k]),
      where.map((k) => before[k]),
    );
    if (i % FRAMES === 0) out.push(Array.from({ length: Math.ceil(now.length / STEP) }, (_, n) => now[n * STEP]));
  });
  return gzipSync(Buffer.from(Float32Array.from(out.flat()).buffer), { level: 9 });
}

export async function truth() {
  const all = new Float32Array(new Uint8Array(gunzipSync(await fs.readFile(FILE))).buffer);
  let at = 0;
  const take = (n) => all.subarray(at, (at += n));
  return TIMES.map((_, i) => {
    const [n] = take(1);
    const frame = { where: take(n), now: take(n), before: take(n) };
    if (i % FRAMES === 0) frame.rest = take(Math.ceil((W * H) / STEP));
    return frame;
  });
}
truth.STEP = STEP;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const js = (await fs.readFile(path.join(HERE, 'start/main.js'), 'utf8')).replace(
    '  renderer.render(scene, camera);',
    `  wires.visible = !window.__bare;
  if (window.__shift) camera.setViewOffset(${W}, ${H}, ...window.__shift, ${W}, ${H});
  renderer.render(scene, camera);`,
  );
  const browser = await launch();
  const jobs = [false, true].flatMap((bare) => TIMES.map((t) => ({ t, bare })));
  const done = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      const page = await open(browser, js);
      while (next < jobs.length) {
        const i = next++;
        await page.evaluate((b) => (window.__bare = b), jobs[i].bare);
        done[i] = await draw(page, jobs[i].t, 8);
        console.log(`${done.filter(Boolean).length} of ${jobs.length}`);
      }
    }),
  );
  await browser.close();
  await fs.writeFile(process.env.OUT ?? FILE, pack(done.slice(0, TIMES.length), done.slice(TIMES.length)));
}
