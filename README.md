# T3 Code for macOS

This fork builds [T3 Code Nightly](https://github.com/pingdotgg/t3code) with
eight desktop patches. [Open the integrated source](https://github.com/gkze/t3code/tree/carry/published)
or [run the macOS build](https://github.com/gkze/t3code/actions/workflows/fork-macos.yml).

The default branch, `carry/control`, holds the [stack definition](.carry/config.json)
and the fork workflow. The [pinned base](https://github.com/gkze/t3code/tree/nightly/20261231.7085)
is upstream `v0.1.19-nightly.20261231.7085` at `5a1954c53ddeef6918a20f1e4c3a48522a67157d`.
The upstream workflows stay on the source branches. Only the fork workflow runs on this branch.

## Patches in replay order

1. `macos-toolbar` aligns the traffic lights with the toolbar controls.
2. `header-fade` lets session history scroll under a soft header gradient.
3. `session-tab` keeps the session available when the workspace panel fills the window.
4. `catppuccin` pairs Latte and Frappé with system appearance.
5. `session-layout` defaults to Wide and matches the new thread header to its canvas.
6. `macos-icon` uses the Nightly artwork for local and packaged builds.
7. `composer-glass` softens the composer backdrop while keeping text and controls sharp.
8. `macos-quit` fixes Cmd+Q hold and double-press quitting on macOS without Input Monitoring.

Edit each patch on its own `carry/patches/<id>` branch. From `carry/control`, run
`carry plan`, `carry patch check` and `carry refresh --run <unique-name>`.
Review the candidate before promoting it to `carry/published`.

## macOS build

Run **Fork macOS Nightly** from `carry/control` after promoting the integrated
branch. Pushing a control update also starts the build. It checks the toolbar
geometry at four zoom levels and builds an unsigned arm64 app on `macos-latest`.
Electron distributes prebuilt binaries, so changing Xcode alone cannot change
the SDK linked into the windowing code. The build requires macOS SDK 26.5 or
later for Xcode, the packaged launcher and Electron Framework. The floor comes
from the working Nightly build. The deployment target is independent.
The workflow smoke-tests the app before uploading a seven-day artifact.

[Local development and tests](.carry/README.md)
