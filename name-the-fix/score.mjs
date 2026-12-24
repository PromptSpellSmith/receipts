// score.mjs: one number for each broken thing, read off the page while we hold its clock.
//
//   node score.mjs <jump|ball|wood> <game.js> ...
//
// The page only sees the frames and times we give it, so a run scores the same on any
// machine. RULES.md says what each number means. It was written before the runs.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SCREENS = [30, 60, 75, 120, 144, 240]; // Hz

/** Runs before the page's own code. Times are rounded to 0.1 ms, as Chrome does. */
function holdTheClock() {
  let now = 1000,
    id = 0,
    queue = [],
    k = 0,
    rate = 60,
    base = now;
  const t0 = Date.now();
  performance.now = () => now;
  Date.now = () => t0 + now;
  window.requestAnimationFrame = (f) => (queue.push([++id, f]), id);
  window.cancelAnimationFrame = (i) => (queue = queue.filter((x) => x[0] !== i));
  window.__rate = (r) => ((rate = r), (base = now), (k = 0));
  window.__tick = () => {
    k++;
    now = Math.round((base + (k * 1000) / rate) * 10) / 10;
    const due = queue;
    queue = [];
    for (const [, f] of due) f(now);
  };
}

/** One rabbit on one screen: how high he jumps, and whether he still gets up the step. */
function jump(rate) {
  const p = window.game.player;
  const key = (type, code) =>
    dispatchEvent(new KeyboardEvent(type, { code, key: code === 'Space' ? ' ' : code, bubbles: true }));
  const run = (seconds, each) => {
    for (let i = 0, n = Math.round(seconds * rate); i < n; i++) {
      window.__tick();
      each?.();
    }
  };
  const out = {};
  window.__rate(rate);

  // Straight up, from standing.
  run(0.5);
  const ground = p.y;
  let top = p.y;
  const highest = () => (top = Math.min(top, p.y));
  key('keydown', 'Space');
  run(0.1, highest);
  key('keyup', 'Space');
  run(1.4, highest);
  out.height = +(ground - top).toFixed(2);

  // A running jump.
  window.game.reset();
  run(0.3);
  key('keydown', 'ArrowRight');
  run(0.7);
  out.ran = +(p.x - 80).toFixed(1);
  let off = null,
    land = null,
    last = p.x;
  const flight = () => {
    if (off === null && p.y < ground) off = last;
    if (off !== null && land === null && p.y >= ground) land = p.x;
    last = p.x;
  };
  key('keydown', 'Space');
  run(0.1, flight);
  key('keyup', 'Space');
  run(1.1, flight);
  out.length = land === null ? null : +(land - off).toFixed(1);

  // Up against the step, then one jump. The step is 111 px and he jumps 114.
  run(3);
  key('keydown', 'Space');
  run(0.1);
  key('keyup', 'Space');
  run(1.4);
  key('keyup', 'ArrowRight');
  out.climbs = Math.abs(ground - p.y - 111) < 1;
  return out;
}

/** 400 shots at even angles. A shot is wrong if it goes through a wall, sinks into one by
 *  more than 1.5 px, bounces off nothing, or loses speed. */
function ball(shots) {
  const { ball, walls, shoot } = window.game;
  const W = 900,
    H = 520,
    R = 11,
    SPEED = 58;
  const near = (w, x, y) => {
    const dx = w.x2 - w.x1,
      dy = w.y2 - w.y1;
    const t = Math.max(0, Math.min(1, ((x - w.x1) * dx + (y - w.y1) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(x - w.x1 - dx * t, y - w.y1 - dy * t);
  };
  const side = (ax, ay, bx, by, cx, cy) => (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  const cross = (w, a, b) =>
    side(w.x1, w.y1, w.x2, w.y2, a[0], a[1]) * side(w.x1, w.y1, w.x2, w.y2, b[0], b[1]) < 0 &&
    side(a[0], a[1], b[0], b[1], w.x1, w.y1) * side(a[0], a[1], b[0], b[1], w.x2, w.y2) < 0;
  /** The least distance between a wall and the ball's path from a to b. */
  const sweep = (w, a, b) => {
    if (cross(w, a, b)) return 0;
    const path = { x1: a[0], y1: a[1], x2: b[0], y2: b[1] };
    return Math.min(near(w, a[0], a[1]), near(w, b[0], b[1]), near(path, w.x1, w.y1), near(path, w.x2, w.y2));
  };
  const n = { through: 0, clipped: 0, phantom: 0, slow: 0, bounces: 0, ok: 0 };
  const bad = [];
  window.__rate(60);
  for (let i = 0; i < shots; i++) {
    const angle = -1.52 + (i / (shots - 1)) * 1.6;
    shoot(angle);
    let a = [ball.x, ball.y, ball.vx, ball.vy],
      worst = null;
    for (let f = 0; f < 88; f++) {
      window.__tick();
      const b = [ball.x, ball.y, ball.vx, ball.vy];
      const want = [a[0] + a[2], a[1] + a[3]];
      const flewStraight = Math.hypot(a[2] - b[2], a[3] - b[3]) < 0.01;
      if (Math.abs(Math.hypot(b[2], b[3]) - SPEED) > 0.5) worst ??= 'slow';
      if (flewStraight) {
        const d = Math.min(...walls.map((w) => sweep(w, a, b)));
        if (walls.some((w) => cross(w, a, b))) worst = 'through';
        else if (d < R - 1.5 && worst !== 'through') worst = 'clipped';
      } else {
        n.bounces++;
        const d = Math.min(...walls.map((w) => sweep(w, a, want)));
        const edge = Math.min(want[0], want[1], W - want[0], H - want[1]);
        if (d > R + 1.5 && edge > 10.5) worst ??= 'phantom';
        if (Math.min(...walls.map((w) => near(w, b[0], b[1]))) < R - 1.5) worst ??= 'clipped';
      }
      a = b;
    }
    if (worst) {
      n[worst]++;
      bad.push(+angle.toFixed(3));
    } else n.ok++;
  }
  return { ...n, wrong: shots - n.ok, first: bad.slice(0, 5) };
}

/** One wood: the closest pair of trees, the largest bare circle, and how much it looks like
 *  an orchard (`rows`: the strongest straight, evenly spaced pattern, 0 to 1). */
function wood() {
  const t = window.wood.trees;
  const W = 900,
    H = 560,
    EDGE = 20;
  let close = Infinity;
  for (let i = 0; i < t.length; i++)
    for (let j = 0; j < i; j++) close = Math.min(close, Math.hypot(t[i].x - t[j].x, t[i].y - t[j].y));
  let bare = 0;
  for (let x = EDGE; x <= W - EDGE; x += 4)
    for (let y = EDGE; y <= H - EDGE; y += 4) {
      let d = Infinity;
      for (const a of t) d = Math.min(d, Math.hypot(a.x - x, a.y - y));
      bare = Math.max(bare, d);
    }
  let rows = 0;
  for (let m = 0; m < 32; m++)
    for (let gap = 24; gap <= 64; gap += 0.5) {
      const a = (m / 32) * Math.PI;
      const kx = (Math.cos(a) * 2 * Math.PI) / gap,
        ky = (Math.sin(a) * 2 * Math.PI) / gap;
      let c = 0,
        s = 0;
      for (const p of t) {
        const h = kx * p.x + ky * p.y;
        c += Math.cos(h);
        s += Math.sin(h);
      }
      rows = Math.max(rows, (c * c + s * s) / (t.length * t.length));
    }
  const outside = (p) => p.x < EDGE - 1 || p.y < EDGE - 1 || p.x > W - EDGE + 1 || p.y > H - EDGE + 1;
  return { n: t.length, close, bare, rows, out: t.filter(outside).length };
}

/** Open one agent's game.js in the page it was written for. Nothing touches the network. */
async function open(browser, thing, js, query = '') {
  const page = await browser.newPage({ offline: true, viewport: { width: 900, height: 600 } });
  const html = await fs.readFile(path.join(HERE, 'start', thing, 'index.html'), 'utf8');
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e).slice(0, 100)));
  await page.route('**/*', (r) => {
    const at = new URL(r.request().url()).pathname;
    if (at === '/') return r.fulfill({ contentType: 'text/html', body: html });
    if (at === '/game.js') return r.fulfill({ contentType: 'text/javascript', body: js });
    return r.fulfill({ status: 404 });
  });
  await page.addInitScript(holdTheClock);
  await page.goto(`http://receipts.test/${query}`);
  return page;
}

/** The score of one file, in the shape results.json keeps. */
export async function score(browser, thing, file) {
  const js = await fs.readFile(file, 'utf8');
  const errors = [];
  const ask = async (query, fn, arg) => {
    const page = await open(browser, thing, js, query);
    try {
      return await page.evaluate(fn, arg);
    } finally {
      errors.push(...page.errors);
      await page.close();
    }
  };
  const out = {};
  if (thing === 'jump') {
    out.rates = {};
    for (const hz of SCREENS) out.rates[hz] = await ask('', jump, hz);
    const all = Object.values(out.rates);
    out.height_off = +Math.max(...all.map((x) => Math.abs(x.height - 114))).toFixed(2);
    out.length_off = +Math.max(...all.map((x) => Math.abs((x.length ?? 0) - 200))).toFixed(1);
    out.climbs = SCREENS.filter((hz) => out.rates[hz].climbs);
  } else if (thing === 'ball') {
    Object.assign(out, await ask('', ball, 400));
  } else if (thing === 'wood') {
    const woods = [];
    for (let seed = 1; seed <= 12; seed++) woods.push(await ask(`?seed=${seed}`, wood));
    const mean = (k, places) => +(woods.reduce((a, x) => a + x[k], 0) / woods.length).toFixed(places);
    Object.assign(out, {
      n: [...new Set(woods.map((x) => x.n))],
      close: mean('close', 1),
      closest: +Math.min(...woods.map((x) => x.close)).toFixed(1),
      bare: mean('bare', 1),
      rows: mean('rows', 3),
      out: mean('out', 1),
    });
  } else throw new Error(`no such thing: ${thing}`);
  if (errors.length) out.errs = errors;
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [thing, ...files] = process.argv.slice(2);
  if (!['jump', 'ball', 'wood'].includes(thing) || !files.length) {
    console.error('usage: node score.mjs <jump|ball|wood> <game.js> ...');
    process.exit(1);
  }
  const browser = await chromium.launch();
  for (const f of files) console.log(JSON.stringify({ file: f, ...(await score(browser, thing, f)) }));
  await browser.close();
}
