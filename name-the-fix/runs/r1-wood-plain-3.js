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

// Trees go in at random spots, but never closer than `gap` to one another.
// When no free spot turns up the gap shrinks a little, so the last trees fill
// the remaining holes and the wood ends up even without lining up in rows.
// Distances wrap around the edges; otherwise trees crowd along the border.
function plant(seed) {
  const rnd = random(seed);
  const trees = [];
  const w = canvas.width - EDGE * 2;
  const h = canvas.height - EDGE * 2;
  const wrap = (d, size) => Math.min(Math.abs(d), size - Math.abs(d));
  let gap = 40;
  let misses = 0;
  while (trees.length < COUNT) {
    const x = EDGE + rnd() * w;
    const y = EDGE + rnd() * h;
    if (trees.every((t) => Math.hypot(wrap(t.x - x, w), wrap(t.y - y, h)) >= gap)) {
      trees.push({ x, y });
      misses = 0;
    } else if (++misses >= 400) {
      gap *= 0.99;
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
