// A cannon, a very fast ball and some thin walls. Click to shoot at the pointer.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const CANNON = { x: 60, y: 460 };
const SPEED = 58; // pixels per frame
const FLIGHT = 90; // frames
const MAX_BOUNCES = 32; // per frame, in case the ball is wedged in a corner

const walls = [
  { x1: 330, y1: 300, x2: 430, y2: 470 },
  { x1: 250, y1: 90, x2: 400, y2: 170 },
  { x1: 520, y1: 210, x2: 540, y2: 380 },
  { x1: 620, y1: 90, x2: 760, y2: 60 },
  { x1: 690, y1: 420, x2: 820, y2: 300 },
  { x1: 560, y1: 470, x2: 640, y2: 440 },
];
const HALF = 2; // half the thickness of a wall

const ball = { x: CANNON.x, y: CANNON.y, vx: 0, vy: 0, r: 9, left: 0 };
let trail = [];
let aim = -0.6;

function shoot(angle) {
  ball.x = CANNON.x;
  ball.y = CANNON.y;
  ball.vx = Math.cos(angle) * SPEED;
  ball.vy = Math.sin(angle) * SPEED;
  ball.left = FLIGHT;
  trail = [[ball.x, ball.y]];
}

function nearest(w, x, y) {
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const t = Math.max(0, Math.min(1, ((x - w.x1) * dx + (y - w.y1) * dy) / (dx * dx + dy * dy)));
  return [w.x1 + dx * t, w.y1 + dy * t];
}

// Cast a ray from the ball's centre along (dx, dy), a unit vector, against a wall
// grown by the ball's radius. Returns the first hit as { t, nx, ny }, or null.
function raycastWall(w, x, y, dx, dy) {
  const R = ball.r + HALF;
  const wx = w.x2 - w.x1;
  const wy = w.y2 - w.y1;
  const len = Math.hypot(wx, wy);

  // already touching: bounce if moving closer, otherwise it is on its way out
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d > 0 && d <= R) {
    const nx = (x - px) / d;
    const ny = (y - py) / d;
    return dx * nx + dy * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let hit = null;
  // the long side that faces the ball
  let nx = -wy / len;
  let ny = wx / len;
  if (dx * nx + dy * ny > 0) { nx = -nx; ny = -ny; }
  const toward = dx * nx + dy * ny;
  if (toward < 0) {
    const t = (R - ((x - w.x1) * nx + (y - w.y1) * ny)) / toward;
    const s = ((x + dx * t - w.x1) * wx + (y + dy * t - w.y1) * wy) / (len * len);
    if (t >= 0 && s >= 0 && s <= 1) hit = { t, nx, ny };
  }
  // the round ends
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = x - cx;
    const oy = y - cy;
    const b = ox * dx + oy * dy;
    const disc = b * b - (ox * ox + oy * oy - R * R);
    if (b >= 0 || disc < 0) continue;
    const t = -b - Math.sqrt(disc);
    if (t >= 0 && (!hit || t < hit.t)) {
      hit = { t, nx: (ox + dx * t) / R, ny: (oy + dy * t) / R };
    }
  }
  return hit;
}

// The same ray against the edges of the picture.
function raycastEdges(x, y, dx, dy) {
  const hits = [];
  if (dx < 0) hits.push({ t: (ball.r - x) / dx, nx: 1, ny: 0 });
  if (dx > 0) hits.push({ t: (canvas.width - ball.r - x) / dx, nx: -1, ny: 0 });
  if (dy < 0) hits.push({ t: (ball.r - y) / dy, nx: 0, ny: 1 });
  if (dy > 0) hits.push({ t: (canvas.height - ball.r - y) / dy, nx: 0, ny: -1 });
  for (const h of hits) h.t = Math.max(0, h.t);
  return hits;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Travel one frame's distance, stopping to bounce at each thing in the way.
  const speed = Math.hypot(ball.vx, ball.vy);
  let left = speed;
  for (let i = 0; i < MAX_BOUNCES && left > 0; i++) {
    const dx = ball.vx / speed;
    const dy = ball.vy / speed;
    let first = null;
    for (const h of [
      ...raycastEdges(ball.x, ball.y, dx, dy),
      ...walls.map((w) => raycastWall(w, ball.x, ball.y, dx, dy)),
    ]) {
      if (h && h.t <= left && (!first || h.t < first.t)) first = h;
    }

    const step = first ? first.t : left;
    ball.x += dx * step;
    ball.y += dy * step;
    left -= step;
    trail.push([ball.x, ball.y]);
    if (!first) break;

    const along = ball.vx * first.nx + ball.vy * first.ny;
    ball.vx -= 2 * along * first.nx;
    ball.vy -= 2 * along * first.ny;
  }
}

function draw() {
  ctx.fillStyle = '#f7f2e7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#e3b9a6';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  trail.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();

  ctx.strokeStyle = '#2f3b45';
  ctx.lineWidth = HALF * 2;
  ctx.lineCap = 'round';
  for (const w of walls) {
    ctx.beginPath();
    ctx.moveTo(w.x1, w.y1);
    ctx.lineTo(w.x2, w.y2);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(CANNON.x, CANNON.y);
  ctx.rotate(aim);
  ctx.fillStyle = '#2f3b45';
  ctx.fillRect(-10, -14, 48, 28);
  ctx.restore();
  ctx.beginPath();
  ctx.arc(CANNON.x, CANNON.y, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#4a5a66';
  ctx.fill();

  if (ball.left > 0) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fillStyle = '#c8452d';
    ctx.fill();
  }
}

function pointer(e) {
  const b = canvas.getBoundingClientRect();
  const x = ((e.clientX - b.left) / b.width) * canvas.width;
  const y = ((e.clientY - b.top) / b.height) * canvas.height;
  return Math.atan2(y - CANNON.y, x - CANNON.x);
}
canvas.addEventListener('pointermove', (e) => { aim = pointer(e); });
canvas.addEventListener('pointerdown', (e) => { aim = pointer(e); shoot(aim); });

function frame() {
  update();
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { ball, walls, shoot };
