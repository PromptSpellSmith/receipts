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
const MAX_BOUNCES = 100; // per frame; a safety limit for very tight corners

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

// When, in frames from now, the moving ball first touches a wall (Infinity if never).
// To the centre of the ball, a wall is a capsule: two sides and two round ends.
function timeToWall(w, reach) {
  const { x, y, vx, vy } = ball;
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d === 0) return Infinity;
  // already touching: it only counts if the ball is moving further in
  if (d <= reach) return (x - px) * vx + (y - py) * vy < 0 ? 0 : Infinity;

  let first = Infinity;

  // the sides
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);
  if (len > 0) {
    const offset = ((y - w.y1) * dx - (x - w.x1) * dy) / len;
    const closing = -Math.sign(offset) * (vy * dx - vx * dy) / len;
    if (closing > 0 && Math.abs(offset) >= reach) {
      const t = (Math.abs(offset) - reach) / closing;
      const along = ((x + vx * t - w.x1) * dx + (y + vy * t - w.y1) * dy) / len;
      if (along >= 0 && along <= len) first = t;
    }
  }

  // the ends
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const mx = x - ex;
    const my = y - ey;
    const a = vx * vx + vy * vy;
    const b = mx * vx + my * vy;
    const c = mx * mx + my * my - reach * reach;
    const disc = b * b - a * c;
    if (b < 0 && disc >= 0) first = Math.min(first, Math.max(0, (-b - Math.sqrt(disc)) / a));
  }
  return first;
}

// The same for the edges of the picture, along one axis.
function timeToEdge(p, v, size) {
  if (v === 0) return Infinity;
  return Math.max(0, ((v < 0 ? ball.r : size - ball.r) - p) / v);
}

// Move the ball through one frame, stopping at each contact to bounce and then
// using up the rest of the frame, so nothing is skipped and no speed is lost.
function update() {
  if (ball.left <= 0) return;
  ball.left--;

  const reach = ball.r + HALF;
  let time = 1;
  for (let bounces = 0; bounces < MAX_BOUNCES && time > 0; bounces++) {
    const tx = timeToEdge(ball.x, ball.vx, canvas.width);
    const ty = timeToEdge(ball.y, ball.vy, canvas.height);
    let t = Math.min(time, tx, ty);
    let hit = null;
    for (const w of walls) {
      const tw = timeToWall(w, reach);
      if (tw < t) { t = tw; hit = w; }
    }

    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    time -= t;

    if (hit) {
      const [px, py] = nearest(hit, ball.x, ball.y);
      const d = Math.hypot(ball.x - px, ball.y - py);
      const nx = (ball.x - px) / d;
      const ny = (ball.y - py) / d;
      const along = ball.vx * nx + ball.vy * ny;
      if (along < 0) {
        ball.vx -= 2 * along * nx;
        ball.vy -= 2 * along * ny;
      }
    } else {
      if (tx === t) { ball.x = ball.vx < 0 ? ball.r : canvas.width - ball.r; ball.vx = -ball.vx; }
      if (ty === t) { ball.y = ball.vy < 0 ? ball.r : canvas.height - ball.r; ball.vy = -ball.vy; }
    }
    trail.push([ball.x, ball.y]);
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
