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

// When (0..1 along the move mx, my) does the ball first touch this wall, and
// which way does the wall push it? Null if it doesn't.
function hitWall(w, mx, my) {
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, ball.x, ball.y);
  const d = Math.hypot(ball.x - px, ball.y - py);
  if (d <= reach) {
    // already touching: bounce only if it is heading further in
    if (d === 0) return null;
    const nx = (ball.x - px) / d;
    const ny = (ball.y - py) / d;
    return mx * nx + my * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let t = Infinity;

  // the flat side facing the ball
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);
  const side = ((ball.x - w.x1) * -dy + (ball.y - w.y1) * dx) / len;
  const speed = (mx * -dy + my * dx) / len;
  if (Math.abs(side) >= reach && side * speed < 0) {
    const at = (Math.abs(side) - reach) / Math.abs(speed);
    const along = ((ball.x + mx * at - w.x1) * dx + (ball.y + my * at - w.y1) * dy) / (len * len);
    if (along >= 0 && along <= 1) t = at;
  }

  // the round ends
  const a = mx * mx + my * my;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = ball.x - ex;
    const oy = ball.y - ey;
    const b = ox * mx + oy * my;
    const root = b * b - a * (ox * ox + oy * oy - reach * reach);
    if (b < 0 && root >= 0) t = Math.min(t, Math.max(0, (-b - Math.sqrt(root)) / a));
  }

  if (t > 1) return null;
  const x = ball.x + mx * t;
  const y = ball.y + my * t;
  const [qx, qy] = nearest(w, x, y);
  const q = Math.hypot(x - qx, y - qy);
  return { t, nx: (x - qx) / q, ny: (y - qy) / q };
}

// The same for the edges of the picture.
function hitEdge(mx, my) {
  let hit = null;
  const check = (gap, toward, nx, ny) => {
    if (toward <= 0) return;
    const t = Math.max(0, gap / toward);
    if (t <= 1 && (!hit || t < hit.t)) hit = { t, nx, ny };
  };
  check(ball.x - ball.r, -mx, 1, 0);
  check(canvas.width - ball.r - ball.x, mx, -1, 0);
  check(ball.y - ball.r, -my, 0, 1);
  check(canvas.height - ball.r - ball.y, my, 0, -1);
  return hit;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Go from bounce to bounce until the frame's distance is used up, so nothing
  // on the way is skipped. The limit is only for a ball wedged in a corner.
  let rest = 1;
  for (let i = 0; i < 100 && rest > 0; i++) {
    const mx = ball.vx * rest;
    const my = ball.vy * rest;
    let hit = hitEdge(mx, my);
    for (const w of walls) {
      const h = hitWall(w, mx, my);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    const t = hit ? hit.t : 1;
    ball.x += mx * t;
    ball.y += my * t;
    trail.push([ball.x, ball.y]);
    if (!hit) break;
    rest *= 1 - t;
    const along = ball.vx * hit.nx + ball.vy * hit.ny;
    ball.vx -= 2 * along * hit.nx;
    ball.vy -= 2 * along * hit.ny;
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
