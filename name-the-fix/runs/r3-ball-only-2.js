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

// Raycast from the ball's centre along (dx, dy) against one wall. The wall is
// grown by the ball radius plus the wall's half-thickness, so it is a capsule:
// a rectangle along the wall's sides plus a circle at each end. Returns the
// first hit as { t, nx, ny } where t is the fraction of the ray travelled and
// (nx, ny) is the surface normal at the hit, or null if nothing is hit.
function raycastWall(px, py, dx, dy, w) {
  const R = ball.r + HALF;
  const ux = w.x2 - w.x1;
  const uy = w.y2 - w.y1;
  const len = Math.hypot(ux, uy);
  const tx = ux / len;
  const ty = uy / len;
  const nx = -ty;
  const ny = tx;
  let best = null;
  const consider = (t, mx, my) => {
    if (t >= 0 && t <= 1 && (!best || t < best.t)) best = { t, nx: mx, ny: my };
  };

  // the two long sides, offset by R along the normal
  for (const sigma of [1, -1]) {
    const dist0 = (px - w.x1) * nx + (py - w.y1) * ny - sigma * R; // > 0 means outside this side
    const approach = (dx * nx + dy * ny) * sigma; // < 0 means moving towards this side
    if (dist0 * sigma <= 0 || approach >= 0) continue;
    const t = -dist0 / (dx * nx + dy * ny);
    const hx = px + dx * t;
    const hy = py + dy * t;
    const s = (hx - w.x1) * tx + (hy - w.y1) * ty;
    if (s >= 0 && s <= len) consider(t, sigma * nx, sigma * ny);
  }

  // the two round ends
  for (const [cx, cy] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const ox = px - cx;
    const oy = py - cy;
    const c = ox * ox + oy * oy - R * R;
    if (c <= 0) continue; // already inside this end
    const a = dx * dx + dy * dy;
    const b = 2 * (dx * ox + dy * oy);
    const disc = b * b - 4 * a * c;
    if (a === 0 || disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / (2 * a);
    if (t < 0 || t > 1) continue;
    const hx = px + dx * t;
    const hy = py + dy * t;
    const d = Math.hypot(hx - cx, hy - cy);
    consider(t, (hx - cx) / d, (hy - cy) / d);
  }
  return best;
}

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  // the walls: sweep the ball along this frame's path, bouncing at each hit
  let remaining = 1;
  for (let bounce = 0; bounce < 8 && remaining > 0; bounce++) {
    const dx = ball.vx * remaining;
    const dy = ball.vy * remaining;
    let hit = null;
    for (const w of walls) {
      const h = raycastWall(ball.x, ball.y, dx, dy, w);
      if (h && (!hit || h.t < hit.t)) hit = h;
    }
    if (!hit) {
      ball.x += dx;
      ball.y += dy;
      break;
    }
    // stop just in front of the wall, then reflect the velocity off it
    const EPS = 1e-7;
    ball.x += dx * hit.t + hit.nx * EPS;
    ball.y += dy * hit.t + hit.ny * EPS;
    const along = ball.vx * hit.nx + ball.vy * hit.ny;
    if (along < 0) {
      ball.vx -= 2 * along * hit.nx;
      ball.vy -= 2 * along * hit.ny;
    }
    remaining *= 1 - hit.t;
  }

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
