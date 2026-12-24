// A rabbit, a field and a high step. Arrow keys to run, Space to jump.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const GROUND = 340;
const STEP = { x: 620, y: GROUND - 111 };

// Physics advances in fixed steps of STEP_MS, however often the screen redraws.
// Speeds below are per step. The jump clears the high step by only ~3px, so a
// variable step size would make it climbable at some frame rates and not others.
const STEP_MS = 1000 / 60;
const MAX_DELTA_MS = 250; // after a stall or a hidden tab, don't replay it all
const RUN = 5;
const JUMP = 12;
const GRAVITY = 0.6;

const player = { x: 80, y: GROUND, vx: 0, vy: 0, w: 26, h: 34, onGround: true, face: 1 };
const keys = { left: false, right: false, jump: false };
const clouds = [{ x: 140, y: 70 }, { x: 430, y: 110 }, { x: 760, y: 60 }];

// Where things were one step ago; draw() blends from here to the current state.
const prev = { x: player.x, y: player.y, clouds: clouds.map((c) => c.x) };
let lastTime = null;
let accumulator = 0;

function savePrev() {
  prev.x = player.x;
  prev.y = player.y;
  clouds.forEach((c, i) => { prev.clouds[i] = c.x; });
}

function reset() {
  Object.assign(player, { x: 80, y: GROUND, vx: 0, vy: 0, onGround: true, face: 1 });
  keys.left = keys.right = keys.jump = false;
  accumulator = 0;
  savePrev();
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

// One fixed step of STEP_MS.
function update() {
  savePrev();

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
    c.x -= 0.25;
    if (c.x < -70) prev.clouds[i] = c.x = canvas.width + 70; // jump, don't blend
  });
}

// alpha: how far we are from the previous step (0) to the current one (1).
function draw(alpha) {
  const blend = (from, to) => from + (to - from) * alpha;

  ctx.fillStyle = '#cfe3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  clouds.forEach((c, i) => {
    const cx = blend(prev.clouds[i], c.x);
    ctx.beginPath();
    ctx.ellipse(cx, c.y, 46, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 14, c.y - 12, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#7fa05a';
  ctx.fillRect(0, GROUND, STEP.x, canvas.height - GROUND);
  ctx.fillRect(STEP.x, STEP.y, canvas.width - STEP.x, canvas.height - STEP.y);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, GROUND + 14, STEP.x, canvas.height);
  ctx.fillRect(STEP.x, STEP.y + 14, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(blend(prev.x, player.x), blend(prev.y, player.y));
  ctx.scale(player.face, 1);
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

function frame(now) {
  const delta = lastTime === null ? 0 : now - lastTime;
  lastTime = now;
  accumulator += Math.min(Math.max(delta, 0), MAX_DELTA_MS);
  while (accumulator >= STEP_MS) {
    update();
    accumulator -= STEP_MS;
  }
  draw(accumulator / STEP_MS);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { player, reset };
