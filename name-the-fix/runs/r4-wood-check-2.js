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

// Canopy radius is at most 15 (see draw), so centres 30 apart never overlap.
const MIN_GAP = 30;
const COLS = 21;
const ROWS = 13; // 273 cells; 13 of them stay empty to leave 260 trees

// A jittered grid: one tree per cell, placed at a random spot in its cell.
// Each cell's spot must keep MIN_GAP from trees already placed, so cells can
// be jittered freely without overlaps and without clumps.
function plant(seed) {
  const rnd = random(seed);
  const cw = (canvas.width - EDGE * 2) / COLS;
  const ch = (canvas.height - EDGE * 2) / ROWS;
  const gap2 = MIN_GAP * MIN_GAP;

  // Pick the empty cells: shuffle, then take cells with no empty neighbour,
  // so the bare patches stay one cell wide and are spread around.
  const order = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) order.push([c, r]);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const empty = new Set();
  const key = (c, r) => r * COLS + c;
  for (const [c, r] of order) {
    if (empty.size === order.length - COUNT) break;
    let touching = false;
    for (let dr = -1; dr <= 1 && !touching; dr++)
      for (let dc = -1; dc <= 1; dc++)
        if (empty.has(key(c + dc, r + dr))) { touching = true; break; }
    if (!touching) empty.add(key(c, r));
  }
  if (empty.size !== order.length - COUNT) throw new Error('could not pick empty cells');

  const trees = [];
  const free = (x, y) => trees.every((t) => (t.x - x) ** 2 + (t.y - y) ** 2 >= gap2);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (empty.has(key(c, r))) continue;
      const x0 = EDGE + c * cw;
      const y0 = EDGE + r * ch;
      let spot = null;
      for (let tries = 0; tries < 300 && !spot; tries++) {
        const x = x0 + rnd() * cw;
        const y = y0 + rnd() * ch;
        if (free(x, y)) spot = { x, y };
      }
      // Rare fallback: scan the cell for any free spot.
      for (let i = 0; i <= 40 && !spot; i++)
        for (let j = 0; j <= 40 && !spot; j++) {
          const x = x0 + (i / 40) * cw;
          const y = y0 + (j / 40) * ch;
          if (free(x, y)) spot = { x, y };
        }
      if (!spot) throw new Error('no room for a tree in cell ' + c + ',' + r);
      trees.push(spot);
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
