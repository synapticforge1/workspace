# STATE: synapticforge1 workspace

Updated: 2026-11-30, after a sweep of all 20 repos

## Version
- The repository `synapticforge1/workspace` (public); nothing is released from it.
- Working branch: main

## Now
- Checked 2026-11-30, all 20 repos: every `main` equals GitHub's. Detail in open-work.md.
- New releases read: **wasmrt 4.1.0** (2026-11-30, the second that day after 4.0.0; page by the
  release flow with a "Tested on" line; crates.io reads 4.1.0). **binaryang 4.2.0** (2026-11-25,
  page by the flow, no "Tested on" line).
- wasmrt 4.1.0 answers rsxtk's two letters: C56 (a guest can now read the live stdin) and C57
  (growth ceilings summed per instance). The named tests exist at the tag; rsxtk closes them.
- **The two runtimes now differ on a resource ceiling:** C58 asked wazmrt for the same rule
  before 4.1.0 shipped; wazmrt 5.0.1 still checks one object and has not answered. C55 (every
  review first rebuilds the C ABI library) is unanswered by wazmrt too.
- **loader-js finished its first review under the final standard** (6 commits on its branch
  `review-2026-11-30`, not pushed). It answered H37–H39, H41–H44, H46 and C49 on `main`.
- 34 correspondence items are open (closed 2026-11-30: H34, superseded by H44; C29 by loader-js).
  New: H47 to both runtimes (owner: one byte budget for memories and tables; GC heap in bytes).
- In progress: rsxtk's switch to wasmrt (branch `wasmrt-switch`, 1 commit, not on GitHub);
  binaryang `fix/defects-gaps` (4 commits, on GitHub; 8 files uncommitted).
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
