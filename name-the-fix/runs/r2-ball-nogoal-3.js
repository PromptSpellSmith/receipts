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
  const t = Math.max(0, Math.min(1, ((x - w.x1) * dx + (y - w.y1) * dy) / (dx * dx + dy * dy || 1)));
  return [w.x1 + dx * t, w.y1 + dy * t];
}

// Each raycast follows the ball's center from its position along its velocity.
// It returns { t, nx, ny }: when it hits (1 = a whole frame) and the surface normal, or null.

// Against a circle; the ball starts outside it.
function castCircle(cx, cy, radius) {
  const ox = ball.x - cx;
  const oy = ball.y - cy;
  const a = ball.vx * ball.vx + ball.vy * ball.vy;
  const b = ox * ball.vx + oy * ball.vy;
  const disc = b * b - a * (ox * ox + oy * oy - radius * radius);
  if (b >= 0 || disc < 0) return null;
  const t = Math.max(0, (-b - Math.sqrt(disc)) / a);
  return { t, nx: (ox + ball.vx * t) / radius, ny: (oy + ball.vy * t) / radius };
}

// Against a wall grown by the ball's radius: two straight sides and two round ends.
function castWall(w) {
  const radius = ball.r + HALF;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const length = Math.hypot(dx, dy) || 1;

  // already touching: bounce now if moving in, otherwise let it leave
  const [px, py] = nearest(w, ball.x, ball.y);
  const d = Math.hypot(ball.x - px, ball.y - py);
  if (d <= radius + 1e-9) {
    const nx = d ? (ball.x - px) / d : -dy / length;
    const ny = d ? (ball.y - py) / d : dx / length;
    return ball.vx * nx + ball.vy * ny < 0 ? { t: 0, nx, ny } : null;
  }

  // the side facing the ball
  let nx = -dy / length;
  let ny = dx / length;
  let gap = (ball.x - w.x1) * nx + (ball.y - w.y1) * ny;
  if (gap < 0) { gap = -gap; nx = -nx; ny = -ny; }
  const along = ball.vx * nx + ball.vy * ny;
  if (gap > radius && along < 0) {
    const t = (radius - gap) / along;
    const x = ball.x + ball.vx * t - w.x1;
    const y = ball.y + ball.vy * t - w.y1;
    const s = (x * dx + y * dy) / (length * length);
    if (s >= 0 && s <= 1) return { t, nx, ny };
  }

  // the ends
  const one = castCircle(w.x1, w.y1, radius);
  const two = castCircle(w.x2, w.y2, radius);
  return one && two ? (one.t < two.t ? one : two) : one || two;
}

// Against the edges of the picture.
function castEdges() {
  const { x, y, vx, vy, r } = ball;
  const tx = vx ? Math.max(0, ((vx < 0 ? r : canvas.width - r) - x) / vx) : Infinity;
  const ty = vy ? Math.max(0, ((vy < 0 ? r : canvas.height - r) - y) / vy) : Infinity;
  return tx < ty ? { t: tx, nx: -Math.sign(vx), ny: 0 } : { t: ty, nx: 0, ny: -Math.sign(vy) };
}

const MAX_BOUNCES = 50; // per frame, in case the ball is wedged in a tight corner

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // go to the first thing hit, bounce, and carry on with what is left of the frame
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    let hit = castEdges();
    for (const w of walls) {
      const h = castWall(w);
      if (h && h.t < hit.t) hit = h;
    }
    const t = Math.min(hit.t, time);
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    trail.push([ball.x, ball.y]);
    if (hit.t >= time) break;
    time -= t;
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
