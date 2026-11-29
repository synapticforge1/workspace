// test-clone.ts — keep a project's test clone on a test machine in step with the project on the drive.
// Run FROM THE PROJECT'S OWN SESSION, inside its folder on the drive (Tooling rule 9: only the session's
// own repo fetches):
//   bun <workspace>/tools/test-clone.ts <machine> prepare [--force]   drive -> clone: commits, then inputs
//   bun <workspace>/tools/test-clone.ts <machine> collect             clone -> drive: branches, as refs only
//   bun <workspace>/tools/test-clone.ts <machine> status              branch, head, dirty, size vs limit
//   bun <workspace>/tools/test-clone.ts <machine> remove [--force]    delete the clone (Tooling rule 15)
// The drive owns the sessions and everything git ignores; a clone only builds and tests.
// - prepare: pushes every drive branch and tag into the clone as refs/remotes/drive/* (never a checked-out
//   branch, so git allows it), then checks out the drive's current branch at the drive's commit. It refuses
//   when the drive has uncommitted changes (a check runs on committed code), when the clone has uncommitted
//   changes, or when the clone's branch holds commits the drive lacks (collect them first). --force skips
//   the first refusal only. Then it copies the paths listed in the project's cmem/local/test-inputs.txt
//   (one path per line, relative to the repo; # comments), one way. cmem/, CLAUDE.md and .claude/ are never
//   copied: sessions stay on the drive.
// - collect: fetches the clone's branches into the drive repo as refs/remotes/<machine>/*. Nothing is merged
//   or checked out; merging is the owner's word (Tooling rule 12).
// Machines: cmem/local/test-machines.json in the workspace (aliases and paths are machine facts). No
// dependencies beyond git, ssh and rsync. Inputs arrive without the executable bit (exFAT stores none).
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

type Machine = { ssh: string | null; root: string; limitMB: number };
const die = (msg: string): never => { console.error(`test-clone: ${msg}`); process.exit(1); };
const [machineName, action, ...rest] = process.argv.slice(2);
const force = rest.includes("--force");
if (!machineName || !["prepare", "collect", "status", "remove"].includes(action ?? ""))
  die("usage: test-clone.ts <machine> prepare|collect|status|remove [--force]");

const workspace = resolve(import.meta.dir, "..");
const driveRoot = dirname(workspace); // the folder that holds every project
const cfgPath = join(workspace, "cmem", "local", "test-machines.json");
if (!existsSync(cfgPath)) die("no cmem/local/test-machines.json in the workspace");
const machine: Machine | undefined = JSON.parse(readFileSync(cfgPath, "utf8"))[machineName];
if (!machine || typeof machine.root !== "string") die(`unknown machine "${machineName}"`);

function run(cmd: string[], opts: { cwd?: string; input?: string } = {}): { ok: boolean; out: string; err: string } {
  const p = Bun.spawnSync(cmd, { cwd: opts.cwd, stdin: opts.input ? Buffer.from(opts.input) : "ignore" });
  return { ok: p.exitCode === 0, out: p.stdout.toString().trim(), err: p.stderr.toString().trim() };
}
const must = (r: { ok: boolean; out: string; err: string }, what: string) => (r.ok ? r.out : die(`${what}: ${r.err || r.out}`));

// The project: the git top level of the current folder, which must be on the drive.
const top = must(run(["git", "rev-parse", "--show-toplevel"]), "not inside a git repository");
const rel = relative(driveRoot, top);
if (rel.startsWith("..") || rel === "") die("run this inside a project folder on the drive");

// Where the clone is, as the machine sees it, and how to reach it.
const q = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;
const home = process.env.HOME ?? die("HOME is not set");
const clonePath = machine!.ssh ? `${machine!.root}/${rel}` : join(home, machine!.root, rel); // remote: relative to its home
const gitUrl = machine!.ssh ? `${machine!.ssh}:${clonePath}` : clonePath;
function sh(script: string) { // run a POSIX shell script on the machine, in its home folder
  return machine!.ssh ? run(["ssh", "-o", "BatchMode=yes", machine!.ssh, script]) : run(["sh", "-c", script], { cwd: home });
}
const inClone = (cmd: string) => sh(`cd ${q(clonePath)} && ${cmd}`);
const exists = () => sh(`test -d ${q(clonePath)}/.git`).ok;

function status(): void {
  if (!exists()) { console.log(`${machineName}: no clone of ${rel}`); return; }
  const r = must(inClone(`printf '%s|%s|%s|%s' "$(git branch --show-current)" "$(git rev-parse --short HEAD)" "$(git status --porcelain | wc -l | tr -d ' ')" "$(du -sk . | cut -f1)"`), "status");
  const [branch, head, dirty, kb] = r.split("|");
  const mb = Number(kb) / 1024;
  console.log(`${machineName}: ${rel}  branch=${branch || "(detached)"}  head=${head}  uncommitted=${dirty}  ` +
    `${mb.toFixed(0)} MB of ${machine!.limitMB} MB${mb > machine!.limitMB ? "  OVER THE LIMIT: remove it after this check" : ""}`);
}

if (action === "status") { status(); process.exit(0); }

if (action === "collect") {
  if (!exists()) die(`${machineName} has no clone of ${rel}`);
  must(run(["git", "fetch", "-q", "--prune", gitUrl, `+refs/heads/*:refs/remotes/${machineName}/*`], { cwd: top }), "fetch from the clone");
  const refs = must(run(["git", "for-each-ref", "--format=%(refname:strip=3) %(objectname:short)", `refs/remotes/${machineName}`], { cwd: top }), "list");
  console.log(`collected from ${machineName} (refs/remotes/${machineName}/*; nothing merged):\n${refs}`);
  process.exit(0);
}

if (action === "remove") {
  if (!exists()) { console.log(`${machineName}: no clone of ${rel}; nothing to remove`); process.exit(0); }
  if (!force) {
    // Commits on any clone branch that the drive does not have would be lost.
    const tips = must(inClone(`git for-each-ref --format='%(objectname)' refs/heads`), "list clone branches").split("\n").filter(Boolean);
    const lost = tips.filter((t) => !run(["git", "cat-file", "-e", `${t}^{commit}`], { cwd: top }).ok);
    if (lost.length) die(`the clone holds ${lost.length} branch tip(s) the drive lacks: run collect first, or --force`);
    if (must(inClone("git status --porcelain | wc -l | tr -d ' '"), "status") !== "0") die("the clone has uncommitted changes: --force to discard them");
  }
  must(sh(`rm -rf ${q(clonePath)}`), "remove");
  console.log(`${machineName}: removed the clone of ${rel}`);
  process.exit(0);
}

// prepare
const branch = must(run(["git", "branch", "--show-current"], { cwd: top }), "current branch") || die("the drive repo is on a detached HEAD");
const head = must(run(["git", "rev-parse", "HEAD"], { cwd: top }), "HEAD");
const driveDirty = must(run(["git", "status", "--porcelain", "--untracked-files=no"], { cwd: top }), "status");
if (driveDirty && !force) die(`the drive's ${rel} has uncommitted changes to tracked files; a check runs on committed code (commit first, or --force to test ${head.slice(0, 9)} without them)`);

// The project's list of inputs git ignores, checked in full before the clone is touched.
const listPath = join(top, "cmem", "local", "test-inputs.txt");
const entries = existsSync(listPath)
  ? readFileSync(listPath, "utf8").split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean) : [];
for (const e of entries) {
  if (e.startsWith("/") || e.split("/").includes("..")) die(`test-inputs.txt: "${e}" must be a path inside the repo`);
  if (/^(cmem(\/|$)|CLAUDE\.md$|\.claude(\/|$))/.test(e)) die(`test-inputs.txt: "${e}" belongs to the session and stays on the drive`);
  if (!existsSync(join(top, e))) die(`test-inputs.txt: "${e}" does not exist on the drive`);
  // Tracked files reach the clone through git; a copy of the drive's working file could differ (CRLF, modes).
  if (must(run(["git", "ls-files", "--", e], { cwd: top }), "ls-files")) die(`test-inputs.txt: "${e}" holds tracked files; list only what git ignores`);
}

if (!exists()) {
  must(sh(`mkdir -p ${q(clonePath)} && git init -q ${q(clonePath)}`), "create the clone");
  const origin = must(run(["git", "remote", "get-url", "origin"], { cwd: top }), "the drive repo has no origin");
  must(inClone(`git remote add origin ${q(origin)}`), "set origin");
  console.log(`${machineName}: created ${rel}`);
} else if (must(inClone("git status --porcelain | wc -l | tr -d ' '"), "status") !== "0") {
  die(`the clone on ${machineName} has uncommitted changes: commit and collect them, or remove the clone`);
}

must(run(["git", "push", "-q", "--force", gitUrl, "refs/heads/*:refs/remotes/drive/*", "refs/tags/*:refs/tags/*"], { cwd: top }), "push to the clone");
// The clone's branch may move to the drive's commit only if it holds nothing the drive lacks.
const cloneTip = inClone(`git rev-parse -q --verify ${q(`refs/heads/${branch}`)}`);
if (cloneTip.ok && cloneTip.out !== head && !inClone(`git merge-base --is-ancestor ${cloneTip.out} ${head}`).ok)
  die(`the clone's ${branch} has commits the drive lacks: run collect, merge on the drive, then prepare again`);
must(inClone(`git checkout -q -B ${q(branch)} ${head}`), "check out");
console.log(`${machineName}: ${rel} at ${branch} ${head.slice(0, 9)}${driveDirty ? " (drive has uncommitted changes, not included)" : ""}`);

// Inputs git ignores, listed by the project; one way, drive -> clone (checked above, before anything changed).
if (entries.length) {
  // rsync -R keeps each path's folders; ./ marks where the relative part starts.
  const dest = machine!.ssh ? `${machine!.ssh}:${clonePath}/` : `${clonePath}/`;
  must(run(["rsync", "-rt", "-R", ...entries.map((e) => `./${e}`), dest], { cwd: top }), "copy the inputs");
  // exFAT reports every file as executable (it stores no such bit), so the copies would all arrive 755:
  // clear x on files, keep it on folders. An input that must be executable is made so by the project's check.
  must(inClone(`chmod -R u+rw,go+r,a-x,a+X ${entries.map((e) => q(`./${e}`)).join(" ")}`), "reset the inputs' modes");
  console.log(`${machineName}: copied ${entries.length} input path(s) from cmem/local/test-inputs.txt`);
}
status();
