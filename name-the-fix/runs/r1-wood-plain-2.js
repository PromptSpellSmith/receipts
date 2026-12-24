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

// Drop trees at random, but never closer than `gap` to one already standing.
// When no free spot turns up, the wood is full at that gap, so ease it a little
// and carry on. This fills the bare patches without lining the trees up.
// Planting carries on past the edges, and only the trees inside are kept;
// otherwise trees would crowd into rows along the border.
function plant(seed) {
  const rnd = random(seed);
  const all = [];
  const trees = [];
  const beyond = 40;
  const left = EDGE;
  const top = EDGE;
  const right = canvas.width - EDGE;
  const bottom = canvas.height - EDGE;
  let gap = 40;
  let misses = 0;
  while (trees.length < COUNT) {
    const x = left - beyond + rnd() * (right - left + beyond * 2);
    const y = top - beyond + rnd() * (bottom - top + beyond * 2);
    if (all.every((t) => Math.hypot(t.x - x, t.y - y) >= gap)) {
      const tree = { x, y };
      all.push(tree);
      if (x >= left && x <= right && y >= top && y <= bottom) trees.push(tree);
      misses = 0;
    } else if (++misses === 500) {
      gap *= 0.98;
      misses = 0;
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
