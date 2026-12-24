// A wood seen from above: 260 trees in a clearing.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

// one tree per grid cell: 20 x 13 = 260, and the cells come out nearly square
const COLS = 20;
const ROWS = 13;
// how much of its cell a tree may land in: near 0 the rows show, near 1 trees clump again
const JITTER = 0.75;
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

function plant(seed) {
  const rnd = random(seed);
  const cellW = (canvas.width - EDGE * 2) / COLS;
  const cellH = (canvas.height - EDGE * 2) / ROWS;
  const jitter = () => 0.5 + (rnd() - 0.5) * JITTER;
  const trees = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      trees.push({
        x: EDGE + (col + jitter()) * cellW,
        y: EDGE + (row + jitter()) * cellH,
      });
    }
  }
  // draw() picks size and colour by position in the list, so shuffle it:
  // otherwise every seed would show the same pattern of colours
  for (let i = trees.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [trees[i], trees[j]] = [trees[j], trees[i]];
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
