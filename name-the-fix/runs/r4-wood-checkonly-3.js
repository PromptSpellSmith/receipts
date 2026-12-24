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

const GREENS = ['#4f7a4a', '#5d8a50', '#436b45', '#6f9a58', '#3b5f42'];
const GAP = 3; // minimum clear space between two tree canopies

const R_MAX = 15; // largest canopy radius (r is 11..15)

// Jittered grid: one tree per cell, offset randomly within its cell.
// The jitter is bounded so that the free space left in each cell after
// reserving two maximum canopies plus GAP is split between the two sides.
// Any two neighbouring trees are then at least 2*R_MAX + GAP apart along
// the axis joining them, so no two trees can overlap, by construction.
function plant(seed) {
  const rnd = random(seed);
  const areaW = canvas.width - EDGE * 2;
  const areaH = canvas.height - EDGE * 2;
  // column count: the divisor of COUNT closest to the ideal, so rows are full
  const ideal = Math.sqrt((COUNT * areaW) / areaH);
  const cols = [...Array(COUNT).keys()].map((k) => k + 1)
    .filter((k) => COUNT % k === 0)
    .reduce((best, k) => (Math.abs(k - ideal) < Math.abs(best - ideal) ? k : best));
  const rows = COUNT / cols;
  const cellW = areaW / cols;
  const cellH = areaH / rows;
  const slackX = cellW - 2 * R_MAX - GAP;
  const slackY = cellH - 2 * R_MAX - GAP;
  if (slackX < 0 || slackY < 0) throw new Error('cells too small for canopies');
  const trees = [];
  for (let i = 0; i < COUNT; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = EDGE + (col + 0.5) * cellW;
    const cy = EDGE + (row + 0.5) * cellH;
    const r = 11 + rnd() * 4;
    const c = GREENS[Math.floor(rnd() * GREENS.length)];
    const x = cx + (rnd() - 0.5) * slackX;
    const y = cy + (rnd() - 0.5) * slackY;
    trees.push({ x, y, r, c });
  }
  return trees;
}

function draw(trees) {
  ctx.fillStyle = '#dcd9ae';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const order = trees;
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
