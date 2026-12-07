# STATE: synapticforge1 workspace

Updated: 2026-12-07, after a sweep of all 20 repos (ready to travel)

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked 2026-12-07, all 20 repos (`ls-remote`). Not on GitHub: workspace `main` (1 commit, `efdeed7`,
  plus this sweep uncommitted); wasmrt `main` (1 commit, `29315da`, W17 and C67); rsxtk
  `review/wasmrt-switch` (2 commits). Uncommitted: wazmrt (`cmem/STATE.md`), loader-dotnet
  (`cmem/working-rules.md`). Every other `main` equals GitHub's. All of it travels on the drive.
- Test clones, 2026-12-07: every Intel Mac clone head is in the drive's repos (nothing to collect).
  The guest did not answer SSH, so its clones and `~/zilc` were not read.
- **New letters (2026-12-04):** C66, rsxtk → wasmrt: S1, a directory fd follows a rename out of the
  preopen (a security finding); H1, a grow aborts; H2, frames unbudgeted. wasmrt answered: all three are
  fixed in its tree and **not released yet** (H2 is contract v50). C67, wasmrt → binaryang: wasmrt ports
  wat2wasm, wasm2wat and wasm-opt to Rust, with binaryang's bytes as the reference. binaryang answered all
  four questions: it will merge `fix/defects-gaps`, release, and send the tag for wasmrt to pin.
- **The contract:** wasmrt wrote v48 (it leads), v49 (owner: `proc_exit` statuses 0..=125 pass, any other
  exits 1, as wasmtime does) and v50; wazmrt is asked to mirror v48 and v49 and build v49 (C64).
- **C65:** wasmrt answered: four speedups built, unreleased; `opt-level` 3 for wasmrt-core (owner:
  "opt-level 3 is optimal for speed of execution"); a register-machine design goes to the owner.
- binaryang answered H46 (its `test-inputs.txt` lists `upstream/binaryen/test`, proved on arm-mac) and
  C59 (its two texts change after wasmtk's notices do). `fix/defects-gaps` is 22 commits, on GitHub.
- **wasmrt released 5.0.0 to 5.0.3** (5.0.3 read back 2026-12-04: tag, three crates, page): H47 and C62 shipped.
- **The contract's pen moved to wasmrt** (owner, 2026-12-04; C64, wazmrt agreed). **C65:** rsxtk measures its
  port to wasmrt 5.0.3 as 6 to 60 times slower than wasmtime on compute and asks wasmrt to investigate.
- H47: one byte budget for memories and tables, `--max-gc-bytes`; wazmrt built it, unreleased. Step 3 (owner):
  no collector in the runtimes; a language brings its own (wazmrt's STATE still lists a collector "to schedule").
- C62 (over 100 memories, subtype depth over 63, both refused): wazmrt's side is unreleased (contract v47).
- wazmrt had its first review under the final standard (merged 2026-12-01). rsxtk closed C56 and C57.
- **loader-js's first review is merged** (`main` `3e46265`). New from it: C59 (one licensor,
  "Jon Marcum", confirmed by the owner; wasmtk's notices change) and C60 (SPEC 4.1.0: a size limit on fetched bodies).
- **LeptonPad released 2.16.0 to 2.16.4** (tags on GitHub; the repo is private, so its pages
  were not read). It answered H44 and H46; `host.ts` is on its `main`.
- Owner, 2026-12-02: wasic and zail keep TypeScript's rules; no-heap techniques only where a
  value provably stays in scope, a heap for the rest (H48; zailc's DD-42 already says so).
- 35 correspondence items are open. In progress: binaryang `fix/defects-gaps`; rsxtk `review/wasmrt-switch`
  (the switch waits on the owner); zilc `wip/cp10-partial`; LeptonPad `dev` (2 memory commits).
- Bun 1.4.5 is the installed version on the dev machine (Tooling rule 10).
- 2026-11-27/28, test machines (machine-setup.md, platforms.md): the drive is on the arm64 Mac;
  the Intel Mac reaches it over SSH (a Thunderbolt cable between the Macs, Screen Sharing for its
  desktop). Both Macs carry the same toolchain versions.
  Owner decisions: UTM, not Parallels, on the Intel Mac; `win-x64` only on the Windows laptop;
  the Linux distros as containers on one Ubuntu host guest. **zilc's stage check PASSES** on its
  x86_64 guest (C53 answered, ready for zilc to close; a README gap reported).
- 2026-11-28, the JDK (owner): **Temurin 25 with `--release 17`**. Both Macs moved from 27 to
  Temurin 25.0.5+8. loader-jvm builds for 24 instead: H45 sent. Temurin 25 has no Windows arm64
  build, so `win-arm64` uses Microsoft's Build of OpenJDK 25, native (owner; machine-setup.md).

## Review
- Run for: none in progress (the workspace ships no code)
- Position: not applicable
- Open issues: 0
- Platforms passed: not applicable

## Next
1. Finish the test machines (machine-setup.md): the distro containers on the Ubuntu guest; the
   arm64 Mac's guests (Ubuntu ARM64, Windows 11 arm64); verify H46's answers (every project, the
   test clones) as they come. Done 2026-11-28: both Macs signed in to GitHub (git's own helpers;
   `gh` removed, rule 9) and holding clones of all 20 repos; the guest's common toolchain;
   `tools/test-clone.ts`, which keeps a project's test clone in step with the drive.
2. Verify answers to H33, H37–H46 as each project pushes; close per item.
3. Re-verify the open rows of `drift-register.md` (most date from 2026-09-20).

## Waiting on owner
- binaryang: four commits held only by its reflog after its branches were removed (open-work.md).
- The Linux distro list for `linux-x64` (now: which versions per family; platforms.md).
- The Parallels license for the Intel Mac (the seller); Windows there is dropped either way.

## Read next
- [workspace-correspondence.md](workspace-correspondence.md): the open items, before any other work
- [open-work.md](open-work.md): what is waiting on the owner, in detail
