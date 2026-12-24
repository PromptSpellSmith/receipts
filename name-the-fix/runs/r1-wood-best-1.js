// A wood seen from above: 260 trees in a clearing.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const COUNT = 260;
const EDGE = 20;
const SPACING = 34; // least distance between trees; tuned so a full wood holds about COUNT
const TRIES = 60; // spots tried around a tree before it counts as hemmed in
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

// Poisson disc sampling (Bridson): grow the wood outwards from one tree, trying
// spots between 1 and 2 spacings from a standing tree and keeping those with no
// neighbour closer than SPACING, until no tree has room beside it.
function scatter(rnd) {
  const w = canvas.width - EDGE * 2;
  const h = canvas.height - EDGE * 2;
  const cell = SPACING / Math.SQRT2; // so a cell holds one tree at most
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const grid = new Array(cols * rows);
  const trees = [];
  const active = [];

  const add = (x, y) => {
    const tree = { x: EDGE + x, y: EDGE + y };
    grid[Math.floor(y / cell) * cols + Math.floor(x / cell)] = tree;
    trees.push(tree);
    active.push(tree);
  };
  const fits = (x, y) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    for (let j = Math.max(0, cy - 2); j <= Math.min(rows - 1, cy + 2); j++) {
      for (let i = Math.max(0, cx - 2); i <= Math.min(cols - 1, cx + 2); i++) {
        const t = grid[j * cols + i];
        if (t && Math.hypot(t.x - EDGE - x, t.y - EDGE - y) < SPACING) return false;
      }
    }
    return true;
  };

  add(rnd() * w, rnd() * h);
  while (active.length) {
    const k = Math.floor(rnd() * active.length);
    const from = active[k];
    let placed = false;
    for (let n = 0; n < TRIES && !placed; n++) {
      const angle = rnd() * Math.PI * 2;
      const dist = SPACING * Math.sqrt(1 + 3 * rnd()); // even over the ring's area
      const x = from.x - EDGE + Math.cos(angle) * dist;
      const y = from.y - EDGE + Math.sin(angle) * dist;
      placed = fits(x, y);
      if (placed) add(x, y);
    }
    if (!placed) active.splice(k, 1);
  }
  return trees;
}

// A full wood holds about COUNT trees, give or take a few. Replant until it is
// exactly COUNT: cutting a bigger wood down to size would leave bare patches.
function plant(seed) {
  const rnd = random(seed);
  let trees;
  do trees = scatter(rnd); while (trees.length !== COUNT);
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
