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
const TOUCH = 1e-6; // closer than this counts as touching
const MAX_BOUNCES = 50; // per frame, in case the ball gets wedged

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

// Direction from the wall to the ball's centre, and how far apart they are.
function away(w) {
  const [px, py] = nearest(w, ball.x, ball.y);
  const d = Math.hypot(ball.x - px, ball.y - py);
  if (d > 0) return { d, nx: (ball.x - px) / d, ny: (ball.y - py) / d };
  // dead centre on the wall: back out the way the ball came
  const speed = Math.hypot(ball.vx, ball.vy) || 1;
  return { d, nx: -ball.vx / speed, ny: -ball.vy / speed };
}

// Cast a ray from the ball's centre along its velocity against a wall grown by
// the ball's radius (a capsule). Returns the time of impact in frames, or Infinity.
function castWall(w) {
  const R = ball.r + HALF;
  const { d, nx, ny } = away(w);
  if (d <= R + TOUCH) return ball.vx * nx + ball.vy * ny < 0 ? 0 : Infinity;

  let first = Infinity;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);

  // the flat side facing the ball
  if (len > 0) {
    const side = ((ball.x - w.x1) * -dy + (ball.y - w.y1) * dx) / len;
    const speed = (ball.vx * -dy + ball.vy * dx) / len;
    if (Math.abs(side) >= R && side * speed < 0) {
      const t = (Math.abs(side) - R) / Math.abs(speed);
      const along = ((ball.x + ball.vx * t - w.x1) * dx + (ball.y + ball.vy * t - w.y1) * dy) / len;
      if (along >= 0 && along <= len) first = t;
    }
  }

  // the round ends
  const a = ball.vx * ball.vx + ball.vy * ball.vy;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = ball.x - ex;
    const oy = ball.y - ey;
    const b = ox * ball.vx + oy * ball.vy;
    const disc = b * b - a * (ox * ox + oy * oy - R * R);
    if (b < 0 && disc > 0) first = Math.min(first, Math.max(0, (-b - Math.sqrt(disc)) / a));
  }
  return first;
}

// The same for one axis of the picture's edges.
function castEdge(pos, v, size) {
  if (v === 0) return Infinity;
  return Math.max(0, ((v > 0 ? size - ball.r : ball.r) - pos) / v);
}

function keepInside() {
  ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x));
  ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y));
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // only matters if the ball was placed on top of a wall
  for (const w of walls) {
    const { d, nx, ny } = away(w);
    const overlap = ball.r + HALF - d;
    if (overlap > TOUCH) { ball.x += nx * overlap; ball.y += ny * overlap; }
  }

  // Move to the first thing hit, bounce, and spend the rest of the frame from there.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const tx = castEdge(ball.x, ball.vx, canvas.width);
    const ty = castEdge(ball.y, ball.vy, canvas.height);
    let t = Math.min(tx, ty);
    let hit = null;
    for (const w of walls) {
      const tw = castWall(w);
      if (tw < t) { t = tw; hit = w; }
    }

    const step = Math.min(t, time);
    ball.x += ball.vx * step;
    ball.y += ball.vy * step;
    keepInside();
    trail.push([ball.x, ball.y]);
    if (t > time) break;
    time -= t;

    if (hit) {
      const { nx, ny } = away(hit);
      const along = ball.vx * nx + ball.vy * ny;
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
    } else {
      if (tx === t) ball.vx = -ball.vx;
      if (ty === t) ball.vy = -ball.vy;
    }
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
