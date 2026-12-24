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

// Poisson disc sampling by dart throwing: a random spot is kept only if no tree
// stands within `gap` of it. When the wood is full at that gap, the gap shrinks a
// little and planting goes on, so it ends at exactly COUNT trees with no bare patches.
// Planting runs on past the borders and only the trees inside are kept; otherwise
// trees crowd against the borders in straight rows.
const START_GAP = 44;
const MISSES = 1500; // misses in a row that mean "full"
const SHRINK = 0.985;

function plant(seed) {
  const rnd = random(seed);
  const trees = [];
  const all = []; // trees, plus the unseen ones past the borders
  let gap = START_GAP;
  let misses = 0;
  while (trees.length < COUNT) {
    const x = EDGE - START_GAP + rnd() * (canvas.width - EDGE * 2 + START_GAP * 2);
    const y = EDGE - START_GAP + rnd() * (canvas.height - EDGE * 2 + START_GAP * 2);
    if (all.every((t) => (t.x - x) ** 2 + (t.y - y) ** 2 >= gap * gap)) {
      all.push({ x, y });
      const inside = x >= EDGE && x <= canvas.width - EDGE && y >= EDGE && y <= canvas.height - EDGE;
      if (inside) trees.push({ x, y });
      misses = 0;
    } else if (++misses === MISSES) {
      gap *= SHRINK;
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
