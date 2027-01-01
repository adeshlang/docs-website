---
id: studio
title: Adesh Studio
sidebar_label: Adesh Studio
description: A desktop IDE for Adesh, built around the installed toolchain. In development.
---

# Adesh Studio

:::note In development
Studio has no stable release. You can build it from the [`adesh-studio`](https://github.com/adeshlang/adeshlang/tree/main/adesh-studio) directory.
:::

Studio is a desktop IDE made for one language. It uses the `adesh`, `adl` and `als` you already have, so the editor and your terminal always agree.

## What works

- **Editing**: highlighting, multiple cursors, folding, search across the workspace, a command palette and recovery of unsaved files.
- **Language help**: completion, hover, signatures, go to definition, references and live errors.
- **Running**: interpreter, both JITs, development builds, checks and tests, with program arguments.
- **Packages**: add, remove and update ADL dependencies, and see them as a graph.
- **Object files**: open an `.adob` file to inspect its sections, symbols and relocations.
- **Git and GitHub**: changes, commits, branches, pull requests, issues and workflow runs. GitHub features need the `gh` command.
- **Terminals**: up to four.

## What does not

- There is no debugger.
- Firmware for boards such as ESP32 cannot be built, because the compiler has no backend for them.

## Build it

You need Rust, Node.js and the [system libraries for Tauri 2](https://v2.tauri.app/start/prerequisites/).

```bash
git clone https://github.com/adeshlang/adeshlang.git
```

```bash
cd adeshlang/adesh-studio && npm --prefix apps/desktop ci && npm --prefix apps/desktop run bundle:debug
```

Looking for something lighter? Use the [terminal editor](/docs/tools/tui-editor) or the [language server](/docs/tools/als) in your own editor.
