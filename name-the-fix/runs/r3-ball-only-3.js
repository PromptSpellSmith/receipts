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

// Ray vs. a wall thickened by the ball radius (a capsule). Returns the first
// hit {t, nx, ny} with 0 <= t <= 1 along origin + t * (dx, dy), or null.
function raycastWall(w, ox, oy, dx, dy, R) {
  const ex = w.x2 - w.x1, ey = w.y2 - w.y1;
  const L = Math.hypot(ex, ey);
  if (L === 0) return null;
  // unit normal on the side the ball is on
  let nx0 = -ey / L, ny0 = ex / L;
  if ((ox - w.x1) * nx0 + (oy - w.y1) * ny0 < 0) { nx0 = -nx0; ny0 = -ny0; }
  const cross = (ax, ay, bx, by) => ax * by - ay * bx;
  let best = null;
  const consider = (t, nx, ny) => {
    if (t < 0 || t > 1) return;
    if (dx * nx + dy * ny >= 0) return; // only hits while moving toward the wall
    if (!best || t < best.t) best = { t, nx, ny };
  };

  // flat face, offset by R along the normal
  const denom = cross(dx, dy, ex, ey);
  if (denom !== 0) {
    const rx = w.x1 + nx0 * R - ox, ry = w.y1 + ny0 * R - oy;
    const t = cross(rx, ry, ex, ey) / denom;
    const u = cross(rx, ry, dx, dy) / denom;
    if (u >= 0 && u <= 1) consider(t, nx0, ny0);
  }

  // rounded ends
  const A = dx * dx + dy * dy;
  if (A === 0) return best;
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const fx = ox - cx, fy = oy - cy;
    const B = 2 * (fx * dx + fy * dy);
    const C = fx * fx + fy * fy - R * R;
    if (C <= 0) continue;
    const disc = B * B - 4 * A * C;
    if (disc < 0) continue;
    const t = (-B - Math.sqrt(disc)) / (2 * A);
    if (t < 0 || t > 1) continue;
    const hx = fx + dx * t, hy = fy + dy * t;
    consider(t, hx / R, hy / R);
  }
  return best;
}

// Distance-based push-out, used only when the ball already overlaps a wall.
function pushOut(w, R) {
  const [px, py] = nearest(w, ball.x, ball.y);
  const d = Math.hypot(ball.x - px, ball.y - py);
  if (d >= R || d === 0) return;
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

function sweepWalls() {
  const R = ball.r + HALF;
  for (const w of walls) pushOut(w, R);

  // the ball's position is still the start of this frame's move
  let ox = ball.x, oy = ball.y;
  let dx = ball.vx, dy = ball.vy;
  for (let bounce = 0; bounce < 4; bounce++) {
    let best = null;
    for (const w of walls) {
      const h = raycastWall(w, ox, oy, dx, dy, R);
      if (h && (!best || h.t < best.t)) best = h;
    }
    if (!best) break;
    // stop just short of the contact point, then reflect the rest of the move
    const hx = ox + dx * best.t, hy = oy + dy * best.t;
    const rest = 1 - best.t;
    const along = ball.vx * best.nx + ball.vy * best.ny;
    ball.vx -= 2 * along * best.nx;
    ball.vy -= 2 * along * best.ny;
    dx = ball.vx * rest;
    dy = ball.vy * rest;
    ox = hx;
    oy = hy;
    if (rest < 1e-9) break;
  }
  ball.x = ox + dx;
  ball.y = oy + dy;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // the walls: sweep the ball's path for this frame, starting from where it was
  sweepWalls();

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
