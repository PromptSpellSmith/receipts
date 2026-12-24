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

function cross(ax, ay, bx, by) {
  return ax * by - ay * bx;
}

// Raycast: the first t in [0, 1] at which the point (px, py) + t * (dx, dy)
// touches the wall's capsule (the segment grown by ball.r + HALF), or null.
function raycastWall(w, px, py, dx, dy) {
  const R = ball.r + HALF;
  const ex = w.x2 - w.x1;
  const ey = w.y2 - w.y1;
  const len = Math.hypot(ex, ey);
  let best = null;
  const take = (t) => { if (t !== null && t >= 0 && t <= 1 && (best === null || t < best)) best = t; };

  // the two round ends
  const a = dx * dx + dy * dy;
  if (a > 0) {
    for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
      const fx = px - cx;
      const fy = py - cy;
      const b = 2 * (fx * dx + fy * dy);
      const c = fx * fx + fy * fy - R * R;
      const disc = b * b - 4 * a * c;
      if (disc < 0) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      if (c > 0) take(t); // starting outside: first contact
    }
  }

  // the two long sides, offset along the normal by R
  const nx = -ey / len;
  const ny = ex / len;
  for (const s of [1, -1]) {
    const qx = w.x1 + s * R * nx - px;
    const qy = w.y1 + s * R * ny - py;
    const denom = cross(dx, dy, ex, ey);
    if (Math.abs(denom) < 1e-12) continue;
    const t = cross(qx, qy, ex, ey) / denom;
    const u = cross(qx, qy, dx, dy) / denom;
    if (u >= 0 && u <= 1) take(t);
  }
  return best;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;
  const startX = ball.x;
  const startY = ball.y;
  let endX = ball.x + ball.vx;
  let endY = ball.y + ball.vy;
  ball.x = endX;
  ball.y = endY;

  // the edges of the picture
  if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
  if (ball.x > canvas.width - ball.r) { ball.x = canvas.width - ball.r; ball.vx = -Math.abs(ball.vx); }
  if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
  if (ball.y > canvas.height - ball.r) { ball.y = canvas.height - ball.r; ball.vy = -Math.abs(ball.vy); }

  // the walls: sweep the path of this frame, bounce at the first contact,
  // then carry the rest of the frame's motion along the new direction
  let x0 = startX;
  let y0 = startY;
  let tx = ball.x;
  let ty = ball.y;
  for (let bounce = 0; bounce < 8; bounce++) {
    let hit = null;
    for (const w of walls) {
      const t = raycastWall(w, x0, y0, tx - x0, ty - y0);
      if (t !== null && (hit === null || t < hit.t)) hit = { t, w };
    }
    if (hit === null) break;

    const cx = x0 + (tx - x0) * hit.t;
    const cy = y0 + (ty - y0) * hit.t;
    const remaining = 1 - hit.t;
    const [px, py] = nearest(hit.w, cx, cy);
    const d = Math.hypot(cx - px, cy - py);
    if (d === 0) break;
    const nx = (cx - px) / d;
    const ny = (cy - py) / d;
    const along = ball.vx * nx + ball.vy * ny;
    if (along < 0) {
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
    }
    x0 = cx;
    y0 = cy;
    tx = cx + ball.vx * remaining;
    ty = cy + ball.vy * remaining;
  }
  ball.x = tx;
  ball.y = ty;

  // any remaining overlap (e.g. a ball that started inside a wall)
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
