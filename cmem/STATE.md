# STATE: synapticforge1 workspace

Updated: 2026-12-10, after a sweep of all 21 repos

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked 2026-12-10, 21 repos (`ls-remote`). Every `main` equals GitHub's except wasmrt's (1 commit,
  `29315da`, drive only). Detail, and what else is only on the drive, in open-work.md.
- **A 21st repository: `ProgrammingLanguageExamples`** (created 2026-12-09; Rosetta Code tasks in 25
  languages). Its work is on branch `move-in` (16 commits, drive only); `main` holds only the first commit.
  It is in no workspace record or letter list yet: for the owner to say whether it joins.
- **Which projects follow the newer rules** (H37 to H46): the table is in open-work.md. Nine have had no
  session since: six loaders (none since 2026-11-10), loader-zig, zilc, S3D.
- binaryang: `fix/defects-gaps` is 25 commits (3 not on GitHub); a new branch `opt/below-upstream` adds 56,
  drive only. Its promised merge, release and tag for wasmrt (C67) have not happened.
- rsxtk: `wasmrt-switch` on GitHub; `review/wasmrt-switch` adds 2 commits, drive only. C66 (a security
  finding, a grow abort, unbudgeted frames): fixed in wasmrt's tree, **not released**; 5.0.3 is its latest.
- The contract: wasmrt leads (owner, 2026-12-04; C64) and wrote v48 to v50; wazmrt mirrors v48 and v49.
  C65: wasmrt built four speedups, unreleased; a register-machine design waits on the owner.
- H47: wasmrt released it (5.0.0). wazmrt built steps 1 and 2, unreleased, as is its side of C62; its STATE
  still lists a collector "to schedule" against the owner's step 3 decision (no collector in the runtimes).
- H48 (wasic and zail keep TypeScript's rules; a heap where a value leaves its scope): wasmtk and zailc
  have not answered; neither has had a session since 2026-11-27. C59: wasmtk's three notices still to change.
- LeptonPad is at 2.16.4 (the repo is private, so its pages were not read). 35 correspondence items are open.
- Bun 1.4.5 is the installed version on the dev machine (Tooling rule 10).
- Test machines (machine-setup.md, platforms.md): both Macs carry the same toolchain versions.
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
