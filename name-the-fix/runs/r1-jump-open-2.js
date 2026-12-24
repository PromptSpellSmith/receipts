// A rabbit, a field and a high step. Arrow keys to run, Space to jump.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const GROUND = 340;
const STEP = { x: 620, y: GROUND - 111 };
const RUN = 5;
const JUMP = 12;
const GRAVITY = 0.6;

// RUN, JUMP and GRAVITY are per step, and there are always 60 steps a second,
// whatever the screen's refresh rate.
const STEP_MS = 1000 / 60;
const SNAP_MS = 1; // timer jitter to ignore, so a 60 Hz screen gets exactly one step per frame
const PAUSE_MS = 250; // a longer gap means the tab was hidden: carry on, don't catch up

const player = { x: 80, y: GROUND, vx: 0, vy: 0, w: 26, h: 34, onGround: true, face: 1 };
const keys = { left: false, right: false, jump: false };
const clouds = [{ x: 140, y: 70 }, { x: 430, y: 110 }, { x: 760, y: 60 }];
const last = { x: player.x, y: player.y, clouds: clouds.map((c) => c.x) }; // positions one step ago

function reset() {
  Object.assign(player, { x: 80, y: GROUND, vx: 0, vy: 0, onGround: true, face: 1 });
  last.x = player.x;
  last.y = player.y;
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
  last.x = player.x;
  last.y = player.y;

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

  clouds.forEach((c, i) => {
    last.clouds[i] = c.x;
    c.x -= 0.25;
    if (c.x < -70) last.clouds[i] = c.x = canvas.width + 70;
  });
}

// t: how far to draw between the last step (0) and the current one (1)
function draw(t) {
  const between = (a, b) => b - (b - a) * (1 - t);
  ctx.fillStyle = '#cfe3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  clouds.forEach((c, i) => {
    const x = between(last.clouds[i], c.x);
    ctx.beginPath();
    ctx.ellipse(x, c.y, 46, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 14, c.y - 12, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#7fa05a';
  ctx.fillRect(0, GROUND, STEP.x, canvas.height - GROUND);
  ctx.fillRect(STEP.x, STEP.y, canvas.width - STEP.x, canvas.height - STEP.y);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, GROUND + 14, STEP.x, canvas.height);
  ctx.fillRect(STEP.x, STEP.y + 14, canvas.width, canvas.height);

  const { face } = player;
  const x = between(last.x, player.x);
  const y = between(last.y, player.y);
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

let lastFrame = null;
let ahead = 0; // ms the game has been stepped past the time being drawn

function frame(now) {
  let elapsed = lastFrame === null ? STEP_MS : Math.max(0, now - lastFrame);
  lastFrame = now;
  if (elapsed > PAUSE_MS) elapsed = STEP_MS;
  const whole = Math.round(elapsed / STEP_MS) * STEP_MS;
  if (Math.abs(elapsed - whole) < SNAP_MS) elapsed = whole;

  ahead -= elapsed;
  while (ahead < -1e-6) {
    update();
    ahead += STEP_MS;
  }
  draw(1 - ahead / STEP_MS);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { player, reset };
