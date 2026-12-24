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

// When does the ball, moving in a straight line, first touch wall w?
// Returns { t, nx, ny }, with t in frames and the normal pointing at the ball, or null.
function hitWall(w) {
  const { x, y, vx, vy } = ball;
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);

  // already touching: bounce now if moving closer, otherwise let it leave
  if (d > 0 && d <= reach) {
    const nx = (x - px) / d;
    const ny = (y - py) / d;
    return vx * nx + vy * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let hit = null;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);

  // the flat side facing the ball
  if (len > 0) {
    let nx = -dy / len;
    let ny = dx / len;
    let gap = (x - w.x1) * nx + (y - w.y1) * ny;
    if (gap < 0) { gap = -gap; nx = -nx; ny = -ny; }
    const along = vx * nx + vy * ny;
    if (gap > reach && along < 0) {
      const t = (gap - reach) / -along;
      const s = ((x + vx * t - w.x1) * dx + (y + vy * t - w.y1) * dy) / (len * len);
      if (s >= 0 && s <= 1) hit = { t, nx, ny };
    }
  }

  // the round ends
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = x - ex;
    const oy = y - ey;
    const a = vx * vx + vy * vy;
    const b = ox * vx + oy * vy;
    const c = ox * ox + oy * oy - reach * reach;
    const disc = b * b - a * c;
    if (b >= 0 || c < 0 || disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / a;
    if (!hit || t < hit.t) hit = { t, nx: (ox + vx * t) / reach, ny: (oy + vy * t) / reach };
  }
  return hit;
}

// The first thing the ball touches within the next `time` frames, or null.
function firstHit(time) {
  const { x, y, vx, vy, r } = ball;
  const hits = walls.map(hitWall);

  // the edges of the picture
  if (vx < 0) hits.push({ t: Math.max(0, (r - x) / vx), nx: 1, ny: 0 });
  if (vx > 0) hits.push({ t: Math.max(0, (canvas.width - r - x) / vx), nx: -1, ny: 0 });
  if (vy < 0) hits.push({ t: Math.max(0, (r - y) / vy), nx: 0, ny: 1 });
  if (vy > 0) hits.push({ t: Math.max(0, (canvas.height - r - y) / vy), nx: 0, ny: -1 });

  let first = null;
  for (const h of hits) if (h && h.t <= time && (!first || h.t < first.t)) first = h;
  return first;
}

const MAX_BOUNCES = 100; // per frame, so a ball stuck in a tight corner cannot hang the page

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Continuous collision detection: go to the first contact, bounce there,
  // then spend the rest of the frame travelling in the new direction.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const hit = firstHit(time);
    const t = hit ? hit.t : time;
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    time -= t;
    if (hit) {
      const along = ball.vx * hit.nx + ball.vy * hit.ny;
      ball.vx -= 2 * along * hit.nx;
      ball.vy -= 2 * along * hit.ny;
    }
    if (t > 0) trail.push([ball.x, ball.y]);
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
