# STATE: synapticforge1 workspace

Updated: 2026-12-17, after a sweep of all 22 repos

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked 2026-12-17, 22 repos (`ls-remote`): every `main` equals GitHub's. What is only on the drive: open-work.md.
- **go4mini joined (owner, 2026-12-17; C70, closed):** Go reimplemented for minimum binary size, the 22nd repo. Its
  memory model is H48's option A; its licence is BSD 3-Clause naming "synapticforge1", a deliberate divergence.
- **wasmrt released 5.1.0 and 5.1.1** (2026-12-17; 5.1.1 read back: tag, three crates, page). 5.1.0 carries the
  C66 fixes (a security finding among them), the C65 speedups, `--preload` (C68) and contract v49 to v52.
- **ProgrammingLanguageExamples joined (owner, 2026-12-17; H50):** Rosetta Code tasks in 25 languages. Its work
  is on `move-in` (45 commits, drive only, 44 files uncommitted); GitHub's `main` holds the first commit only.
- **zailc changed direction (owner, 2026-12-10): the zail language is retired**; zailc is compiler technology
  for C, C++ and Zig. Its work is on `chore/direction-2026-12-10` (4 commits, drive only). H48 concerns wasic alone.
- Which projects follow the newer rules (H37 to H46): open-work.md. Six loaders: no session since 2026-11-10.
- binaryang: `fix/defects-gaps` is 210 commits, drive only past the 22 on GitHub (`opt/below-upstream` folded
  in). Its promised merge, release and tag for wasmrt (C67) have not happened.
- **C66, rsxtk on wasmrt 5.1.1 (2026-12-17):** the security finding and two others are verified fixed. New, open
  with wasmrt: tables and frames still abort when the host has no memory (H3); file writes are unbudgeted (H4).
- The contract: wasmrt leads (C64), at v52; **wazmrt's copy is still v47** (no session since 2026-12-04).
- H47: wasmrt released it (5.0.0). wazmrt built steps 1 and 2, unreleased, as is its side of C62; its STATE
  still lists a collector "to schedule" against the owner's step 3 decision (no collector in the runtimes).
- wasmtk (`main` `5e0bc79`, 2026-12-15): C59, H44 and H46 done; no H48 answer yet; C69 is its draft for a 4.0.0.
- H49 (tests and committed binaries carry attribution; every project): wasmrt done, the first. C68
  (ProgrammingLanguageExamples → loader-rs, wasmrt): wasmrt answered its part; loader-rs has not.
- LeptonPad is at 2.16.4 (pages not read: private). 38 items are open. Bun 1.4.5 is installed (rule 10).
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
