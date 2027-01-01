---
id: whats-new
title: What's new in Adesh 0.4.0
sidebar_label: What's new in 0.4.0
description: The main changes on the Adesh 0.4.0 development branch since the 0.3 releases.
---

# What's new in Adesh 0.4.0

0.4.0 is in development on the `main` branch. It is not released yet, and the installers still give you 0.3.1. To try these changes, [build from source](/docs/install).

## Smaller executables

The linker leaves out the parts of the runtime that a program does not use. A program whose output is known in advance needs no runtime at all.

## Faster native code

- Arrays of numbers are stored side by side and read without a function call.
- The compiler proves ranges of integers and leaves out checks that cannot fail.
- Small functions are inlined, and suitable loops handle four floating-point elements at a time.

Eight benchmark programs take 1.03 to 1.43 times as long as with `rustc -O`. Read [the numbers and the caveats](/docs/performance/benchmarks).

## Errors instead of wrong answers

- Integer overflow and out-of-range array access raise an error on the interpreter, both JITs and native executables.
- Endless recursion can be caught, on the engines listed under [limitations](/docs/limitations).
- Errors are classes, so your own can carry fields:

```adesh
class LowBalance extends Error {
  short: f64 = 0.0;
  LowBalance(short: f64) {
    super(`short by ${short}`);
    this.short = short;
  }
}

fn main() {
  try {
    throw new LowBalance(30.5);
  } catch (e) {
    println(e.message);   // short by 30.5
  }
}
```

## Weak references to class instances

`weak` now works on class instances as well as on shared values. The reference does not keep the instance alive.

```adesh
class Node {
  Node(name: string) { this.name = name; }
}

fn main() {
  let root = new Node("root");
  weak seen = root;
  println(seen.is_alive());   // true
}
```

## Async that compiles

`async` and `await` compile to native code. Cancelling a task waits for its cleanup before the scope ends.

## One meaning on every engine

Text of floats, string and array methods, default arguments, field order of objects and arithmetic on untyped values now agree between engines. [What still differs](/docs/limitations#where-engines-disagree) is listed.

## A better linker

`adeshlink` reads each input once, parses inputs on several threads and writes the same bytes every time. `--incremental` reuses the previous result when nothing changed.

## WebAssembly tools

`adesh wasm inspect`, `validate`, `benchmark` and `report` work on finished modules. Optimization levels apply, and SIMD, bulk memory, tail calls and atomics can be switched on with `--features`.

## New tools

- [Adesh Studio](/docs/tools/studio): a desktop IDE, in development.
- [Observatory](/docs/tools/observatory): timings and history for each run and build.
- [Adesh Intelligence](/docs/tools/ai): an optional AI assistant that checks its work with the compiler.
