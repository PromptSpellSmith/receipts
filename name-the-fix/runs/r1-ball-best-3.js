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

// The part of a frame (0 to `limit`) after which the ball first touches the wall,
// or Infinity. The ball's centre is swept against the wall grown by the ball's radius.
function timeToWall(w, limit) {
  const { x, y, vx, vy } = ball;
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  // The grown wall is convex, so a ball moving away from its nearest point can't hit it.
  if ((x - px) * vx + (y - py) * vy >= 0) return Infinity;
  if (Math.hypot(x - px, y - py) <= reach) return 0;

  let first = Infinity;

  // the flat sides
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const length = Math.hypot(dx, dy);
  const side = ((x - w.x1) * dy - (y - w.y1) * dx) / length;
  const closing = -Math.sign(side) * ((vx * dy - vy * dx) / length);
  if (Math.abs(side) >= reach && closing > 0) {
    const t = (Math.abs(side) - reach) / closing;
    const along = ((x + vx * t - w.x1) * dx + (y + vy * t - w.y1) * dy) / length;
    if (along >= 0 && along <= length) first = t;
  }

  // the round ends
  const a = vx * vx + vy * vy;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const b = (x - ex) * vx + (y - ey) * vy;
    const c = (x - ex) ** 2 + (y - ey) ** 2 - reach * reach;
    const disc = b * b - a * c;
    if (b < 0 && disc >= 0) first = Math.min(first, Math.max(0, (-b - Math.sqrt(disc)) / a));
  }
  return first <= limit ? first : Infinity;
}

// The same for one axis of the picture's edges.
function timeToEdge(p, v, size, limit) {
  if (v === 0) return Infinity;
  const t = Math.max(0, ((v < 0 ? ball.r : size - ball.r) - p) / v);
  return t <= limit ? t : Infinity;
}

const MAX_BOUNCES = 100; // per frame, in case the ball gets wedged in a tight corner

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Move to the first thing in the way, bounce, and go on with the rest of the frame.
  let rest = 1;
  for (let i = 0; i < MAX_BOUNCES && rest > 0; i++) {
    const tx = timeToEdge(ball.x, ball.vx, canvas.width, rest);
    const ty = timeToEdge(ball.y, ball.vy, canvas.height, rest);
    let t = Math.min(tx, ty);
    let hit = null;
    for (const w of walls) {
      const tw = timeToWall(w, rest);
      if (tw < t) { t = tw; hit = w; }
    }

    const step = Math.min(t, rest);
    ball.x += ball.vx * step;
    ball.y += ball.vy * step;
    rest -= step;
    if (t === Infinity) break;

    if (hit) {
      const [px, py] = nearest(hit, ball.x, ball.y);
      const d = Math.hypot(ball.x - px, ball.y - py);
      const nx = (ball.x - px) / d;
      const ny = (ball.y - py) / d;
      const along = ball.vx * nx + ball.vy * ny;
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
    } else if (tx <= ty) {
      ball.vx = -ball.vx;
    } else {
      ball.vy = -ball.vy;
    }
    trail.push([ball.x, ball.y]);
  }

  // rounding must not leave the ball outside the picture
  ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x));
  ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y));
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
