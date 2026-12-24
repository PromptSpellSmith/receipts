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

// Trees go down at random spots, but never closer than `gap` to another tree.
// When no free spot turns up, the gap shrinks a little, so the last trees land
// in the biggest openings left. That spaces them evenly without lining them up.
// Gaps also count across opposite edges, as if they were WRAP pixels apart.
// Without this, trees line up along the border; with WRAP at 0, it goes bare.
const WRAP = 16;
function plant(seed) {
  const rnd = random(seed);
  const width = canvas.width - EDGE * 2;
  const height = canvas.height - EDGE * 2;
  const trees = [];
  const apart = (a, b, size) => Math.min(Math.abs(a - b), size + WRAP - Math.abs(a - b));
  let gap = 0.92 * Math.sqrt((width * height) / COUNT);
  while (trees.length < COUNT) {
    let planted = false;
    for (let tries = 0; tries < 1000 && !planted; tries++) {
      const x = EDGE + rnd() * width;
      const y = EDGE + rnd() * height;
      if (trees.every((t) => apart(t.x, x, width) ** 2 + apart(t.y, y, height) ** 2 >= gap * gap)) {
        trees.push({ x, y });
        planted = true;
      }
    }
    if (!planted) gap *= 0.99;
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
