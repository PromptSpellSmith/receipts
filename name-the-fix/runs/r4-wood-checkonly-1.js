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

// Trees have radius in [R_MIN, R_MAX). Each sits in its own grid cell, jittered
// so it stays at least R_MAX from the cell walls. Two neighbours therefore have
// centres at least 2 * R_MAX apart, so no two trees overlap.
const R_MIN = 11;
const R_MAX = 15;
const COLS = 20;
const ROWS = 13; // COLS * ROWS === COUNT

function plant(seed) {
  const rnd = random(seed);
  const cellW = (canvas.width - EDGE * 2) / COLS;
  const cellH = (canvas.height - EDGE * 2) / ROWS;
  const jitterX = cellW / 2 - R_MAX;
  const jitterY = cellH / 2 - R_MAX;
  const trees = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const cx = EDGE + (col + 0.5) * cellW;
      const cy = EDGE + (row + 0.5) * cellH;
      trees.push({
        x: cx + (rnd() * 2 - 1) * jitterX,
        y: cy + (rnd() * 2 - 1) * jitterY,
        r: R_MIN + rnd() * (R_MAX - R_MIN),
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
  const order = trees.map((t) => ({ ...t, c: GREENS[Math.floor(look() * GREENS.length)] }));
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
