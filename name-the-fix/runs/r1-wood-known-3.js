// A wood seen from above: 260 trees in a clearing.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const COUNT = 260;
const EDGE = 20;
const COLS = 20;
const ROWS = COUNT / COLS; // 13, which makes the cells nearly square
const MIN_GAP = 30; // the widest tree is 30 across
const TRIES = 30;
const JITTER = 0.8; // share of its cell a tree can land in: 0 is an orchard, 1 leaves gaps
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

// A jittered grid: one tree per cell, at a random spot in it, so there are no
// bare patches and no visible rows. A spot too close to a tree already planted is
// drawn again, so neighbours don't clump across cell borders.
function plant(seed) {
  const rnd = random(seed);
  const cellW = (canvas.width - EDGE * 2) / COLS;
  const cellH = (canvas.height - EDGE * 2) / ROWS;
  // visit the cells in random order, or trees would all lean away from the first corner
  const cells = Array.from({ length: COUNT }, (_, i) => i);
  for (let i = COUNT - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [cells[i], cells[j]] = [cells[j], cells[i]];
  }
  const trees = [];
  for (const cell of cells) {
    const col = cell % COLS;
    const row = Math.floor(cell / COLS);
    let best = null;
    let bestGap = -1;
    for (let k = 0; k < TRIES && bestGap < MIN_GAP; k++) {
      const x = EDGE + (col + 0.5 + (rnd() - 0.5) * JITTER) * cellW;
      const y = EDGE + (row + 0.5 + (rnd() - 0.5) * JITTER) * cellH;
      const gap = Math.min(...trees.map((t) => Math.hypot(t.x - x, t.y - y)));
      if (gap > bestGap) {
        best = { x, y };
        bestGap = gap;
      }
    }
    trees.push(best);
  }
  return trees;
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
