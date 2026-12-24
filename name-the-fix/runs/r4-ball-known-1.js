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

const cross = (ax, ay, bx, by) => ax * by - ay * bx;

// Raycast the ball's centre from (px, py) along (vx, vy) against one wall.
// The wall is treated as a capsule of radius R = ball.r + HALF, so the ball
// touches it when its centre is R away from the segment.
// Returns the earliest fraction t in [0, 1] of the move at which that happens, or null.
function sweep(w, px, py, vx, vy) {
  const R = ball.r + HALF;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  let best = null;
  const offer = (t) => { if (t >= 0 && t <= 1 && (best === null || t < best)) best = t; };

  // 1. the two long sides: offset lines at distance R from the wall
  const side = (px - w.x1) * nx + (py - w.y1) * ny;
  const s = side >= 0 ? 1 : -1;
  if (vx * nx * s + vy * ny * s < 0) { // moving towards that side
    const ox = w.x1 + nx * R * s - px;
    const oy = w.y1 + ny * R * s - py;
    const denom = cross(vx, vy, dx, dy);
    if (Math.abs(denom) > 1e-12) {
      const t = cross(ox, oy, dx, dy) / denom;
      const u = cross(ox, oy, vx, vy) / denom;
      if (u >= 0 && u <= 1) offer(t);
    }
  }

  // 2. the two round ends
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const fx = px - cx;
    const fy = py - cy;
    const a = vx * vx + vy * vy;
    const b = 2 * (fx * vx + fy * vy);
    const c = fx * fx + fy * fy - R * R;
    if (a === 0 || c < 0) continue; // not moving, or already inside
    const disc = b * b - 4 * a * c;
    if (disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    if (t < 0 || t > 1) continue;
    if ((fx + vx * t) * vx + (fy + vy * t) * vy < 0) offer(t); // entering, not leaving
  }
  return best;
}

function moveBall() {
  let remaining = 1; // share of this frame's move still to make
  for (let bounce = 0; bounce < 8 && remaining > 0; bounce++) {
    const mx = ball.vx * remaining;
    const my = ball.vy * remaining;
    let hit = null;
    let hitT = Infinity;
    for (const w of walls) {
      const t = sweep(w, ball.x, ball.y, mx, my);
      if (t !== null && t < hitT) { hitT = t; hit = w; }
    }
    if (!hit) {
      ball.x += mx;
      ball.y += my;
      return;
    }
    // stop at the contact point and bounce off the wall
    ball.x += mx * hitT;
    ball.y += my * hitT;
    const [px, py] = nearest(hit, ball.x, ball.y);
    const d = Math.hypot(ball.x - px, ball.y - py);
    if (d > 0) {
      const nx = (ball.x - px) / d;
      const ny = (ball.y - py) / d;
      const along = ball.vx * nx + ball.vy * ny;
      if (along < 0) {
        ball.vx -= 2 * along * nx;
        ball.vy -= 2 * along * ny;
      }
    }
    remaining *= 1 - hitT;
  }
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;
  moveBall();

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
