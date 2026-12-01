# Advent of Code 2026

TypeScript quickstarter for [Advent of Code 2026](https://adventofcode.com/2026), built as a pnpm + Nx monorepo.

## Getting started

Requires Node.js and [pnpm](https://pnpm.io/installation).

```bash
pnpm install        # install dependencies and link workspace packages
pnpm build          # compile every day's solution
pnpm typecheck      # type-check the whole monorepo
pnpm test           # run all tests (Vitest)
```

## Structure

```
data/
  day01/
    example.txt     # example input from the puzzle description
    data.txt        # your personal puzzle input (gitignored)
  day02/ ...
lib/
  day01/
    src/
      a.ts          # part one solution
      b.ts          # part two solution
      a.test.ts     # part one tests (not compiled into dist)
      b.test.ts     # part two tests
    package.json
    tsconfig.json
  day02/ ...
  tsconfig/         # shared TypeScript config
  utils/            # shared helpers
```

- **`data/dayNN`** - test data for each day (puzzle examples and your own input).
- **`lib/dayNN`** - the solution for each day, as its own workspace package (`@aoc/dayNN`).
- `lib/*` is the pnpm workspace (see `pnpm-workspace.yaml`); Nx orchestrates the tasks.

## Running a solution

```bash
pnpm day01a   # run part one of day 1
pnpm day01b   # run part two of day 1
```

Run `pnpm build` first if sources changed, as the runners execute the compiled output in `dist`.

## Setting up a day

All 12 days are pre-scaffolded: `lib/dayNN` (package, `tsconfig.json`, stub `src/a.ts` and `src/b.ts`), empty `data/dayNN/example.txt` and `data/dayNN/data.txt`, root `dayNNa`/`dayNNb` scripts and TypeScript project references.

Each puzzle unlocks at midnight US Eastern (05:00 UTC) on [adventofcode.com/2026](https://adventofcode.com/2026). On the day, replace `NN` with the zero-padded day (e.g. `02`) and `N` with the plain day number.

1. **Add the puzzle data** in `data/dayNN/`:

   - `example.txt` - paste the example input from the puzzle description.
   - `data.txt` - your personal input from `https://adventofcode.com/2026/day/N/input` (you must be logged in). Save it from the browser.

  AoC asks that puzzle inputs are not shared publicly, so `data.txt` files are gitignored and won't be committed.

2. **Write the solution** in `lib/dayNN/src/a.ts` (part one). Part two is revealed after you solve part one; write it in `b.ts`. Read input with the shared helper (paths are relative to the day's package directory):

   ```ts
   import { readFileIntoArray } from "@aoc/utils";

   const lines = readFileIntoArray("../../data/dayNN/example.txt");
   ```

3. **Test against the example first.** Fill in the `it.todo("solves the example")` test in `src/a.test.ts` with the example answer from the puzzle text and run `pnpm test`. You can also point the path at `example.txt`, build and run, and compare with the answer in the puzzle text:

   ```bash
   pnpm build
   pnpm dayNNa
   ```

4. **Run against your real input.** Switch the path to `data.txt`, rebuild and run again, then submit the printed answer on the puzzle page.

5. **Repeat for part two** with `pnpm dayNNb`, then `pnpm typecheck` before committing.

## Forking

All packages use the internal `@aoc/*` scope and are `"private": true`, so nothing is published and forks work without renaming anything. To make it your own, just update the `author`, `repository`, `bugs` and `homepage` fields in the root `package.json`.

If you'd rather use your own scope, find-and-replace `@aoc/` across the `package.json` files, `tsconfig.json` files, root scripts and imports, then run `pnpm install`.
