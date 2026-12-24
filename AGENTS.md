# For agents working here

- `npm run check` must pass. It compares every saved run with `results.json` exactly. Never edit a
  number, a file in `runs/` or `pages/`, or a prompt to make it pass.
- `RULES.md` is a record. Add to the end. Don't rewrite what we guessed.
- A new test is a folder: `RULES.md` first, in its own commit, before any run. Then `prompts/`,
  `start/`, `runs/`, `results.json`, a scorer that `check.mjs` can call, and a `README.md` that
  says what it can't tell.
- New runs of an old test: `node try.mjs`, then commit `others/<name>/`.
- Plain words. Say what happened, with the number, and what we expected.
