// A rabbit, a field and a high step. Arrow keys to run, Space to jump.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const GROUND = 340;
const STEP = { x: 620, y: GROUND - 111 };
const RUN = 5;
const JUMP = 12;
const GRAVITY = 0.6;
const TICK = 1000 / 60; // ms per update; the speeds above are all per update

const player = { x: 80, y: GROUND, vx: 0, vy: 0, w: 26, h: 34, onGround: true, face: 1 };
const keys = { left: false, right: false, jump: false };
const clouds = [{ x: 140, y: 70 }, { x: 430, y: 110 }, { x: 760, y: 60 }];
const before = { x: player.x, y: player.y, clouds: clouds.map((c) => c.x) }; // as of the previous update

function reset() {
  Object.assign(player, { x: 80, y: GROUND, vx: 0, vy: 0, onGround: true, face: 1 });
  before.x = player.x;
  before.y = player.y;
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

function update() {
  before.x = player.x;
  before.y = player.y;
  clouds.forEach((c, i) => { before.clouds[i] = c.x; });

  const want = (keys.right ? RUN : 0) - (keys.left ? RUN : 0);
  player.vx += (want - player.vx) * 0.18;
  if (want) player.face = Math.sign(want);

  if (keys.jump && player.onGround) {
    player.vy = -JUMP;
    player.onGround = false;
  }

  // sideways: the step is a wall until his feet are above it
  let x = player.x + player.vx;
  x = Math.max(player.w / 2, Math.min(canvas.width - player.w / 2, x));
  if (floorAt(x) < player.y) {
    x = STEP.x - player.w / 2;
    player.vx = 0;
  }
  player.x = x;

  // up and down
  player.vy += GRAVITY;
  player.y += player.vy;
  const floor = floorAt(player.x);
  if (player.y >= floor) {
    player.y = floor;
    player.vy = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }

  for (const c of clouds) {
    c.x -= 0.25;
    if (c.x < -70) c.x = canvas.width + 70;
  }
}

// t: how far to draw between the previous update (0) and the latest one (1)
function draw(t) {
  const blend = (a, b) => b - (b - a) * (1 - t);
  ctx.fillStyle = '#cfe3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  for (const [i, c] of clouds.entries()) {
    // a cloud that has just wrapped to the right edge must not sweep back across
    const cx = c.x > before.clouds[i] ? c.x : blend(before.clouds[i], c.x);
    ctx.beginPath();
    ctx.ellipse(cx, c.y, 46, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 14, c.y - 12, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7fa05a';
  ctx.fillRect(0, GROUND, STEP.x, canvas.height - GROUND);
  ctx.fillRect(STEP.x, STEP.y, canvas.width - STEP.x, canvas.height - STEP.y);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, GROUND + 14, STEP.x, canvas.height);
  ctx.fillRect(STEP.x, STEP.y + 14, canvas.width, canvas.height);

  const { face } = player;
  const x = blend(before.x, player.x);
  const y = blend(before.y, player.y);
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

let last = null;
let due = 0; // ms of game time still to play; at or below 0 once caught up

// Updates run at 60 per second whatever the screen's refresh rate.
function frame(now) {
  let dt = last === null ? TICK : now - last;
  last = now;
  // after a long gap (hidden tab) carry on from where we were
  if (dt > 250) dt = TICK;
  // absorb timer jitter, so a 60 Hz screen gets exactly one update per frame
  const ticks = Math.round(dt / TICK);
  if (ticks && Math.abs(dt - ticks * TICK) < 1) dt = ticks * TICK;

  due += dt;
  while (due > 1e-6) {
    update();
    due -= TICK;
  }
  draw(Math.min(1, 1 + due / TICK));
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { player, reset };
