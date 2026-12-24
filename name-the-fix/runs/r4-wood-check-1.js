// A wood seen from above: 260 trees in a clearing.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const COUNT = 260;
const EDGE = 20;
const seed = Number(new URLSearchParams(location.search).get('seed') || 1);

// the same seed always gives the same wood
function random(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Jittered grid: the usable area is split into COLS x ROWS cells (260 = 20 x 13),
// and each tree sits at a random point inside its own cell. Trees stay spread out
// without lining up in rows.
const COLS = 20;
const ROWS = 13;
const MAX_R = 15;             // largest crown radius drawn in draw() (11 + 4)
const MIN_GAP = 2 * MAX_R + 1; // centres at least this far apart never overlap

function plant(seed) {
  const rnd = random(seed);
  const cellW = (canvas.width - EDGE * 2) / COLS;
  const cellH = (canvas.height - EDGE * 2) / ROWS;
  const trees = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cx = EDGE + (col + 0.5) * cellW;
      const cy = EDGE + (row + 0.5) * cellH;
      // Full-cell jitter so the rows break up, not just a nudge around the grid.
      trees.push({
        x: cx + (rnd() * 2 - 1) * cellW * 0.5,
        y: cy + (rnd() * 2 - 1) * cellH * 0.5,
      });
    }
  }
  relax(trees);
  return trees;
}

// Push apart any pair of trees whose centres are closer than MIN_GAP,
// keeping every tree inside the clearing. Deterministic, so the same seed gives the same wood.
function relax(trees) {
  const lo = EDGE, hiX = canvas.width - EDGE, hiY = canvas.height - EDGE;
  for (let iter = 0; iter < 500; iter++) {
    let moved = false;
    for (let i = 0; i < trees.length; i++) {
      for (let j = i + 1; j < trees.length; j++) {
        const a = trees[i], b = trees[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d >= MIN_GAP) continue;
        moved = true;
        // Coincident centres: nudge along a fixed direction so they can separate.
        const ux = d > 1e-9 ? dx / d : 1, uy = d > 1e-9 ? dy / d : 0;
        const push = (MIN_GAP - d) / 2 + 0.01;
        a.x -= ux * push; a.y -= uy * push;
        b.x += ux * push; b.y += uy * push;
      }
    }
    for (const t of trees) {
      t.x = Math.min(hiX, Math.max(lo, t.x));
      t.y = Math.min(hiY, Math.max(lo, t.y));
    }
    if (!moved) break;
  }
}

const GREENS = ['#4f7a4a', '#5d8a50', '#436b45', '#6f9a58', '#3b5f42'];

function draw(trees) {
  ctx.fillStyle = '#dcd9ae';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const look = random(99);
  const order = trees.map((t) => ({ ...t, r: 11 + look() * 4, c: GREENS[Math.floor(look() * GREENS.length)] }));
  ctx.fillStyle = 'rgba(60, 66, 40, 0.28)';
  for (const t of order) {
    ctx.beginPath();
    ctx.arc(t.x + 5, t.y + 6, t.r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const t of order) {
    ctx.fillStyle = t.c;
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 220, 0.18)';
    ctx.beginPath();
    ctx.arc(t.x - t.r * 0.25, t.y - t.r * 0.3, t.r * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

const trees = plant(seed);
draw(trees);
window.wood = { trees };
