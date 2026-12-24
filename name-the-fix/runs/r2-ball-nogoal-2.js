// A cannon, a very fast ball and some thin walls. Click to shoot at the pointer.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const CANNON = { x: 60, y: 460 };
const SPEED = 58; // pixels per frame
const FLIGHT = 90; // frames
const MAX_BOUNCES = 50; // per frame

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

// Cast a ray from the ball's centre along its velocity against a wall grown by
// the ball's radius (a capsule). Returns the time of the hit in frames, or
// Infinity. Because the wall is grown, the ray stands in for the whole ball.
function castWall(w) {
  const { x, y, vx, vy } = ball;
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d <= reach) {
    // already touching: a hit now if moving closer, otherwise it is leaving
    return d === 0 || vx * (x - px) + vy * (y - py) < 0 ? 0 : Infinity;
  }
  let first = Infinity;

  // the long side that faces the ball
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);
  if (len > 0) {
    let nx = -dy / len;
    let ny = dx / len;
    let away = (x - w.x1) * nx + (y - w.y1) * ny;
    if (away < 0) { nx = -nx; ny = -ny; away = -away; }
    const closing = -(vx * nx + vy * ny);
    if (away >= reach && closing > 0) {
      const t = (away - reach) / closing;
      const s = ((x + vx * t - w.x1) * dx + (y + vy * t - w.y1) * dy) / (len * len);
      if (s >= 0 && s <= 1) first = t;
    }
  }

  // the round ends
  const a = vx * vx + vy * vy;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = x - ex;
    const oy = y - ey;
    const b = ox * vx + oy * vy;
    const disc = b * b - a * (ox * ox + oy * oy - reach * reach);
    if (b < 0 && disc >= 0) first = Math.min(first, Math.max(0, (-b - Math.sqrt(disc)) / a));
  }
  return first;
}

// The direction that points from the wall to the ball.
function wallNormal(w) {
  const [px, py] = nearest(w, ball.x, ball.y);
  const d = Math.hypot(ball.x - px, ball.y - py);
  if (d > 0) return [(ball.x - px) / d, (ball.y - py) / d];
  // the centre is exactly on the wall: go back the way it came
  const speed = Math.hypot(ball.vx, ball.vy) || 1;
  return [-ball.vx / speed, -ball.vy / speed];
}

// The first thing the ball meets within `time` frames, or null.
function firstHit(time) {
  let hit = null;
  const consider = (t, wall, normal) => {
    if (t <= time && (!hit || t < hit.t)) hit = { t, wall, normal };
  };
  for (const w of walls) consider(castWall(w), w, null);

  // the edges of the picture
  const { x, y, vx, vy, r } = ball;
  if (vx < 0) consider((r - x) / vx, null, [1, 0]);
  if (vx > 0) consider((canvas.width - r - x) / vx, null, [-1, 0]);
  if (vy < 0) consider((r - y) / vy, null, [0, 1]);
  if (vy > 0) consider((canvas.height - r - y) / vy, null, [0, -1]);
  return hit;
}

function keepInside() {
  ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x));
  ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y));
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;
  keepInside();

  // Move from hit to hit until the frame's time is used up. If the ball is
  // squeezed into a corner and runs out of bounces, it waits for the next frame.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const hit = firstHit(time);
    const t = hit ? hit.t : time;
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    keepInside(); // rounding only
    time -= t;
    trail.push([ball.x, ball.y]);
    if (!hit) break;

    const [nx, ny] = hit.normal || wallNormal(hit.wall);
    const along = ball.vx * nx + ball.vy * ny;
    if (along < 0) {
      ball.vx -= 2 * along * nx;
      ball.vy -= 2 * along * ny;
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
