// A wood seen from above: 260 trees in a clearing.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const COUNT = 260;
const EDGE = 20;
const JITTER = 0.6;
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

// Jittered grid: one tree per cell, moved at random within the middle JITTER
// share of its cell. 0 is a rigid grid; 1 lets neighbours land on each other.
function plant(seed) {
  const rnd = random(seed);
  const trees = [];
  const width = canvas.width - EDGE * 2;
  const height = canvas.height - EDGE * 2;
  // roughly square cells; if COUNT doesn't divide evenly, some rows get one more
  const rows = Math.max(1, Math.round(Math.sqrt((COUNT * height) / width)));
  const jitter = () => 0.5 + (rnd() - 0.5) * JITTER;
  for (let row = 0; row < rows; row++) {
    const cols = Math.floor(((row + 1) * COUNT) / rows) - Math.floor((row * COUNT) / rows);
    for (let col = 0; col < cols; col++) {
      trees.push({
        x: EDGE + ((col + jitter()) * width) / cols,
        y: EDGE + ((row + jitter()) * height) / rows,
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
