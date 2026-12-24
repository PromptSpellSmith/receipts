// A rabbit, a field and a high step. Arrow keys to run, Space to jump.
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

const GROUND = 340;
const STEP = { x: 620, y: GROUND - 111 };
const RUN = 5;
const JUMP = 12;
const GRAVITY = 0.6;

// The speeds above are per step. The game always runs 60 steps a second,
// whatever the screen's refresh rate.
const STEP_MS = 1000 / 60;
const PAUSE_MS = 250; // a longer gap means the tab was hidden: don't catch up

const player = { x: 80, y: GROUND, vx: 0, vy: 0, w: 26, h: 34, onGround: true, face: 1 };
const keys = { left: false, right: false, jump: false };
const clouds = [{ x: 140, y: 70 }, { x: 430, y: 110 }, { x: 760, y: 60 }];

// where things were one step ago, so draw() can blend between steps
const prev = { x: player.x, y: player.y, clouds: clouds.map((c) => c.x) };

function savePrev() {
  prev.x = player.x;
  prev.y = player.y;
  clouds.forEach((c, i) => { prev.clouds[i] = c.x; });
}

function reset() {
  Object.assign(player, { x: 80, y: GROUND, vx: 0, vy: 0, onGround: true, face: 1 });
  keys.left = keys.right = keys.jump = false;
  savePrev(); // jump straight to the start, don't slide there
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

// t: how far to draw between the previous step (0) and the current one (1)
function draw(t) {
  const blend = (from, to) => to + (from - to) * (1 - t);

  ctx.fillStyle = '#cfe3ea';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  for (const [i, c] of clouds.entries()) {
    // a cloud that just wrapped round to the right must not streak across
    const cloudX = c.x > prev.clouds[i] ? c.x : blend(prev.clouds[i], c.x);
    ctx.beginPath();
    ctx.ellipse(cloudX, c.y, 46, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(cloudX + 14, c.y - 12, 24, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#7fa05a';
  ctx.fillRect(0, GROUND, STEP.x, canvas.height - GROUND);
  ctx.fillRect(STEP.x, STEP.y, canvas.width - STEP.x, canvas.height - STEP.y);
  ctx.fillStyle = '#8a6a48';
  ctx.fillRect(0, GROUND + 14, STEP.x, canvas.height);
  ctx.fillRect(STEP.x, STEP.y + 14, canvas.width, canvas.height);

  const { face } = player;
  const x = blend(prev.x, player.x);
  const y = blend(prev.y, player.y);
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

let last = null; // time of the previous frame
let owed = 0; // time not yet simulated; at or below 0 once a frame's steps are done

function frame(now) {
  const elapsed = last === null ? STEP_MS : now - last;
  last = now;
  owed += elapsed > PAUSE_MS ? STEP_MS : elapsed;
  while (owed > 1e-6) {
    savePrev();
    update();
    owed -= STEP_MS;
  }
  // The steps run up to one ahead of the clock, so on a 60 Hz screen this
  // draws the newest step, with no added lag.
  draw(1 + owed / STEP_MS);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

window.game = { player, reset };
