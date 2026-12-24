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

// When does the ball, moving in a straight line, first touch this wall?
// Returns the time in frames (up to `max`) and the direction to bounce in, or null.
// A ball touching a wall is the same as its center being within `reach` of the wall's line.
function hitWall(w, max) {
  const { x, y, vx, vy } = ball;
  const reach = ball.r + HALF;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  let t = Infinity;

  if (d <= reach) {
    t = 0; // touching already
  } else {
    // the two long sides
    const side = ((x - w.x1) * -dy + (y - w.y1) * dx) / len;
    const toward = (vx * -dy + vy * dx) / len;
    if (Math.abs(side) >= reach && side * toward < 0) {
      const at = (Math.abs(side) - reach) / Math.abs(toward);
      const along = ((x + vx * at - w.x1) * dx + (y + vy * at - w.y1) * dy) / len;
      if (along >= 0 && along <= len) t = at;
    }
    // the two round ends
    for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
      const a = vx * vx + vy * vy;
      const b = (x - ex) * vx + (y - ey) * vy;
      const c = (x - ex) ** 2 + (y - ey) ** 2 - reach * reach;
      const root = b * b - a * c;
      if (b < 0 && root >= 0) t = Math.min(t, Math.max(0, c / (Math.sqrt(root) - b)));
    }
  }
  if (t > max) return null;

  const hx = x + vx * t;
  const hy = y + vy * t;
  const [qx, qy] = nearest(w, hx, hy);
  const gap = Math.hypot(hx - qx, hy - qy);
  let nx = (hx - qx) / gap;
  let ny = (hy - qy) / gap;
  if (gap === 0) { // exactly on the line: go back the way it came
    const sign = vx * -dy + vy * dx > 0 ? -1 : 1;
    nx = (sign * -dy) / len;
    ny = (sign * dx) / len;
  }
  return vx * nx + vy * ny < 0 ? { t, nx, ny } : null; // null if it is already leaving
}

// The same for the edges of the picture.
function hitEdge(max) {
  const { x, y, vx, vy, r } = ball;
  let hit = null;
  const check = (gap, speed, nx, ny) => {
    if (speed <= 0) return;
    const t = Math.max(0, gap / speed);
    if (t <= max && (!hit || t < hit.t)) hit = { t, nx, ny };
  };
  check(x - r, -vx, 1, 0);
  check(canvas.width - r - x, vx, -1, 0);
  check(y - r, -vy, 0, 1);
  check(canvas.height - r - y, vy, 0, -1);
  return hit;
}

const MAX_BOUNCES = 100; // per frame, in case the ball gets wedged in a corner

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Go to the first thing in the way, bounce, and carry on with what is left of the frame.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    let hit = hitEdge(time);
    for (const w of walls) {
      const h = hitWall(w, hit ? hit.t : time);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    const t = hit ? hit.t : time;
    ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x + ball.vx * t));
    ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y + ball.vy * t));
    time -= t;
    trail.push([ball.x, ball.y]);
    if (!hit) break;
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
