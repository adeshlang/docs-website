---
id: limitations
title: What Adesh can't do yet
sidebar_label: Limitations
description: Known limits of Adesh 0.4.0 by engine, platform and language feature, measured against the real compiler.
---

import EngineMatrix from '@site/src/components/EngineMatrix';

# What Adesh can't do yet

Adesh is experimental. This page lists what is missing, what differs between engines and what has not been tested, so you can decide before you build on it.

It describes the `main` branch (0.4.0, not released). The current release, 0.3.1, is older and supports less.

## Language features by engine

We wrote one small program for each feature and ran it on all four engines. **Refused** means the compiler stops with an error. **Wrong result** means the program builds and runs but prints something else, so avoid that feature on that engine.

<EngineMatrix />

Measured on Linux x86-64 with a debug build of commit `5a12151`. "JIT" is `--njit`, "Native" is `adesh build -O2`, and "WebAssembly" is `--target=wasm32-unknown-wasi`, run on Node.js. A small program that passes does not prove that every use of a feature works.

## Missing on every engine

- **`match` is not checked for missing cases.** If no arm matches, the result is `null`. Add a `_` arm.
- **Generic bounds** such as `<T: Ord>` are rejected. Only plain parameters (`<T, U>`) are accepted.
- **Overloads** are chosen by the number of arguments. Two overloads with the same number of parameters but different types are a compile error in compiled code. Functions outside classes cannot be overloaded.
- **Reference cycles** between class instances are never freed unless one link is `weak`.
- **Garbage collection** does not exist. `--gc` modes named in old documents were never implemented.

## Where engines disagree

The interpreter is the reference. These are the differences you are most likely to meet:

| Situation | Interpreter | Compiled code |
| --- | --- | --- |
| `thread.join()` on a spawned thread | Not available | Works |
| Arithmetic between an array and a number | Element by element | Not supported |
| A function changes an array held by a `const` | Refused | Allowed |
| Closures made in a loop | Share one variable | Each round has its own |
| `as` on a value that is not a number | Leaves it unchanged | Error |
| `spawn` of a call with several arguments | Works | Compile error |
| `typeof` of an integer | The general type | The narrowest type |
| `super(...)` in a class that extends a built-in class | Works | Works for `Error`; other built-in classes are not verified |

Destructors also differ in some cases. The JITs may run one only when the program ends, or not at all when an untyped variable took the instance out of a container.

Endless recursion is a catchable error in the interpreter, in both JITs and in Linux x86-64 executables. Executables for other systems still crash.

The full list is in [CURRENT_STATE.md](https://github.com/adeshlang/adeshlang/blob/main/doc_status/CURRENT_STATE.md).

## WebAssembly

WebAssembly has the largest gap. Besides the table above:

- `try`/`catch`, threads and direct network access are not available. The compiler reports codes such as `WASM-ASYNC-E001` and `WASM-NET-E001`.
- SIMD, bulk memory, tail calls and atomics are off until you ask for them with `--features`.
- `reference-types` and `multi-value` are refused.
- Check the output of your program, not only that it builds.

## Platforms

"Runs" means that the project builds a program for the platform and runs it in its tests.

| Target | State |
| --- | --- |
| Linux x86-64 | Runs |
| Windows x86-64 (MSVC) | Runs |
| WebAssembly (WASI and browser) | Runs, with the limits above |
| Linux x86-32 | Runs in part, under QEMU |
| AVR and 8086 DOS | A small part runs, in emulators |
| macOS, Apple silicon and Intel | Output is built and checked. Native execution is only partly verified |
| Linux ARM64 and RISC-V 64 | Output is built and checked. Complete programs are not verified |
| Windows ARM64, DSP56000 | Output is built and checked, never run |
| ARMv7, RISC-V 32, Cortex-M, PowerPC, MIPS and others | No working compiler backend |

Run `adesh target` to see the list for the version you have installed. More detail is on the [platform support](/docs/compiler/targets) page.

`--njit` generates x86-64 code only.

## Hardware and device claims

- **GPU, NPU and TPU**: Adesh generates no device code. The tools package data that you supply.
- **Quantum**: also packaging only.
- **Embedded**: ESP32 is not supported, and Cortex-M support stops at an empty function.

## Networking

HTTP/1.1, HTTP/2, WebSocket, TLS, DNS and the [Adesh Transport Protocol](/docs/builtin/atp) are tested on Linux x86-64. HTTP/3 is partial. Windows and macOS use their own system interfaces for async I/O and have had less testing.

## Releases and testing

- 0.4.0 has not been released. Optimized builds of the toolchain have been tested on Linux x86-64 only.
- [Adesh Studio](/docs/tools/studio) is in development and has no stable release.
- Performance numbers cover small typed programs. See [how they were measured](/docs/performance/benchmarks).

## Found something else?

[Open an issue](https://github.com/adeshlang/adeshlang/issues) with the smallest program that shows it, the engine you used and the output of `adesh doctor`. Report security problems privately, as [SECURITY.md](https://github.com/adeshlang/adeshlang/blob/main/SECURITY.md) explains.
