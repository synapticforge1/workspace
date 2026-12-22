# STATE: synapticforge1 workspace

Updated: 2026-12-22, after a sweep of all 22 repos

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked 2026-12-22, 22 repos (`ls-remote`): every `main` equals GitHub's. What is only on the drive: open-work.md.
- **Bun 1.5.0 is the installed version** (seen 2026-12-22; rule 10). loader-js moved its CI pin and notes to it
  (`27729ba`, 2026-12-22); every other project still names 1.4.5.
- go4mini (joined 2026-12-17; Go for minimum binary size): `main` on GitHub, active to 2026-12-21. projects.md.
- wasmrt: 5.1.2 is its latest release (2026-12-17). Since, on `main`, **unreleased**: the C71 fixes, a register
  machine (its speed work, measured against wasmtime), a virtual directory. 19 files uncommitted (2026-12-22).
- ProgrammingLanguageExamples (joined 2026-12-17): `move-in`, 58 commits, drive only; a conversion in progress; H50 unanswered.
- zailc (owner, 2026-12-10): the zail language is retired; its work is on a branch (4 commits, drive only).
- Which projects follow the newer rules (H37 to H46): open-work.md. Six loaders: no session since 2026-11-10.
- binaryang: `fix/defects-gaps` is 227 commits, pushed to GitHub but for the last 3. Its promised merge, release
  and tag for wasmrt (C67) have not happened.
- C71 (rsxtk → wasmrt, four items on 5.1.2): fixed on wasmrt's `main`, unreleased, no answer in the letter.
  C72: wasmrt passes the same four to wazmrt. rsxtk: no session since 2026-12-17.
- The contract: wasmrt leads (C64), at v54; **wazmrt's copy is still v47** (no session since 2026-12-04, 18 days).
- H47: wasmrt released it (5.0.0). wazmrt built steps 1 and 2, unreleased, as is its side of C62; its STATE
  still lists a collector "to schedule" against the owner's step 3 decision (no collector in the runtimes).
- wasmtk (`main` `5e0bc79`, 2026-12-15): C59, H44 and H46 done; no H48 answer yet; C69 is its draft for a 4.0.0.
- H49 (tests and committed binaries carry attribution; every project): wasmrt and ProgrammingLanguageExamples
  done (the latter: examples under GFDL 1.3, as Rosetta Code requires; its scripts MIT, "Jon Marcum"). C68
  (ProgrammingLanguageExamples → loader-rs, wasmrt): wasmrt answered its part; loader-rs has not.
- LeptonPad is at 2.16.4 (pages not read: private). 39 items are open.
- Test machines (machine-setup.md, platforms.md). Owner: UTM on the Intel Mac; `win-x64` only on the Windows
  laptop; Linux distros as containers on one Ubuntu guest. zilc's stage check passes there (C53, zilc to close).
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
