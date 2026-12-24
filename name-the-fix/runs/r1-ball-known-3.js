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

// Cast a ray from (x, y) along (mx, my) at a wall grown by the ball's radius, so
// the ball can be treated as a point. Returns the first touch as { t, nx, ny },
// with t from 0 to 1 along the ray and n pointing away from the wall, or null.
function raycast(w, x, y, mx, my) {
  const R = ball.r + HALF;
  const [px, py] = nearest(w, x, y);
  const d = Math.hypot(x - px, y - py);
  if (d <= R) {
    // already touching: a hit if moving further in, otherwise free to leave
    const nx = (x - px) / d;
    const ny = (y - py) / d;
    return mx * nx + my * ny < 0 ? { t: 0, nx, ny } : null;
  }

  let hit = null;
  const dx = w.x2 - w.x1;
  const dy = w.y2 - w.y1;
  const len = Math.hypot(dx, dy);

  // the two long sides
  for (const side of [1, -1]) {
    const nx = (-dy / len) * side;
    const ny = (dx / len) * side;
    const gap = (x - w.x1) * nx + (y - w.y1) * ny - R;
    const closing = -(mx * nx + my * ny);
    if (gap < 0 || closing <= 0 || gap > closing) continue;
    const t = gap / closing;
    const along = ((x + mx * t - w.x1) * dx + (y + my * t - w.y1) * dy) / len;
    if (along >= 0 && along <= len) hit = { t, nx, ny };
  }

  // the two round ends
  const a = mx * mx + my * my;
  for (const [ex, ey] of [[w.x1, w.y1], [w.x2, w.y2]]) {
    const fx = x - ex;
    const fy = y - ey;
    const b = fx * mx + fy * my;
    const disc = b * b - a * (fx * fx + fy * fy - R * R);
    if (b >= 0 || disc < 0) continue;
    const t = (-b - Math.sqrt(disc)) / a;
    if (t < 0 || t > 1 || (hit && t >= hit.t)) continue;
    hit = { t, nx: (fx + mx * t) / R, ny: (fy + my * t) / R };
  }
  return hit;
}

const MAX_HITS = 32; // per frame, in case the ball is wedged in a corner

function update() {
  if (ball.left <= 0) return;
  ball.left--;

  let rest = 1; // how much of this frame's move is left
  let mx = ball.vx;
  let my = ball.vy;
  let corners = []; // where the ball met the edges since the last trail point

  for (let i = 0; i < MAX_HITS && rest > 0; i++) {
    // whatever is touched first: a wall, an edge, or nothing (t = 1)
    let t = 1;
    let wall = null;
    let edge = null;
    for (const w of walls) {
      const hit = raycast(w, ball.x, ball.y, mx, my);
      if (hit && hit.t < t) { t = hit.t; wall = hit; }
    }
    const boundX = mx < 0 ? ball.r : canvas.width - ball.r;
    const boundY = my < 0 ? ball.r : canvas.height - ball.r;
    const tx = mx ? Math.max(0, (boundX - ball.x) / mx) : 1;
    const ty = my ? Math.max(0, (boundY - ball.y) / my) : 1;
    if (tx < t) { t = tx; edge = 'x'; }
    if (ty < t) { t = ty; edge = 'y'; }

    ball.x += mx * t;
    ball.y += my * t;
    rest *= 1 - t;
    mx *= 1 - t;
    my *= 1 - t;

    if (edge) {
      // the edges of the picture: turn round, and slide along for the rest of the frame
      if (edge === 'x') { ball.x = boundX; ball.vx = -Math.sign(mx) * Math.abs(ball.vx); mx = 0; }
      else { ball.y = boundY; ball.vy = -Math.sign(my) * Math.abs(ball.vy); my = 0; }
      corners.push([ball.x, ball.y]);
    } else if (wall) {
      const along = ball.vx * wall.nx + ball.vy * wall.ny;
      if (along < 0) {
        ball.vx -= 2 * along * wall.nx;
        ball.vy -= 2 * along * wall.ny;
      }
      mx = ball.vx * rest;
      my = ball.vy * rest;
      addToTrail(corners);
      corners = [];
    } else {
      break;
    }
  }
  addToTrail(corners);
}

// The trail cuts the corner at an edge, unless that would draw it through a wall.
function addToTrail(corners) {
  const [x, y] = trail[trail.length - 1] || [ball.x, ball.y];
  if (corners.length && walls.some((w) => raycast(w, x, y, ball.x - x, ball.y - y))) trail.push(...corners);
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
