---
id: targets
title: Platform support
sidebar_label: Platform support
description: Which systems Adesh can build for, and which of them are tested by running the result.
---

# Platform support

Adesh can write files for more systems than it can prove work. Three tiers keep those apart.

- **Tier 1**: the tests build a program, run it and check what it does.
- **Tier 2**: the tests build a program and read it back, but do not run it.
- **Tier 3**: the name is known, but there is no working backend or no test.

To see the list for your version:

```bash
adesh target
```

## Tier 1

| Target | Notes |
| --- | --- |
| `x86_64-unknown-linux-gnu` | Static and dynamic executables |
| `x86_64-pc-windows-msvc` | Executables and DLLs |
| `wasm32-unknown-wasi` | Runs on V8 and Wasmtime |
| `wasm32-unknown-unknown` | For browsers and Node.js, with a generated loader |
| `i686-unknown-linux-gnu` | Integers, strings and C interop, under QEMU |
| `i8086-unknown-dos` | `.EXE` and `.COM` files, under DOSBox-X |
| `avr-unknown-unknown`, `atmega2560-unknown-unknown` | Firmware, under simavr |

The last four rows support a small part of the language.

## Tier 2

| Target | Notes |
| --- | --- |
| `x86_64-pc-windows-gnu` | Same writer as the MSVC target |
| `x86_64-unknown-linux-musl` | Checked locally |
| `aarch64-unknown-linux-gnu`, `aarch64-unknown-linux-musl` | No runtime library is supplied |
| `aarch64-pc-windows-msvc` | No test machine |
| `aarch64-apple-darwin`, `x86_64-apple-darwin` | Files are checked. Execution is only partly verified |
| `riscv64gc-unknown-linux-gnu`, `riscv64gc-unknown-none-elf` | Files are checked |
| `dsp56000-unknown-unknown` | Experimental |

## Tier 3

ARMv7, Cortex-M, RISC-V 32, 32-bit Windows, PowerPC, MIPS, LoongArch, SPARC, s390x, FreeBSD, `wasm64` and CUDA. Do not plan around these.

## Build for another system

```bash
adesh build app.adesh --target=x86_64-pc-windows-gnu -o app.exe
adesh build app.adesh --target=wasm32-unknown-wasi -o app.wasm
```

A program that needs the runtime can only be linked if the runtime library for that target is installed. Otherwise the build stops with `No runtime archive for target ...`.
