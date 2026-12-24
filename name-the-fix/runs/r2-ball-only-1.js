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
  const len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((x - w.x1) * dx + (y - w.y1) * dy) / len2));
  return [w.x1 + dx * t, w.y1 + dy * t];
}

// The casts below follow the ball's centre from (x, y) along (dx, dy) and return
// the first hit as { t, nx, ny }, or null. t is the fraction of (dx, dy) covered,
// from 0 to 1, and the normal points back towards the ball.

function castCircle(cx, cy, r, x, y, dx, dy) {
  const ox = x - cx;
  const oy = y - cy;
  const a = dx * dx + dy * dy;
  const b = ox * dx + oy * dy;
  if (b >= 0) return null; // moving away
  const disc = b * b - a * (ox * ox + oy * oy - r * r);
  if (disc < 0) return null;
  const t = (-b - Math.sqrt(disc)) / a;
  if (t < 0 || t > 1) return null;
  return { t, nx: (ox + dx * t) / r, ny: (oy + dy * t) / r };
}

// A ball hitting a wall is the same as its centre hitting the wall grown by the
// ball's radius: two straight sides and a round cap on each end.
function castWall(w, x, y, dx, dy) {
  const r = ball.r + HALF;

  // already touching: bounce here if heading in, otherwise let it leave
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d <= r) {
    if (d === 0) return null;
    const nx = (x - px) / d;
    const ny = (y - py) / d;
    return dx * nx + dy * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let hit = null;
  const wx = w.x2 - w.x1;
  const wy = w.y2 - w.y1;
  const len = Math.hypot(wx, wy);
  if (len > 0) {
    let nx = -wy / len;
    let ny = wx / len;
    let dist = (x - w.x1) * nx + (y - w.y1) * ny;
    if (dist < 0) { nx = -nx; ny = -ny; dist = -dist; }
    const along = dx * nx + dy * ny;
    const t = (r - dist) / along;
    if (along < 0 && t >= 0 && t <= 1) {
      const u = ((x + dx * t - w.x1) * wx + (y + dy * t - w.y1) * wy) / len;
      if (u >= 0 && u <= len) hit = { t, nx, ny };
    }
  }
  hit = closer(hit, castCircle(w.x1, w.y1, r, x, y, dx, dy));
  return closer(hit, castCircle(w.x2, w.y2, r, x, y, dx, dy));
}

// One edge of the picture; dist is how far the ball can still go towards it.
function castEdge(dist, nx, ny, dx, dy) {
  const along = dx * nx + dy * ny;
  if (along >= 0) return null;
  const t = Math.max(0, dist / -along);
  return t <= 1 ? { t, nx, ny } : null;
}

function closer(a, b) {
  return !a || (b && b.t < a.t) ? b : a;
}

function raycast(x, y, dx, dy) {
  let hit = castEdge(x - ball.r, 1, 0, dx, dy);
  hit = closer(hit, castEdge(canvas.width - ball.r - x, -1, 0, dx, dy));
  hit = closer(hit, castEdge(y - ball.r, 0, 1, dx, dy));
  hit = closer(hit, castEdge(canvas.height - ball.r - y, 0, -1, dx, dy));
  for (const w of walls) hit = closer(hit, castWall(w, x, y, dx, dy));
  return hit;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Go to the first hit, bounce, and spend the rest of the frame from there.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const dx = ball.vx * time;
    const dy = ball.vy * time;
    const hit = raycast(ball.x, ball.y, dx, dy);
    const t = hit ? hit.t : 1;
    ball.x += dx * t;
    ball.y += dy * t;
    trail.push([ball.x, ball.y]);
    if (!hit) break;
    const along = ball.vx * hit.nx + ball.vy * hit.ny;
    ball.vx -= 2 * along * hit.nx;
    ball.vy -= 2 * along * hit.ny;
    time *= 1 - t;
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
