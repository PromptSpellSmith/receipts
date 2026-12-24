// Runs before the page's own code: time only moves when we say so.
(() => {
  let now = 0,
    id = 0;
  let q = new Map();
  const timers = new Map();
  const D = Date,
    base = 1766500000000;
  performance.now = () => now;
  window.Date = class extends D {
    constructor(...a) {
      a.length ? super(...a) : super(base + now);
    }
    static now() {
      return base + now;
    }
  };
  window.requestAnimationFrame = (f) => (q.set(++id, f), id);
  window.cancelAnimationFrame = (i) => q.delete(i);
  const st =
    (rep) =>
    (f, ms = 0, ...a) => (timers.set(++id, { f, a, at: now + Math.max(1, ms), rep: rep ? Math.max(1, ms) : 0 }), id);
  window.setTimeout = st(false);
  window.setInterval = st(true);
  window.clearTimeout = window.clearInterval = (i) => timers.delete(i);
  const errs = (window.__errs = []);
  const run = (f, ...a) => {
    try {
      f(...a);
    } catch (e) {
      errs.push(String(e));
    }
  };
  window.__to = (t) => {
    // in steps of 1/60 s, like a normal screen
    while (now < t - 1e-6) {
      now = Math.min(t, now + 1000 / 60);
      for (const [i, x] of [...timers])
        if (x.at <= now) {
          x.rep ? (x.at += x.rep) : timers.delete(i);
          if (typeof x.f === 'function') run(x.f, ...x.a);
        }
      const r = q;
      q = new Map();
      for (const f of r.values()) run(f, now);
    }
    for (const a of document.getAnimations()) {
      try {
        a.pause();
        a.currentTime = now;
      } catch {}
    }
    for (const s of document.querySelectorAll('svg'))
      if (!s.ownerSVGElement) {
        try {
          s.pauseAnimations();
          s.setCurrentTime(now / 1000);
        } catch {}
      }
    document.documentElement.getBoundingClientRect();
  };
  // helpers for the probes, all in screen pixels
  const el = (s) => (typeof s === 'string' ? document.querySelector(s) : s);
  window.__angle = (s) => {
    const m = el(s).getScreenCTM();
    return Math.atan2(m.b, m.a);
  };
  window.__pt = (s, x, y) => {
    const e = el(s),
      m = e.getScreenCTM();
    return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
  };
  window.__box = (s) => {
    const r = el(s).getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, cx: r.x + r.width / 2, cy: r.y + r.height / 2 };
  };
})();
