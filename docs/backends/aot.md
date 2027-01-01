---
id: aot
title: Native executables
sidebar_label: Native (AOT)
description: Build standalone executables with the Adesh compiler and linker. No LLVM, GCC or MSVC needed.
---

# Native executables

```bash
adesh build app.adesh -o app
```

You get one file that runs without Adesh installed. The compiler, the object format and the linker are all part of Adesh, so there is no LLVM, Clang, GCC or MSVC to install.

## How a build works

```text
app.adesh → type and safety checks → Machine IR → ADOB object → adeshlink → app
```

1. The program is parsed, type-checked and checked for memory safety.
2. It is lowered to Machine IR and optimized.
3. Machine code is written to an [ADOB](/docs/compiler/adob) object.
4. [adeshlink](/docs/compiler/linker) links it with the parts of the runtime it uses.

## Common options

| Option | Effect |
| --- | --- |
| `--fast` | Quick build without optimization |
| `-O0` to `-O3` | Optimization level. `-O3` is the default |
| `-Os`, `-Oz` | Prefer a smaller file |
| `--strip` | Remove symbols |
| `--deterministic` | Same input, same bytes |
| `--run` | Build, then run |
| `--emit=obj`, `adob`, `lib`, `dylib`, `asm` | Write something other than an executable |
| `--target=<triple>` | Build for another system |

```bash
adesh build run app.adesh -- first second   # build, then run with arguments
adesh build math.adesh --lib                # static library
adesh build api.adesh --shared              # shared library
```

## Look inside

```bash
adesh build app.adesh --emit-adob -o app.adob
adesh adob inspect app.adob
adesh size app.adob
```

To see which values are stored on the heap, and why, add `--emit-boxing-report`.

## Platforms

Linux x86-64 and Windows x86-64 executables are built and run in the project's tests. macOS, ARM64 and RISC-V output is built and checked, but not verified by running complete programs. See [platform support](/docs/compiler/targets).

## Limits

- `region` blocks and the global `JSON` object are refused in native builds.
- A second error thrown from a `defer` while another is being handled ends the process.
- The linker may warn about weak symbols such as `getrandom`. These warnings did not affect our test programs.

[All limitations](/docs/limitations)
