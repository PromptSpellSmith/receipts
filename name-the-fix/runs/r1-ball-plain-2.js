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
// Returns { t, nx, ny }: the time in frames and the direction to bounce, or null.
function hitWall(w) {
  const R = ball.r + HALF;
  const { x, y, vx, vy } = ball;

  // already touching: bounce now, unless it is on its way out
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d > 0 && d < R) {
    const nx = (x - px) / d;
    const ny = (y - py) / d;
    return vx * nx + vy * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let hit = null;
  const len = Math.hypot(w.x2 - w.x1, w.y2 - w.y1);

  // the long side facing the ball
  const ux = (w.x2 - w.x1) / len;
  const uy = (w.y2 - w.y1) / len;
  const side = (x - w.x1) * -uy + (y - w.y1) * ux < 0 ? -1 : 1;
  const nx = -uy * side;
  const ny = ux * side;
  const gap = (x - w.x1) * nx + (y - w.y1) * ny - R;
  const along = vx * nx + vy * ny;
  if (along < 0 && gap > -1e-6) {
    const t = Math.max(0, -gap / along);
    const s = (x + vx * t - w.x1) * ux + (y + vy * t - w.y1) * uy;
    if (s >= 0 && s <= len) hit = { t, nx, ny };
  }

  // the two round ends
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const mx = x - cx;
    const my = y - cy;
    const a = vx * vx + vy * vy;
    const b = mx * vx + my * vy;
    const disc = b * b - a * (mx * mx + my * my - R * R);
    if (b >= 0 || disc <= 0) continue;
    const t = Math.max(0, (-b - Math.sqrt(disc)) / a);
    if (!hit || t < hit.t) hit = { t, nx: (mx + vx * t) / R, ny: (my + vy * t) / R };
  }
  return hit;
}

// The same for the edges of the picture.
function hitEdge() {
  const { x, y, vx, vy, r } = ball;
  const hits = [];
  if (vx < 0) hits.push({ t: (r - x) / vx, nx: 1, ny: 0 });
  if (vx > 0) hits.push({ t: (canvas.width - r - x) / vx, nx: -1, ny: 0 });
  if (vy < 0) hits.push({ t: (r - y) / vy, nx: 0, ny: 1 });
  if (vy > 0) hits.push({ t: (canvas.height - r - y) / vy, nx: 0, ny: -1 });
  for (const h of hits) h.t = Math.max(0, h.t);
  return hits;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Go from bounce to bounce until the frame is used up, so nothing on the way
  // is skipped. The limit only matters if the ball is jammed between walls.
  let time = 1;
  for (let i = 0; i < 50 && time > 0; i++) {
    let first = null;
    for (const h of [...hitEdge(), ...walls.map(hitWall)]) {
      if (h && h.t <= time && (!first || h.t < first.t)) first = h;
    }
    const t = first ? first.t : time;
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    time -= t;
    if (first) {
      const along = ball.vx * first.nx + ball.vy * first.ny;
      ball.vx -= 2 * along * first.nx;
      ball.vy -= 2 * along * first.ny;
      trail.push([ball.x, ball.y]); // so the line shows the bounce itself
    }
  }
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
