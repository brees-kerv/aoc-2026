// Scaffolds lib/dayNN + data/dayNN for days 1..N (default 12). Existing files are never overwritten.
// Usage: node scripts/scaffold-days.mjs [lastDay]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lastDay = Number(process.argv[2] ?? 12);
const pad = (n) => String(n).padStart(2, "0");

const writeIfMissing = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file)) fs.writeFileSync(file, content);
};

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

const rootPkgFile = path.join(root, "package.json");
const rootPkg = readJson(rootPkgFile);
const monorepoFile = path.join(root, "tsconfig.monorepo.json");
const monorepo = readJson(monorepoFile);

const packageJson = (nn, day) => ({
  name: `@aoc/day${nn}`,
  private: true,
  version: "1.0.0",
  description: `Day ${day} Solution`,
  main: "index.js",
  scripts: {
    clean: "rimraf dist",
    build: "tsc -b",
    prebuild: "npm run clean",
    "run-a": "node ./dist/a.js",
    "run-b": "node ./dist/b.js",
    test: "vitest run",
  },
  author: "B Rees",
  license: "MIT",
  type: "module",
  dependencies: {
    "@aoc/tsconfig": "workspace:",
    "@aoc/utils": "workspace:",
  },
});

const tsconfigJson = {
  extends: "@aoc/tsconfig",
  include: ["src"],
  exclude: ["src/**/*.test.ts"],
  references: [{ path: "../utils" }],
  compilerOptions: {
    rootDir: "src",
    composite: true,
    noEmit: false,
    outDir: "dist",
    tsBuildInfoFile: "dist/.tsbuildinfo",
  },
};

const solutionStub = (nn, part) => `import { readFileIntoArray } from "@aoc/utils";

export const solve = (lines: string[]): string | number => {
  return "TBD";
};

const data = readFileIntoArray("../../data/day${nn}/example.txt");

console.log(\`Day ${nn} part ${part}: solution TBD (\${data.length} lines read)\`);

export default solve(data);
`;

const testStub = (nn, part) => `import { describe, expect, it } from "vitest";
import { solve } from "./${part}.js";

describe("day ${nn} part ${part}", () => {
  it("returns a result", () => {
    expect(solve([])).toBeDefined();
  });

  it.todo("solves the example");
});
`;

const scripts = {};
const references = monorepo.references ?? [];

for (let day = 1; day <= lastDay; day++) {
  const nn = pad(day);
  const lib = path.join(root, "lib", `day${nn}`);

  writeIfMissing(path.join(lib, "package.json"), toJson(packageJson(nn, day)));
  writeIfMissing(path.join(lib, "tsconfig.json"), toJson(tsconfigJson));
  writeIfMissing(path.join(lib, "src", "a.ts"), solutionStub(nn, "a"));
  writeIfMissing(path.join(lib, "src", "b.ts"), solutionStub(nn, "b"));
  writeIfMissing(path.join(lib, "src", "a.test.ts"), testStub(nn, "a"));
  writeIfMissing(path.join(lib, "src", "b.test.ts"), testStub(nn, "b"));
  writeIfMissing(path.join(root, "data", `day${nn}`, "example.txt"), "");
  writeIfMissing(path.join(root, "data", `day${nn}`, "data.txt"), "");

  scripts[`day${nn}a`] = `npx nx run-a @aoc/day${nn}`;
  scripts[`day${nn}b`] = `npx nx run-b @aoc/day${nn}`;

  const ref = `lib/day${nn}`;
  if (!references.some((r) => r.path === ref)) references.push({ path: ref });
}

// Keep the day scripts together, ahead of build/typecheck/test.
const otherScripts = Object.fromEntries(
  Object.entries(rootPkg.scripts).filter(([key]) => !/^day\d+[ab]$/.test(key)),
);
rootPkg.scripts = { ...scripts, ...otherScripts };
fs.writeFileSync(rootPkgFile, toJson(rootPkg));

monorepo.references = references;
fs.writeFileSync(monorepoFile, toJson(monorepo));

console.log(`Scaffolded days 01-${pad(lastDay)}. Run "pnpm install" to link the new packages.`);
