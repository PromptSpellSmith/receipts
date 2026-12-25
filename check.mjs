// check.mjs: scores every saved file again and compares it with results.json.
//
//   node check.mjs [name-the-fix] [phone-wire] [pelican] [blind-spot]
//
// Blind-spot was judged by two models, so there is nothing to run: it counts their verdicts again.
//
// Every number has to come out the same. Phone-wire gets 0.02 of slack: its pixels are drawn by
// software 3D, and Intel and ARM don't round alike. The gaps we report there are 0.69 and up.
import fs from 'node:fs/promises';
import path from 'node:path';
import { isDeepStrictEqual as same } from 'node:util';
import { chromium } from 'playwright';

const HERE = import.meta.dirname;
const read = async (f) => JSON.parse(await fs.readFile(path.join(HERE, f), 'utf8'));

/** Runs that other people sent in, which try.mjs left in <test>/others/<name>/. */
async function others(test) {
  const names = await fs.readdir(path.join(HERE, test, 'others')).catch(() => []);
  const books = names.map(async (name) => {
    const rows = await read(`${test}/others/${name}/results.json`);
    return rows.map((r) => ({ ...r, file: `others/${name}/${path.basename(r.file)}` }));
  });
  return (await Promise.all(books)).flat();
}

const CHECKS = {
  async 'name-the-fix'() {
    const { score } = await import('./name-the-fix/score.mjs');
    const rows = [...(await read('name-the-fix/results.json')), ...(await others('name-the-fix'))];
    return {
      launch: () => chromium.launch(),
      rows,
      name: (r) => r.file,
      want: (r) => r.score,
      get: (b, r) => score(b, r.thing, path.join(HERE, 'name-the-fix', r.file)),
    };
  },
  async 'phone-wire'() {
    const { score } = await import('./phone-wire/score.mjs');
    const { launch } = await import('./phone-wire/scene.mjs');
    const { start, runs } = await read('phone-wire/results.json');
    // The path comes last: a score someone sent in must not be able to point at another file.
    const sent = (await others('phone-wire')).map((r) => ({ ...r.score, file: r.file }));
    return {
      launch,
      rows: [{ file: 'start/main.js', ...start }, ...runs, ...sent],
      name: (r) => r.file,
      want: ({ error, flicker, elsewhere, fail }) => (fail ? { fail } : { error, flicker, elsewhere }),
      get: (b, r) => score(b, path.join(HERE, 'phone-wire', r.file)),
      slack: 0.02,
    };
  },
  async pelican() {
    const { probe } = await import('./pelican/probe.mjs');
    const rows = await read('pelican/results.json');
    const pick = ({ page, gap, grip, wheelPerPedal, drawn, drive }) => ({
      page,
      gap,
      grip,
      wheelPerPedal,
      drawn,
      drive,
    });
    return { launch: () => chromium.launch(), rows, name: (r) => r.page, want: pick, get: (b, r) => probe(b, r.page) };
  },
  async 'blind-spot'() {
    const all = await read('blind-spot/verdicts.json');
    const who = (v) => (v.who.startsWith('nobody') ? 'nobody' : 'people');
    return {
      launch: async () => ({ close() {} }),
      rows: await read('blind-spot/results.json'),
      name: (r) => `${r.way} on ${r.model}, ${r.who}`,
      want: ({ lessons, stats, home }) => ({ lessons, stats, home }),
      get: async (_, r) => {
        const v = all.filter((x) => x.way === r.way && x.model === r.model && who(x) === r.who);
        await Promise.all(v.map((x) => fs.access(path.join(HERE, 'blind-spot', x.article))));
        const both = (q) => v.filter((x) => x.sonnet[q] && x.gemini[q]).length;
        return { lessons: v.length, stats: both('stats'), home: both('home') };
      },
    };
  },
};

/** The same, or within `slack` for numbers. */
function agree(a, b, slack = 0) {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= slack + 1e-9;
  if (slack && a && b && typeof a === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    return [...keys].every((k) => agree(a[k], b[k], slack));
  }
  return same(a, b);
}

const asked = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(CHECKS);
let wrong = 0;
for (const which of asked) {
  if (!CHECKS[which]) {
    console.error(`no such test: ${which}. There is ${Object.keys(CHECKS).join(', ')}`);
    process.exit(1);
  }
  const { launch, rows, name, want, get, slack } = await CHECKS[which]();
  const browser = await launch();
  const todo = [...rows];
  let ok = 0;
  // Fewer at a time in CI, where a slow machine would only make them wait for each other.
  const workers = Array.from({ length: process.env.CI ? 3 : 6 }, async () => {
    for (let r; (r = todo.shift());) {
      const now = await get(browser, r).catch((e) => ({ fail: String(e).slice(0, 200) }));
      // Through JSON, as results.json was: a wood without trees scores NaN, which becomes null.
      const got = JSON.parse(JSON.stringify(now));
      if (agree(got, want(r), slack)) ok++;
      else {
        wrong++;
        console.log(`${name(r)}\n  published ${JSON.stringify(want(r))}\n  now       ${JSON.stringify(got)}`);
      }
    }
  });
  await Promise.all(workers);
  await browser.close();
  console.log(`${which}: ${ok} of ${rows.length} score what we published`);
}
process.exitCode = wrong ? 1 : 0;
