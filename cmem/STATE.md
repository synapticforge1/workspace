# STATE: synapticforge1 workspace

Updated: 2026-12-02, after a sweep of all 20 repos

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked late 2026-12-02: 19 of 20 `main` = GitHub's; wasmrt is mid-release of 5.0.1 (bump commit drive only, no tag).
- **wasmrt 5.0.0 is released** (2026-12-02; tag, three crates and the page read back): H47 and C62 shipped.
- H47: one byte budget for memories and tables, `--max-gc-bytes`; wazmrt built it, unreleased. Step 3 (owner):
  no collector in the runtimes; a language brings its own (wazmrt's STATE still lists a collector "to schedule").
- The runtimes also agreed two new refusals (C62, contract v46): over 100 memories, and a
  subtype chain deeper than 63. wazmrt's side is unreleased (contract v47 now).
- wazmrt had its first review under the final standard (merged 2026-12-01) and answered H44
  and H46. wasmrt closed C50, C51, C52, C55, C58 and C61.
- **loader-js's first review is merged** (`main` `3e46265`). New from it: C59 (one licensor,
  "Jon Marcum", confirmed by the owner; wasmtk's notices change) and C60 (SPEC 4.1.0: a size limit on fetched bodies).
- **LeptonPad released 2.16.0 to 2.16.4** (tags on GitHub; the repo is private, so its pages
  were not read). It answered H44 and H46; `host.ts` is on its `main`.
- Owner, 2026-12-02: wasic and zail keep TypeScript's rules; no-heap techniques only where a
  value provably stays in scope, a heap for the rest (H48; zailc's DD-42 already says so).
- 33 correspondence items are open. In progress: binaryang `fix/defects-gaps` (6 commits, on GitHub); rsxtk `wasmrt-switch`
  (1 commit, only on the drive).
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
