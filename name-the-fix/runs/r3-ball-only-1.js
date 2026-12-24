// A cannon, a very fast ball and some thin walls. Click to shoot at the pointer.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const CANNON = { x: 60, y: 460 };
const SPEED = 58; // pixels per frame
const FLIGHT = 90; // frames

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

const cross = (ax, ay, bx, by) => ax * by - ay * bx;

// The ball is a circle of radius R = ball.r + HALF swept along each wall.
// Returns the earliest hit of the ray p + t*d (0 <= t <= 1) with the wall's
// capsule (the set of points within R of the segment), or null.
function raycastWall(w, px, py, dx, dy, R) {
  let best = null;
  const consider = (t, nx, ny) => {
    if (t >= 0 && t <= 1 && (!best || t < best.t)) best = { t, nx, ny };
  };

  // the two round caps at the ends of the wall
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const fx = px - ex, fy = py - ey;
    const a = dx * dx + dy * dy;
    if (a === 0) continue;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - R * R;
    const disc = b * b - 4 * a * c;
    if (c < 0 || disc < 0) continue; // starting overlap is handled by pushOut
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    if (t < 0 || t > 1) continue;
    const hx = px + dx * t - ex, hy = py + dy * t - ey;
    const hl = Math.hypot(hx, hy);
    consider(t, hx / hl, hy / hl);
  }

  // the two flat sides, offset by R along the wall normal
  const wx = w.x2 - w.x1, wy = w.y2 - w.y1;
  const wl = Math.hypot(wx, wy);
  if (wl === 0) return best;
  const ux = wx / wl, uy = wy / wl;
  const nx = -uy, ny = ux; // unit normal
  for (const s of [1, -1]) {
    const sx = nx * s, sy = ny * s;
    // only the face the ball is in front of, and only when moving into it
    if ((px - w.x1) * sx + (py - w.y1) * sy <= 0) continue;
    if (dx * sx + dy * sy >= 0) continue;
    const qx = w.x1 + sx * R, qy = w.y1 + sy * R;
    const ex = w.x2 - w.x1, ey = w.y2 - w.y1; // offset segment direction
    const den = cross(dx, dy, ex, ey);
    if (Math.abs(den) < 1e-12) continue;
    const Wx = qx - px, Wy = qy - py;
    const t = cross(Wx, Wy, ex, ey) / den;
    const u = cross(Wx, Wy, dx, dy) / den;
    if (u < 0 || u > 1) continue;
    consider(t, sx, sy);
  }
  return best;
}

// If the ball already overlaps a wall (e.g. the shot started inside one),
// push it out to the surface so the sweep starts from a clean position.
function pushOut(R) {
  for (const w of walls) {
    const [px, py] = nearest(w, ball.x, ball.y);
    const d = Math.hypot(ball.x - px, ball.y - py);
    if (d >= R || d === 0) continue;
    const nx = (ball.x - px) / d;
    const ny = (ball.y - py) / d;
    ball.x = px + nx * R;
    ball.y = py + ny * R;
    const along = ball.vx * nx + ball.vy * ny;
    if (along < 0) {
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
    }
  }
}

const MAX_BOUNCES = 8;

function update() {
  if (ball.left <= 0) return;
  ball.left--;
  const R = ball.r + HALF;

  // move the ball for one frame, stopping and reflecting at each wall hit
  let left = 1; // fraction of this frame's motion still to do
  for (let i = 0; i <= MAX_BOUNCES && left > 0; i++) {
    pushOut(R);
    const dx = ball.vx * left, dy = ball.vy * left;
    let hit = null;
    for (const w of walls) {
      const h = raycastWall(w, ball.x, ball.y, dx, dy, R);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    if (!hit) {
      ball.x += dx;
      ball.y += dy;
      break;
    }
    ball.x += dx * hit.t;
    ball.y += dy * hit.t;
    left *= 1 - hit.t;
    const along = ball.vx * hit.nx + ball.vy * hit.ny;
    if (along < 0) {
      ball.vx -= 2 * along * hit.nx;
      ball.vy -= 2 * along * hit.ny;
    }
  }

  // the edges of the picture
  if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
  if (ball.x > canvas.width - ball.r) { ball.x = canvas.width - ball.r; ball.vx = -Math.abs(ball.vx); }
  if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
  if (ball.y > canvas.height - ball.r) { ball.y = canvas.height - ball.r; ball.vy = -Math.abs(ball.vy); }

  trail.push([ball.x, ball.y]);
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
