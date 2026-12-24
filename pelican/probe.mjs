// probe.mjs: is the bird riding, or is the bicycle a picture? Read off the live page.
//
//   node probe.mjs [page ...]          for example: node probe.mjs haiku-line-1
//
//   gap    the largest distance between a foot and its pedal over one turn, in percent of
//          the wheel's height. Under 3 on both sides, the feet are on.
//   grip   how fast the road goes by, divided by how fast the tyre's edge turns. 1 is a
//          wheel that rolls.
//   drive  wheel turns per pedal turn, divided by what the two chain wheels, as drawn,
//          would give. 1 is a chain that works.
//
// clock.js holds the page's time, so a page scores the same on any machine.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { PARTS } from './parts.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FRAME = 1000 / 60;

/** Small tools for the page, all in screen pixels. */
function tools() {
  const SHAPES = 'path,rect,circle,ellipse,line,polygon,polyline';
  const onScreen = (m, p) => [m.a * p.x + m.c * p.y + m.e, m.b * p.x + m.d * p.y + m.f];
  const outline = (e, m = e.getScreenCTM()) => {
    const length = e.getTotalLength();
    return Array.from({ length: 81 }, (_, i) => onScreen(m, e.getPointAtLength((length * i) / 80)));
  };
  // A part is a CSS selector, or "js:" and an expression when the page hands out no names.
  window.$el = (s) => (s.startsWith('js:') ? (0, eval)(s.slice(3)) : document.querySelector(s));
  window.$points = (s) => {
    let e = $el(s);
    if (e.tagName === 'g' && !e.querySelector(SHAPES) && e.querySelector('use')) e = e.querySelector('use');
    if (e.tagName === 'use') {
      const drawn = document.querySelector(e.getAttribute('href'));
      const shapes = drawn.matches(SHAPES) ? [drawn] : [...drawn.querySelectorAll(SHAPES)];
      return shapes.flatMap((q) => outline(q, e.getScreenCTM()));
    }
    if (e.matches(SHAPES)) return outline(e);
    return [...e.querySelectorAll(SHAPES)]
      .filter((x) => {
        const hidden = x.closest('defs,clipPath,mask');
        return !hidden || !e.contains(hidden);
      })
      .flatMap((x) => outline(x));
  };
  window.$gap = (a, b) => {
    let d = Infinity;
    for (const p of a) for (const q of b) d = Math.min(d, Math.hypot(p[0] - q[0], p[1] - q[1]));
    return d;
  };
  window.$middle = (a) =>
    [0, 1].map((i) => {
      const v = a.map((p) => p[i]);
      return (Math.min(...v) + Math.max(...v)) / 2;
    });
  window.$angle = (s) => {
    const e = $el(s);
    const css = e.style?.transform?.match(/rotate\((-?[\d.]+)deg/);
    if (css) return (css[1] * Math.PI) / 180;
    const m = e.getScreenCTM();
    return Math.atan2(m.b, m.a);
  };
  window.$scale = (s) => {
    const m = $el(s).getScreenCTM();
    return Math.hypot(m.a, m.b);
  };
}

/** Everything we need from one moment. */
function look([t, part, pedals, feet]) {
  window.__to(t);
  const g = {
    wheel: $angle(part.w),
    scale: $scale(part.w),
    road: part.road ? (0, eval)(part.road) : null,
  };
  const foot = (feet || pedals).map((s) => $points(s));
  const pedal = pedals.map((s) => (s ? $points(s) : null));
  g.gap = foot.map((f, i) => (pedal[i] ? $gap(f, pedal[i]) : null));
  if (pedal[0] && pedal[1]) {
    const [near, far] = pedal.map($middle);
    g.crank = Math.atan2(near[1] - far[1], near[0] - far[0]);
  } else if (part.spin) g.crank = $angle(part.spin);
  else {
    const e = $el(part.ends[0]);
    g.crank = Math.atan2(e.y2.baseVal.value - e.y1.baseVal.value, e.x2.baseVal.value - e.x1.baseVal.value);
  }
  return g;
}

const middle = (v) => v.toSorted((a, b) => a - b)[v.length >> 1];
/** Change a second. The median ignores the jumps where a pattern starts over. */
const speed = (v) => (middle(v.slice(1).map((x, i) => x - v[i])) / FRAME) * 1000;
const turning = (v) =>
  (middle(
    v.slice(1).map((x, i) => {
      const d = x - v[i];
      return Math.atan2(Math.sin(d), Math.cos(d));
    }),
  ) /
    FRAME) *
  1000;

export async function probe(browser, name) {
  const part = { ...PARTS[name] };
  const page = await browser.newPage({ offline: true, viewport: { width: 1280, height: 800 } });
  await page.addInitScript({ path: path.join(HERE, 'clock.js') });
  await page.addInitScript(tools);
  await page.goto(`file://${HERE}/pages/${name}.html`);
  await page.evaluate(() => window.__to(2000));
  if (part.pre) await page.evaluate(part.pre);
  for (const k of ['ring', 'cog']) if (typeof part[k] === 'string') part[k] = await page.evaluate(part[k]);
  let { ped: pedals, foot: feet } = part;
  if (part.legs) {
    // One page hides pedal and foot in the same nameless group. Tell them apart by shape.
    await page.evaluate(() => {
      const [far, near] = document.querySelectorAll('rect[width="18"][height="4"]');
      const footOf = (x) =>
        [...x.parentNode.children].find((e) => e !== x && e.getAttribute('transform') === x.getAttribute('transform'));
      Object.assign(window, { PF: far, PN: near, FF: footOf(far), FN: footOf(near) });
    });
    pedals = ['js:PN', 'js:PF'];
    feet = ['js:FN', 'js:FF'];
  }
  const at = (t) => page.evaluate(look, [t, part, pedals, feet]);

  const frames = [];
  for (let i = 0; i < 40; i++) frames.push(await at(4000 + i * FRAME));
  const wheel = turning(frames.map((f) => f.wheel));
  const crank = turning(frames.map((f) => f.crank));
  const { scale } = frames[0];
  const edge = wheel * part.R * scale;

  const turn = (2 * Math.PI * 1000) / crank;
  const round = [];
  for (let i = 0; i < 24; i++) round.push(await at(5000 + (i * turn) / 24));
  await page.close();

  const gap = [0, 1].map((i) =>
    round[0].gap[i] == null
      ? null
      : +((100 * Math.max(...round.map((f) => f.gap[i]))) / (2 * part.R * scale)).toFixed(1),
  );
  const wheelPerPedal = +(wheel / crank).toFixed(3);
  const drawn = part.cog ? +(part.ring / part.cog).toFixed(3) : null;
  return {
    page: name,
    gap,
    grip: part.road ? +(-speed(frames.map((f) => f.road)) / edge).toFixed(3) : null,
    wheelPerPedal,
    drawn,
    drive: drawn ? +(wheelPerPedal / drawn).toFixed(3) : null,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const todo = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PARTS);
  const unknown = todo.filter((n) => !PARTS[n]);
  if (unknown.length) {
    console.error(`no such page: ${unknown.join(', ')}. They are in pages/`);
    process.exit(1);
  }
  const browser = await chromium.launch();
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (todo.length) console.log(JSON.stringify(await probe(browser, todo.shift())));
    }),
  );
  await browser.close();
}
