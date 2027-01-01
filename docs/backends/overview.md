---
id: overview
title: One program, four engines
sidebar_label: Overview
description: Compare the Adesh interpreter, JIT, native compiler and WebAssembly target, and choose the right one.
---

# One program, four engines

Write the file once. The command decides how it runs.

```adesh title="till.adesh"
class Till {
  Till(rate: i64) { this.rate = rate; }

  fn bill(items: i64, price: i64): i64 {
    let total = items * price;
    return total + total * this.rate / 100;
  }
}

fn main() {
  let till = new Till(5);
  println(`total: ${till.bill(4, 150)}`);
}
```

```bash
adesh run till.adesh                                  # interpreter
adesh run --njit till.adesh                           # JIT
adesh build till.adesh -o till                        # native executable
adesh build --target=wasm32-unknown-wasi till.adesh   # WebAssembly
```

Each prints `total: 630`.

## Which one?

| Engine | Choose it to | Keep in mind |
| --- | --- | --- |
| [Interpreter](/docs/backends/interpreter) | Write, debug and explore | The slowest for heavy loops. It is the reference for how the language behaves |
| [JIT](/docs/backends/native-jit) | Run heavy computation without a build step | `--njit` needs an x86-64 processor |
| [Native](/docs/backends/aot) | Ship a program | Built for one system at a time |
| [WebAssembly](/docs/backends/webassembly) | Run in browsers and WASI hosts | Supports a smaller part of the language |

## What they share

All four use the same parser, type checker and memory-safety checks. A use after move is an error everywhere, before anything runs.

They are not identical after that. The [limitations page](/docs/limitations) has a table of 35 features tested on each engine.

## Choose by name

`--backend` accepts `interpreter`, `njit`, `aot` (or `native`) and `wasm`. Any other name stops with `Invalid backend`.

```bash
adesh run --backend=njit till.adesh
```

To run your tests on several engines at once:

```bash
adesh test --runtimes=interp,njit,aot
```

## Engines you may have read about

Older documents mention a bytecode VM and adaptive, tiered and mixed JIT modes. They are not supported. GPU output does not exist as a usable engine.
