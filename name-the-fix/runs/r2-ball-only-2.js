// A cannon, a very fast ball and some thin walls. Click to shoot at the pointer.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const CANNON = { x: 60, y: 460 };
const SPEED = 58; // pixels per frame
const FLIGHT = 90; // frames
const MAX_BOUNCES = 32; // per frame, in case the ball is wedged in a corner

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

// Cast the ball's centre along its velocity against one wall. Growing the wall
// by the ball's radius turns it into a capsule, so the centre is just a ray.
// Returns the first hit { t, nx, ny }, t in frames, or null.
function castWall(w, maxT) {
  const { x, y, vx, vy } = ball;
  const reach = ball.r + HALF;
  const len = Math.hypot(w.x2 - w.x1, w.y2 - w.y1);
  const ux = len ? (w.x2 - w.x1) / len : 1;
  const uy = len ? (w.y2 - w.y1) / len : 0;
  const mx = x - w.x1;
  const my = y - w.y1;
  const along = mx * ux + my * uy;
  const alongV = vx * ux + vy * uy;

  // already touching: bounce now, but only if heading further in
  const s = Math.max(0, Math.min(len, along));
  const ox = mx - ux * s;
  const oy = my - uy * s;
  const d = Math.hypot(ox, oy);
  if (d < reach) {
    let nx = ox / d;
    let ny = oy / d;
    if (d < 1e-9) { // centre exactly on the wall: go back the way it came
      const side = vx * -uy + vy * ux > 0 ? -1 : 1;
      nx = -uy * side;
      ny = ux * side;
    }
    return vx * nx + vy * ny < 0 ? { t: 0, nx, ny, push: reach - d } : null;
  }

  let hit = null;
  // the flat side facing the ball
  const side = mx * -uy + my * ux < 0 ? -1 : 1;
  const nx = -uy * side;
  const ny = ux * side;
  const gap = mx * nx + my * ny - reach;
  const closing = -(vx * nx + vy * ny);
  if (gap >= 0 && closing > 0) {
    const t = gap / closing;
    const at = along + alongV * t;
    if (t <= maxT && at >= 0 && at <= len) hit = { t, nx, ny, push: 0 };
  }
  // the round ends
  const a = vx * vx + vy * vy;
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ex = x - cx;
    const ey = y - cy;
    const b = ex * vx + ey * vy;
    const disc = b * b - a * (ex * ex + ey * ey - reach * reach);
    if (b >= 0 || disc < 0) continue;
    const t = Math.max(0, (-b - Math.sqrt(disc)) / a);
    if (t > maxT || (hit && t >= hit.t)) continue;
    hit = { t, nx: (ex + vx * t) / reach, ny: (ey + vy * t) / reach, push: 0 };
  }
  return hit;
}

// The nearest thing the ball meets within maxT frames: a wall or a picture edge.
function cast(maxT) {
  let best = null;
  const consider = (hit) => {
    if (hit && hit.t <= maxT && (!best || hit.t < best.t)) best = hit;
  };
  const { x, y, vx, vy, r } = ball;
  if (vx < 0) consider({ t: Math.max(0, (r - x) / vx), nx: 1, ny: 0, push: 0 });
  if (vx > 0) consider({ t: Math.max(0, (canvas.width - r - x) / vx), nx: -1, ny: 0, push: 0 });
  if (vy < 0) consider({ t: Math.max(0, (r - y) / vy), nx: 0, ny: 1, push: 0 });
  if (vy > 0) consider({ t: Math.max(0, (canvas.height - r - y) / vy), nx: 0, ny: -1, push: 0 });
  for (const w of walls) consider(castWall(w, maxT));
  return best;
}

function keepInPicture() {
  ball.x = Math.max(ball.r, Math.min(canvas.width - ball.r, ball.x));
  ball.y = Math.max(ball.r, Math.min(canvas.height - ball.r, ball.y));
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;
  keepInPicture();

  // Travel to each hit in turn, bounce, and spend the rest of the frame.
  let time = 1;
  for (let i = 0; i < MAX_BOUNCES && time > 0; i++) {
    const hit = cast(time);
    const t = hit ? hit.t : time;
    ball.x += ball.vx * t;
    ball.y += ball.vy * t;
    time -= t;
    if (hit) {
      ball.x += hit.nx * hit.push;
      ball.y += hit.ny * hit.push;
      const into = ball.vx * hit.nx + ball.vy * hit.ny;
      ball.vx -= 2 * into * hit.nx;
      ball.vy -= 2 * into * hit.ny;
    }
    keepInPicture();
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
