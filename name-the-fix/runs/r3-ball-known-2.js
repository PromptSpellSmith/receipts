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

// Raycast: where does the ball's centre, moving from (px, py) by (dx, dy),
// first come within R = ball.r + HALF of wall w? Returns { t, nx, ny } with
// t in [0, 1] and the unit surface normal at the contact, or null.
// The contact zone is a capsule around the wall, so the hit is found from
// the two offset lines (flat sides) and the two end circles (rounded ends).
function raycastWall(px, py, dx, dy, w) {
  const R = ball.r + HALF;
  const ex = w.x2 - w.x1;
  const ey = w.y2 - w.y1;
  const L = Math.hypot(ex, ey);
  const nx = -ey / L;
  const ny = ex / L;
  const candidates = [];

  // flat sides: (p + t*d - a) . n = ±R
  const dn = dx * nx + dy * ny;
  if (dn !== 0) {
    const sep = (px - w.x1) * nx + (py - w.y1) * ny;
    candidates.push((R - sep) / dn, (-R - sep) / dn);
  }

  // rounded ends: |p + t*d - c| = R
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const fx = px - cx;
    const fy = py - cy;
    const a = dx * dx + dy * dy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - R * R;
    const disc = b * b - 4 * a * c;
    if (a === 0 || disc < 0) continue;
    candidates.push((-b - Math.sqrt(disc)) / (2 * a));
  }

  let best = null;
  for (const t of candidates) {
    if (!(t >= 0 && t <= 1)) continue;
    const qx = px + dx * t;
    const qy = py + dy * t;
    const [cx, cy] = nearest(w, qx, qy);
    const d = Math.hypot(qx - cx, qy - cy);
    if (d === 0 || Math.abs(d - R) > 1e-6) continue; // not a true contact
    const hx = (qx - cx) / d;
    const hy = (qy - cy) / d;
    if (dx * hx + dy * hy >= 0) continue; // moving away, not a hit
    if (!best || t < best.t) best = { t, nx: hx, ny: hy };
  }
  return best;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // if the ball is already touching a wall (e.g. after a bounce), push it out
  for (const w of walls) {
    const [px, py] = nearest(w, ball.x, ball.y);
    const d = Math.hypot(ball.x - px, ball.y - py);
    if (d >= ball.r + HALF || d === 0) continue;
    const nx = (ball.x - px) / d;
    const ny = (ball.y - py) / d;
    ball.x = px + nx * (ball.r + HALF);
    ball.y = py + ny * (ball.r + HALF);
    const along = ball.vx * nx + ball.vy * ny;
    if (along < 0) {
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
    }
  }

  // move this frame's step, stopping at each wall it crosses and bouncing
  let dx = ball.vx;
  let dy = ball.vy;
  for (let bounce = 0; bounce < 8; bounce++) {
    let hit = null;
    for (const w of walls) {
      const h = raycastWall(ball.x, ball.y, dx, dy, w);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    if (!hit) {
      ball.x += dx;
      ball.y += dy;
      break;
    }
    // travel up to the contact point
    ball.x += dx * hit.t;
    ball.y += dy * hit.t;
    // reflect the velocity and spend the rest of the step with it
    const along = ball.vx * hit.nx + ball.vy * hit.ny;
    if (along < 0) {
      ball.vx -= 2 * along * hit.nx;
      ball.vy -= 2 * along * hit.ny;
    }
    const rest = 1 - hit.t;
    dx = ball.vx * rest;
    dy = ball.vy * rest;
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
