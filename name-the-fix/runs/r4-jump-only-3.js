// A rabbit, a field and a high step. Arrow keys to run, Space to jump.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const GROUND = 340;
const STEP = { x: 620, y: GROUND - 111 };
const RUN = 5;
const JUMP = 12;
const GRAVITY = 0.6;

const player = { x: 80, y: GROUND, vx: 0, vy: 0, w: 26, h: 34, onGround: true, face: 1 };
const keys = { left: false, right: false, jump: false };
const clouds = [{ x: 140, y: 70 }, { x: 430, y: 110 }, { x: 760, y: 60 }];

function reset() {
  Object.assign(player, { x: 80, y: GROUND, vx: 0, vy: 0, onGround: true, face: 1 });
  keys.left = keys.right = keys.jump = false;
}

const NAMES = { ArrowLeft: 'left', ArrowRight: 'right', Space: 'jump', ArrowUp: 'jump' };
addEventListener('keydown', (e) => {
  const k = NAMES[e.code];
  if (!k) return;
  e.preventDefault();
  keys[k] = true;
});
addEventListener('keyup', (e) => {
  const k = NAMES[e.code];
  if (k) keys[k] = false;
});

function floorAt(x) {
  return x + player.w / 2 > STEP.x ? STEP.y : GROUND;
}

// Constants are tuned per 60 fps step. `s` is the number of such steps in
// this update (dt * 60); it is always 1 because update() gets a fixed step.
const REF_FPS = 60;
const MAX_DT = 0.05; // seconds; caps real time per frame after tab switches or stalls

function update(dt) {
  const s = dt * REF_FPS;
  const want = (keys.right ? RUN : 0) - (keys.left ? RUN : 0);
  // frame-rate independent version of vx += (want - vx) * 0.18
  player.vx += (want - player.vx) * (1 - Math.pow(1 - 0.18, s));
  if (want) player.face = Math.sign(want);

  if (keys.jump && player.onGround) {
    player.vy = -JUMP;
    player.onGround = false;
  }

  // sideways: the step is a wall until his feet are above it
  let x = player.x + player.vx * s;
  x = Math.max(player.w / 2, Math.min(canvas.width - player.w / 2, x));
  if (floorAt(x) < player.y) {
    x = STEP.x - player.w / 2;
    player.vx = 0;
  }
  player.x = x;

  // up and down
  player.vy += GRAVITY * s;
  player.y += player.vy * s;
  const floor = floorAt(player.x);
  if (player.y >= floor) {
    player.y = floor;
    player.vy = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }

  for (const c of clouds) {
    c.x -= 0.25 * s;
    if (c.x < -70) c.x = canvas.width + 70;
  }
}

function draw() {
  ctx.fillStyle = '#cfe3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  for (const c of clouds) {
    ctx.beginPath();
    ctx.ellipse(c.x, c.y, 46, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(c.x + 14, c.y - 12, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7fa05a';
  ctx.fillRect(0, GROUND, STEP.x, canvas.height - GROUND);
  ctx.fillRect(STEP.x, STEP.y, canvas.width - STEP.x, canvas.height - STEP.y);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, GROUND + 14, STEP.x, canvas.height);
  ctx.fillRect(STEP.x, STEP.y + 14, canvas.width, canvas.height);

  const { x, y, face } = player;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face, 1);
  ctx.fillStyle = '#fbf7ee';
  ctx.strokeStyle = '#3a332b';
  ctx.lineWidth = 2;
  for (const [cx, cy, rx, ry, a] of [
    [-3, -42, 4, 13, -0.25],
    [6, -42, 4, 13, 0.1],
    [-2, -13, 13, 13, 0],
    [5, -26, 9, 9, 0],
    [-15, -12, 4, 4, 0],
  ]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, a, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#3a332b';
  ctx.beginPath();
  ctx.arc(9, -27, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Real time is accumulated and spent in fixed 1/60 s physics steps, so the
// result does not depend on the display's frame rate.
const STEP_DT = 1 / REF_FPS;
let lastTime = null;
let acc = 0;
function frame(now) {
  const dt = lastTime === null ? 0 : Math.min(Math.max((now - lastTime) / 1000, 0), MAX_DT);
  lastTime = now;
  acc += dt;
  while (acc >= STEP_DT - 1e-9) { // epsilon: float error must not drop a step
    update(STEP_DT);
    acc -= STEP_DT;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { player, reset };
