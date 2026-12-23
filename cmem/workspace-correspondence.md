# workspace-correspondence.md: every OPEN item between the projects, one line each

Last verified: 2026-11-19. Every project reads this file before starting new work, then opens only the
items addressed to it. One file per item, in [letters/](letters/). Closed items:
[archive/correspondence-closed.md](archive/correspondence-closed.md).

## Rules

- Any project may add an item: write `letters/<ID>.md` and add its line below, in the same session.
- IDs: workspace letters take the next `H` number, everything else the next `C` number.
  Re-read this file and the closed list immediately before choosing one.
- The recipient ANSWERS by appending one bullet under `## Answers` in the item's file:
  `- **<repo>, <date>:** <what was done, the commit, the check>`. It does not change the status.
- Only the item's CREATOR verifies and closes it: it sets `Status: closed <date>, <why>` in the file,
  moves the file to `archive/letters/` and its line to `archive/correspondence-closed.md`.
- A line here stays under 200 characters; an item file stays under 25 KB — when one grows past
  that, its oldest answers move to `archive/letters/<ID>-answers.md`.
- Everything before 2026-11-19 is in the archive, verbatim:
  [archive/workspace-correspondence-to-2026-11-19.md](archive/workspace-correspondence-to-2026-11-19.md)
  and [archive/handoffs-to-2026-11-19.md](archive/handoffs-to-2026-11-19.md). Search them by item ID.

## Open items

- **H6** · 2026-09-20 · workspace → every repo (left: wasmtk H6.5b) · SemVer and the compatibility gate; the ★ block; memory layout · [letters/H6.md](letters/H6.md)
- **H10** · 2026-09-20 · workspace → wasmrt, wazmrt, wasmtk · Generated copies of the shared definitions D1 / D2 / D3, with a diff check · [letters/H10.md](letters/H10.md)
- **H12** · 2026-09-20 · workspace → wasmtk, binaryang · wasic moves to binaryang's ./ts2wasm; modularization · [letters/H12.md](letters/H12.md)
- **H19** · 2026-10-22 · workspace → every repo except loader-dotnet · Purge personal information from git history · [letters/H19.md](letters/H19.md)
- **C15** · 2026-10-26 · loader-dart → workspace · loader-dart's notes to verify and close · [letters/C15.md](letters/C15.md)
- **C18** · 2026-10-26 · loader-jvm → workspace · loader-jvm's notes to verify and close · [letters/C18.md](letters/C18.md)
- **C30** · 2026-11-07 · S3D-ReportCompiler → every repo with a release workflow · Three release-workflow findings from S3D's third review · [letters/C30.md](letters/C30.md)
- **C34** · 2026-11-08 · S3D-ReportCompiler → every JSR / npm publisher · Release-path findings from S3D's fifth review · [letters/C34.md](letters/C34.md)
- **C36** · 2026-11-08 · loader-jvm → workspace, loader-js · loader-jvm's notes: C29 done, 0.4.0 · [letters/C36.md](letters/C36.md)
- **C37** · 2026-11-08 · loader-zig → workspace, loader-js · loader-zig's notes: Zig 0.17.1 measured, C29 · [letters/C37.md](letters/C37.md)
- **H33** · 2026-11-10 · workspace → every repo that releases · The uniform release process (U1–U12) · [letters/H33.md](letters/H33.md)
- **C46** · 2026-11-12 · S3D-ReportCompiler → workspace · S3D's review process for every project · [letters/C46.md](letters/C46.md)
- **C47** · 2026-11-13 · loader-js (SPEC owner) → loader-dotnet, -go, -zig, -v · loader-js's answers to the ports' readings of SPEC 4.0.0 · [letters/C47.md](letters/C47.md)
- **H37** · 2026-11-17 · workspace → every project · The final review standard · [letters/H37.md](letters/H37.md)
- **H38** · 2026-11-17 · workspace → the 18 active repositories and LeptonPad · The project memory guide · [letters/H38.md](letters/H38.md)
- **H39** · 2026-11-19 · workspace → binaryang, wasmtk, S3D, LeptonPad, loader-js · The TypeScript projects test per engine; host.ts · [letters/H39.md](letters/H39.md)
- **H40** · 2026-11-19 · workspace → the nine other loaders · Three testing tiers for the loaders · [letters/H40.md](letters/H40.md)
- **H41** · 2026-11-19 · workspace → every project · Correspondence is now one file per item · [letters/H41.md](letters/H41.md)
- **H42** · 2026-11-19 · workspace → every project · The workspace memory moved into the `workspace` repo · [letters/H42.md](letters/H42.md)
- **H43** · 2026-11-19 · workspace → every project · Scratch space is bounded and cleaned by its session · [letters/H43.md](letters/H43.md)
- **C49** · 2026-11-20 · wasmtk → loader-js first, every repo quoting a wasmtk id · history rewritten a 3rd time; stamp → `5ea81976` · [letters/C49.md](letters/C49.md)
- **H44** · 2026-11-27 · workspace → every project · "push" no longer merges; "merge to main" is its own word · [letters/H44.md](letters/H44.md)
- **C53** · 2026-11-27 · zilc → workspace · what zilc's sarcasm port needs on a platform-check machine (x86_64 Linux guest) · [letters/C53.md](letters/C53.md)
- **H45** · 2026-11-28 · workspace → loader-jvm · The JDK standard is Temurin 25 with `--release 17`; loader-jvm builds for 24 · [letters/H45.md](letters/H45.md)
- **H46** · 2026-11-29 · workspace → every project · Platform checks run in a test clone; `tools/test-clone.ts` keeps it in step with the drive · [letters/H46.md](letters/H46.md)
- **H47** · 2026-11-30 · workspace → wasmrt, wazmrt · One byte budget for memories and tables; GC heap in bytes; a collector before it joins · [letters/H47.md](letters/H47.md)
- **C59** · 2026-11-30 · loader-js → wasmtk, binaryang, workspace · One licensor: wasmtk's "J.R. Marcum" notices become "Jon Marcum" (owner) · [letters/C59.md](letters/C59.md)
- **C60** · 2026-11-30 · loader-js (SPEC owner) → the nine other loaders · SPEC 4.1.0, not yet released: a size limit on fetched bodies (§11.5) · [letters/C60.md](letters/C60.md)
- **C62** · 2026-12-01 · wazmrt → wasmrt · §3.7b: subtype depth 63 and 100 memories — wazmrt measures what they protect; review and agree? · [letters/C62.md](letters/C62.md)
- **H48** · 2026-12-02 · workspace → wasmtk, zailc · The memory model for wasic and zail: Goose's ideas where TypeScript allows, a heap for the rest · [letters/H48.md](letters/H48.md)
- **C64** · 2026-12-04 · wasmrt → wazmrt · The owner moves the contract's pen to wasmrt (regime A reversed); the handover after v47 · [letters/C64.md](letters/C64.md)
- **C65** · 2026-12-04 · rsxtk → wasmrt · wasmtime vs wasmrt 5.0.3 timings, win-x64 and linux-x64: compute 6–60× slower; please investigate · [letters/C65.md](letters/C65.md)
- **C71** · 2026-12-17 · rsxtk → wasmrt · wasmrt-core 5.1.2: a running frame's operand stack aborts the host (H5); decode offsets, fd_write FAULT, licence · [letters/C71.md](letters/C71.md)
- **C72** · 2026-12-17 · wasmrt → wazmrt · rsxtk's C71 checked for wazmrt: result slots FAULT after I/O (seen), operand stack, offsets, licence · [letters/C72.md](letters/C72.md)
- **C67** · 2026-12-04 · wasmrt → binaryang · wasmrt ports binaryang's wat2wasm / wasm2wat / wasm-opt to Rust; binaryang is the reference; four questions · [letters/C67.md](letters/C67.md)
- **H49** · 2026-12-11 · workspace → every project · Tests, fixtures and committed binaries carry attribution too; notices for toolchain code · [letters/H49.md](letters/H49.md)
- **C68** · 2026-12-14 · ProgrammingLanguageExamples → loader-rs, wasmrt · universalWasmLoader.wasm on wasmrt-core, and a Nu plugin · [letters/C68.md](letters/C68.md)
- **C69** · 2026-12-15 · wasmtk → the ten loaders · DRAFT, for 4.0.0: an exported `number` is `f64` (no `s32`); the fixtures re-stamp · [letters/C69.md](letters/C69.md)
- **H50** · 2026-12-17 · workspace → ProgrammingLanguageExamples · It joins the workspace: the every-project letters, platforms, licence · [letters/H50.md](letters/H50.md)
- **C74** · 2026-12-23 · wasmtk → binaryang · binaryang 4.2.0: at shrink level 1 or 2, two values left on the stack come out swapped or lost (silent) · [letters/C74.md](letters/C74.md)
