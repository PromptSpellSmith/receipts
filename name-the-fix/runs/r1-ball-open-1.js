// A cannon, a very fast ball and some thin walls. Click to shoot at the pointer.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const CANNON = { x: 60, y: 460 };
const SPEED = 58; // pixels per frame
const FLIGHT = 90; // frames
const MAX_BOUNCES = 100; // per frame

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

// When (in frames) a ball moving from x, y first touches the wall: Infinity if never.
// The ball's centre is swept against the wall grown by the ball's radius, which is
// two straight faces with a round cap on each end.
function timeToWall(w, x, y, vx, vy) {
  const reach = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  // The distance to a wall never shrinks again once it is growing, so a ball
  // that is moving away cannot hit. This also stops it re-hitting after a bounce.
  if ((x - px) * vx + (y - py) * vy >= 0) return Infinity;
  if (Math.hypot(x - px, y - py) <= reach) return 0;

  let first = Infinity;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const length = Math.hypot(dx, dy);

  // the face on the ball's side
  const side = ((y - w.y1) * dx - (x - w.x1) * dy) / length;
  const closing = -Math.sign(side) * ((vy * dx - vx * dy) / length);
  if (closing > 0 && Math.abs(side) >= reach) {
    const t = (Math.abs(side) - reach) / closing;
    const along = ((x + vx * t - w.x1) * dx + (y + vy * t - w.y1) * dy) / length;
    if (along >= 0 && along <= length) first = t;
  }

  // the round ends
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = x - ex;
    const oy = y - ey;
    const a = vx * vx + vy * vy;
    const b = ox * vx + oy * vy;
    const root = b * b - a * (ox * ox + oy * oy - reach * reach);
    if (b < 0 && root >= 0) first = Math.min(first, Math.max(0, (-b - Math.sqrt(root)) / a));
  }
  return first;
}

// The first thing the ball touches within the given time: when, and which way it faces.
function firstHit(time) {
  const { x, y, vx, vy, r } = ball;
  let hit = null;
  const consider = (t, normal) => {
    if (t <= time && (!hit || t < hit.t)) hit = { t, normal };
  };

  // the edges of the picture
  if (vx < 0) consider(Math.max(0, (r - x) / vx), () => [1, 0]);
  if (vx > 0) consider(Math.max(0, (canvas.width - r - x) / vx), () => [-1, 0]);
  if (vy < 0) consider(Math.max(0, (r - y) / vy), () => [0, 1]);
  if (vy > 0) consider(Math.max(0, (canvas.height - r - y) / vy), () => [0, -1]);

  // the walls
  for (const w of walls) {
    consider(timeToWall(w, x, y, vx, vy), () => {
      const [px, py] = nearest(w, ball.x, ball.y);
      const d = Math.hypot(ball.x - px, ball.y - py);
      return [(ball.x - px) / d, (ball.y - py) / d];
    });
  }
  return hit;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // Travel from bounce to bounce until the frame's time is used up. If the ball
  // is wedged in a very tight corner it gives up for this frame, still outside the walls.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const hit = firstHit(time);
    const t = hit ? hit.t : time;
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    time -= t;
    trail.push([ball.x, ball.y]);
    if (!hit) break;
    const [nx, ny] = hit.normal();
    const along = ball.vx * nx + ball.vy * ny;
    ball.vx -= 2 * along * nx;
    ball.vy -= 2 * along * ny;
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
