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

// Jittered grid: one tree per cell, placed randomly within its cell.
// Trees have radius 11..15, so two centres must be at least 30px apart.
// With 43x40 cells, a jitter of +/-6 (x) and +/-5 (y) keeps every pair of
// neighbouring centres at least 30px apart, so no two trees overlap.
const COLS = 20;
const ROWS = 13; // COLS * ROWS === COUNT
const CELL_W = (canvas.width - EDGE * 2) / COLS;  // 43
const CELL_H = (canvas.height - EDGE * 2) / ROWS; // 40
const JITTER_X = 6;
const JITTER_Y = 5;

function plant(seed) {
  const rnd = random(seed);
  const trees = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cx = EDGE + (col + 0.5) * CELL_W;
      const cy = EDGE + (row + 0.5) * CELL_H;
      trees.push({
        x: cx + (rnd() * 2 - 1) * JITTER_X,
        y: cy + (rnd() * 2 - 1) * JITTER_Y,
      });
    }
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
