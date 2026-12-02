import { execFileSync } from "node:child_process";
import { lstatSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8" });

function nextYear(requested) {
  const refs = git(root, "for-each-ref", "--format=%(refname:short)", "refs/heads", "refs/remotes/origin").trim().split("\n");
  const years = refs.filter(ref => /^(?:origin\/)?20\d{2}$/.test(ref)).map(ref => Number(ref.replace(/^origin\//, "")));
  const year = requested ?? String((years.length ? Math.max(...years) : new Date().getFullYear() - 1) + 1);
  if (!/^20\d{2}$/.test(year) || Number(year) < 2015) throw new Error("Jahr muss zwischen 2015 und 2099 liegen");
  if (refs.includes(year) || refs.includes(`origin/${year}`)) throw new Error(`Branch ${year} existiert bereits`);

  const primary = dirname(git(root, "rev-parse", "--path-format=absolute", "--git-common-dir").trim());
  const destination = join(dirname(primary), `${basename(primary)}-years`, year);
  if (lstatSync(destination, { throwIfNoEntry: false })) throw new Error(`${destination} existiert bereits`);

  // Copy tooling only, never puzzle text, inputs, or credentials.
  const files = [
    "Makefile", ".gitignore", "bootstrap.js", "scripts/doctor.sh", "scripts/next-year.mjs",
    "scripts/run-js.mjs", "scripts/run-c.sh", "fetchPuzzles/main.go", "fetchPuzzles/go.mod",
    "fetchPuzzles/go.sum", "fetchPuzzles/Makefile",
    ...readdirSync(join(root, "fetchPuzzles")).filter(name => name.endsWith("_test.go")).map(name => join("fetchPuzzles", name)),
  ];
  const snapshots = files.map(name => [name, readFileSync(join(root, name))]);
  const readme = readFileSync(join(root, "README.md"), "utf8").replace(/^# Advent of Code \d+/m, `# Advent of Code ${year}`);
  git(root, "worktree", "add", "-b", year, destination, refs.includes("main") ? "main" : "HEAD");
  for (const name of git(destination, "ls-files", "-z").split("\0").filter(Boolean)) {
    const path = join(destination, name);
    const entry = lstatSync(path, { throwIfNoEntry: false });
    if (entry?.isFile() || entry?.isSymbolicLink()) rmSync(path);
  }
  for (const [name, content] of [...snapshots, ["README.md", readme]]) {
    const path = join(destination, name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
  const folders = Array.from({ length: 25 }, (_, i) => `days/day-${String(i + 1).padStart(2, "0")}`);
  for (const folder of [...folders, "utils"]) {
    const path = join(destination, folder);
    mkdirSync(path, { recursive: true });
    writeFileSync(join(path, ".gitkeep"), "");
  }
  console.log(`Branch ${year} vorbereitet: ${destination}\nKeine Commits erstellt.`);
}

try {
  if (process.argv.length > 3) throw new Error("Usage: make next_year [YEAR=2027]");
  nextYear(process.argv[2]);
} catch (error) {
  console.error(`Fehler: ${error.message}`);
  process.exitCode = 1;
}
