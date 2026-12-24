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

// Cast a ray from the centre of the ball along (dx, dy) against a wall grown by
// the radius of the ball. Returns how far along the ray it hits (0 to 1), or
// Infinity if it doesn't.
function raycast(w, x, y, dx, dy) {
  const R = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  // already touching: only a hit if the ball is moving further in
  if (Math.hypot(x - px, y - py) <= R + 1e-6) {
    return (x - px) * dx + (y - py) * dy < 0 ? 0 : Infinity;
  }
  let hit = Infinity;

  // the long side facing the ball
  const wx = w.x2 - w.x1;
  const wy = w.y2 - w.y1;
  const len = Math.hypot(wx, wy);
  const nx = -wy / len;
  const ny = wx / len;
  const off = (x - w.x1) * nx + (y - w.y1) * ny;
  const t = (Math.sign(off) * R - off) / (dx * nx + dy * ny);
  if (t >= 0 && t <= 1) {
    const along = ((x + dx * t - w.x1) * wx + (y + dy * t - w.y1) * wy) / len;
    if (along >= 0 && along <= len) hit = t;
  }

  // the round ends
  const a = dx * dx + dy * dy;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const b = (x - ex) * dx + (y - ey) * dy;
    const c = (x - ex) ** 2 + (y - ey) ** 2 - R * R;
    const disc = b * b - a * c;
    if (b >= 0 || disc < 0) continue;
    const e = (-b - Math.sqrt(disc)) / a;
    if (e >= 0 && e <= 1) hit = Math.min(hit, e);
  }
  return hit;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // One frame of travel, split at every wall the ball meets on the way. The
  // limit only matters if the ball is wedged; it then waits for the next frame.
  let rest = 1;
  for (let i = 0; i < 50 && rest > 0; i++) {
    // where this move ends, kept inside the edges of the picture
    const tx = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x + ball.vx * rest));
    const ty = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y + ball.vy * rest));
    const dx = tx - ball.x;
    const dy = ty - ball.y;

    // the walls
    let first = Infinity;
    let wall = null;
    for (const w of walls) {
      const t = raycast(w, ball.x, ball.y, dx, dy);
      if (t < first) { first = t; wall = w; }
    }

    if (wall) {
      ball.x += dx * first;
      ball.y += dy * first;
      const [px, py] = nearest(wall, ball.x, ball.y);
      const d = Math.hypot(ball.x - px, ball.y - py);
      const nx = (ball.x - px) / d;
      const ny = (ball.y - py) / d;
      // bounce off the direction it really moved in, at the same speed
      const scale = Math.hypot(ball.vx, ball.vy) / Math.hypot(dx, dy);
      const along = dx * nx + dy * ny;
      ball.vx = (dx - 2 * along * nx) * scale;
      ball.vy = (dy - 2 * along * ny) * scale;
      rest *= 1 - first;
    } else {
      // the edges of the picture
      if (ball.x + ball.vx * rest < ball.r) ball.vx = Math.abs(ball.vx);
      else if (ball.x + ball.vx * rest > canvas.width - ball.r) ball.vx = -Math.abs(ball.vx);
      if (ball.y + ball.vy * rest < ball.r) ball.vy = Math.abs(ball.vy);
      else if (ball.y + ball.vy * rest > canvas.height - ball.r) ball.vy = -Math.abs(ball.vy);
      ball.x = tx;
      ball.y = ty;
      rest = 0;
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
