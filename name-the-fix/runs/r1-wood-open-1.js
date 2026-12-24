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

// Each tree takes the most open of many random spots, so the wood fills evenly
// without falling into rows. Then the most crowded trees move, one at a time,
// into the barest patches that are left.
const TRIES = 300;
const MOVES = 150;
const BORDER = 24; // while moving, a spot on the border counts as this far from a tree

function plant(seed) {
  const rnd = random(seed);
  const w = canvas.width - EDGE * 2;
  const h = canvas.height - EDGE * 2;
  const trees = [];

  // The most open of TRIES random spots, ignoring the tree being moved, if any.
  // Gaps are squared distances. While planting, distances wrap around the edges,
  // or the border would always look the most open and trees would line up on it.
  function openSpot(moving) {
    let best;
    let bestGap = -1;
    for (let n = 0; n < TRIES; n++) {
      const x = rnd() * w;
      const y = rnd() * h;
      let gap = moving ? (Math.min(x, y, w - x, h - y) + BORDER) ** 2 : Infinity;
      for (const t of trees) {
        if (gap <= bestGap) break;
        if (t === moving) continue;
        let dx = Math.abs(x + EDGE - t.x);
        let dy = Math.abs(y + EDGE - t.y);
        if (!moving) {
          dx = Math.min(dx, w - dx);
          dy = Math.min(dy, h - dy);
        }
        gap = Math.min(gap, dx * dx + dy * dy);
      }
      if (gap > bestGap) {
        bestGap = gap;
        best = { x: x + EDGE, y: y + EDGE };
      }
    }
    return best;
  }

  function mostCrowded() {
    let crowded;
    let least = Infinity;
    for (let i = 0; i < trees.length; i++) {
      for (let j = 0; j < i; j++) {
        const gap = (trees[i].x - trees[j].x) ** 2 + (trees[i].y - trees[j].y) ** 2;
        if (gap < least) {
          least = gap;
          crowded = trees[i];
        }
      }
    }
    return crowded;
  }

  for (let i = 0; i < COUNT; i++) trees.push(openSpot());
  for (let i = 0; i < MOVES; i++) {
    const tree = mostCrowded();
    Object.assign(tree, openSpot(tree));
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
