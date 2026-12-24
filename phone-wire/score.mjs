// score.mjs: how far a page's far-off wires are from the truth, still and moving.
//
//   node score.mjs <main.js> ...
//
//   error      average difference from the truth, 0 to 255, on the pixels the wires touch
//   flicker    how much those pixels change from frame to frame, beyond what the truth does
//   elsewhere  the same as error, on the rest of the picture. It should stay near 0
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { draw, launch, open, TIMES } from './scene.mjs';
import { truth } from './truth.mjs';

const real = await truth();

/** The score of one main.js, in the shape results.json keeps. */
export async function score(browser, file) {
  const page = await open(browser, await fs.readFile(file, 'utf8'));
  const drawn = [];
  for (const t of TIMES) drawn.push(await draw(page, t));
  await page.close();

  const sums = { error: [0, 0], flicker: [0, 0], elsewhere: [0, 0] };
  const add = (name, d) => ((sums[name][0] += Math.abs(d)), sums[name][1]++);
  real.forEach(({ where, now, before, rest }, i) => {
    const touched = new Set(where);
    where.forEach((k, n) => {
      add('error', drawn[i][k] - now[n]);
      // The first frame of a moment has nothing before it.
      if (!rest) add('flicker', drawn[i][k] - drawn[i - 1][k] - (now[n] - before[n]));
    });
    rest?.forEach((v, n) => {
      if (!touched.has(n * truth.STEP)) add('elsewhere', drawn[i][n * truth.STEP] - v);
    });
  });
  return Object.fromEntries(Object.entries(sums).map(([k, [sum, n]]) => [k, +(sum / n).toFixed(2)]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = process.argv.slice(2);
  if (!files.length) {
    console.error('usage: node score.mjs <main.js> ...');
    process.exit(1);
  }
  const browser = await launch();
  for (const f of files) console.log(JSON.stringify({ file: f, ...(await score(browser, f)) }));
  await browser.close();
}
