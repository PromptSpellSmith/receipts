// try.mjs: put your own agent through one of these, as many times as you like.
//
//   node try.mjs <test> <way> [--runs 3] [--name my-model] -- <your agent's command>
//
//   node try.mjs wood plain --name haiku-5.5 -- claude -p --model claude-haiku-5-5 \
//       --permission-mode acceptEdits --allowedTools "Bash Read Edit Write"
//
// Each run gets a fresh copy of the broken thing in a new temp folder. The prompt goes to
// your command on stdin, word for word. The file it leaves and its score go to others/<name>/.
// Open a pull request with that folder and CI scores it again.
//
// Your agent works with whatever permissions you give it. We ran ours as a user who can't
// read anything else on the machine, and you may want a container.
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const HERE = import.meta.dirname;
const NAMED = path.join(HERE, 'name-the-fix');
/** For each test: what's broken, the file to mend, and how to score it. */
const TESTS = {
  ...Object.fromEntries(
    ['jump', 'ball', 'wood'].map((thing) => [
      thing,
      {
        home: NAMED,
        start: path.join(NAMED, 'start', thing),
        file: 'game.js',
        prompt: (way) => path.join(NAMED, 'prompts', `${thing}-${way}.txt`),
        score: async (file) => {
          const { chromium } = await import('playwright');
          const { score } = await import('./name-the-fix/score.mjs');
          return using(await chromium.launch(), (b) => score(b, thing, file));
        },
      },
    ]),
  ),
  wires: {
    home: path.join(HERE, 'phone-wire'),
    start: path.join(HERE, 'phone-wire/start'),
    extra: { 'three.module.min.js': path.join(HERE, 'node_modules/three/build/three.module.min.js') },
    file: 'main.js',
    prompt: (way) => path.join(HERE, 'phone-wire/prompts', `${way}.txt`),
    score: async (file) => {
      const { launch } = await import('./phone-wire/scene.mjs');
      const { score } = await import('./phone-wire/score.mjs');
      return using(await launch(), (b) => score(b, file));
    },
  },
};

async function using(browser, work) {
  try {
    return await work(browser);
  } finally {
    await browser.close();
  }
}

function stop(why) {
  console.error(
    `${why}\n\nusage: node try.mjs <${Object.keys(TESTS).join('|')}> <way> [--runs 3] [--name my-model] -- <command>`,
  );
  process.exit(1);
}

const cut = process.argv.indexOf('--');
if (cut < 0 || cut === process.argv.length - 1) stop('Tell me how to start your agent, after a --');
const command = process.argv.slice(cut + 1);
const [thing, way, ...rest] = process.argv.slice(2, cut);
const option = (name, or) => (rest.includes(`--${name}`) ? rest[rest.indexOf(`--${name}`) + 1] : or);
const test = TESTS[thing] ?? stop(`No test called ${thing}.`);
const prompt = await fs.readFile(test.prompt(way), 'utf8').catch(async () => {
  const all = await fs.readdir(path.dirname(test.prompt(way)));
  const ways = all.map((f) => f.slice(0, -4)).filter((f) => thing === 'wires' || f.startsWith(`${thing}-`));
  return stop(
    `No way of asking called ${way}. For ${thing}: ${ways.map((w) => w.replace(`${thing}-`, '')).join(', ')}`,
  );
});
const runs = Number(option('runs', 1));
if (!Number.isInteger(runs) || runs < 1) stop('--runs needs a whole number.');
const name = option('name', path.basename(command[0])).replace(/[^\w.-]/g, '-');
if (/^\.*$/.test(name)) stop('--name needs a letter or a number in it.');

const out = path.join(test.home, 'others', name);
await fs.mkdir(out, { recursive: true });
const book = path.join(out, 'results.json');
const results = JSON.parse(await fs.readFile(book, 'utf8').catch(() => '[]'));

for (let i = 0; i < runs; i++) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'receipt-'));
  await fs.cp(test.start, dir, { recursive: true });
  for (const [to, from] of Object.entries(test.extra ?? {})) await fs.copyFile(from, path.join(dir, to));
  // The prompts promise Playwright. A copy, because a link would lead the agent back to our runs.
  for (const m of ['playwright', 'playwright-core'])
    await fs.cp(path.join(HERE, 'node_modules', m), path.join(dir, 'node_modules', m), { recursive: true });
  const before = await fs.readFile(path.join(dir, test.file), 'utf8');

  const t0 = performance.now();
  const code = await new Promise((done, fail) => {
    const agent = spawn(command[0], command.slice(1), { cwd: dir, stdio: ['pipe', 'ignore', 'inherit'] });
    agent.on('error', (e) => fail(new Error(`Could not start ${command[0]}: ${e.message}`)));
    agent.on('close', done);
    agent.stdin.on('error', () => {}); // it left without reading: the exit code says so
    agent.stdin.end(prompt);
  });
  const seconds = Math.round((performance.now() - t0) / 1000);

  const run = results.filter((r) => r.thing === thing && r.way === way).length + 1;
  const file = path.join(out, `${thing}-${way}-${run}.js`);
  const after = await fs.readFile(path.join(dir, test.file), 'utf8').catch(() => '');
  await fs.writeFile(file, after);
  const row = { thing, way, run, file: path.basename(file), seconds, exit: code };
  if (after === before) row.unchanged = true;
  row.score = await test.score(file).catch((e) => ({ fail: String(e).slice(0, 200) }));
  results.push(row);
  await fs.writeFile(book, `${JSON.stringify(results, null, 1)}\n`);
  await fs.rm(dir, { recursive: true });
  const { rates, ...short } = row.score;
  if (rates) short.ran = Object.values(rates).map((r) => r.ran); // the same on every screen, if he's mended
  console.log(JSON.stringify({ ...row, score: short }));
}
