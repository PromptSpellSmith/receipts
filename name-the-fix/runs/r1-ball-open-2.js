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

// When the ball, moving by (dx, dy), first touches a wall: { t, nx, ny }, where t is
// the fraction of the move and n points from the wall to the ball. Null if it doesn't.
// A round ball meeting a round-ended wall is the same as the ball's centre meeting
// the wall grown by the ball's radius, so this is exact at any speed.
function hitWall(w, dx, dy) {
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, ball.x, ball.y);
  const ox = ball.x - px;
  const oy = ball.y - py;
  const d = Math.hypot(ox, oy);
  if (d === 0) {
    const l = Math.hypot(dx, dy);
    return { t: 0, nx: -dx / l, ny: -dy / l };
  }
  if (ox * dx + oy * dy >= 0) return null; // moving away
  if (d <= reach) return { t: 0, nx: ox / d, ny: oy / d };

  let hit = null;
  const consider = (t, nx, ny) => {
    if (t >= 0 && t <= 1 && (!hit || t < hit.t)) hit = { t, nx, ny };
  };

  // the long side facing the ball
  const wx = w.x2 - w.x1;
  const wy = w.y2 - w.y1;
  const len = Math.hypot(wx, wy);
  let nx = -wy / len;
  let ny = wx / len;
  let gap = (ball.x - w.x1) * nx + (ball.y - w.y1) * ny;
  if (gap < 0) { nx = -nx; ny = -ny; gap = -gap; }
  const closing = -(dx * nx + dy * ny);
  if (gap >= reach && closing > 0) {
    const t = (gap - reach) / closing;
    const along = ((ball.x + dx * t - w.x1) * wx + (ball.y + dy * t - w.y1) * wy) / len;
    if (along >= 0 && along <= len) consider(t, nx, ny);
  }

  // the round ends
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const cx = ball.x - ex;
    const cy = ball.y - ey;
    const a = dx * dx + dy * dy;
    const b = cx * dx + cy * dy;
    const disc = b * b - a * (cx * cx + cy * cy - reach * reach);
    if (b >= 0 || disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / a;
    consider(t, (cx + dx * t) / reach, (cy + dy * t) / reach);
  }
  return hit;
}

// The same for the edges of the picture.
function hitEdge(dx, dy) {
  const tx = dx < 0 ? (ball.r - ball.x) / dx : dx > 0 ? (canvas.width - ball.r - ball.x) / dx : Infinity;
  const ty = dy < 0 ? (ball.r - ball.y) / dy : dy > 0 ? (canvas.height - ball.r - ball.y) / dy : Infinity;
  const t = Math.max(0, Math.min(tx, ty));
  if (t > 1) return null;
  return tx < ty ? { t, nx: -Math.sign(dx), ny: 0 } : { t, nx: 0, ny: -Math.sign(dy) };
}

const MAX_BOUNCES = 100; // per frame; past this the ball waits for the next frame

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // go to the first thing in the way, bounce, and spend the rest of the frame from there
  let rest = 1;
  for (let i = 0; i < MAX_BOUNCES && rest > 0 && (ball.vx || ball.vy); i++) {
    const dx = ball.vx * rest;
    const dy = ball.vy * rest;
    let hit = hitEdge(dx, dy);
    for (const w of walls) {
      const h = hitWall(w, dx, dy);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    const t = hit ? hit.t : 1;
    ball.x += dx * t;
    ball.y += dy * t;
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
