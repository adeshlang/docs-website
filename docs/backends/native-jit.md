---
id: native-jit
title: JIT compiler
sidebar_label: JIT compiler
description: Run Adesh programs as machine code without a build step, using the Cranelift or the Adesh JIT.
---

# JIT compiler

The JIT turns your program into machine code in memory and runs it at once. You keep the short loop of an interpreter and lose most of the waiting.

```bash
adesh run --njit app.adesh
```

`--jit-native` and `--native-jit` mean the same.

## Two JITs

| Flag | Code generator |
| --- | --- |
| `--njit` | Cranelift |
| `--adesh-njit` | Adesh's own, the same one that native builds use |

If a program uses `async` or the networking modules, `--njit` switches to the Adesh JIT. The first line of output names the one in use:

```text
[engine] Adesh Native JIT
```

## When it helps

Use it for loops, arithmetic and work on arrays. Short scripts gain little, because compiling also takes time. For a program you run often or give to others, [build it](/docs/backends/aot) instead.

## Checks stay on

Integer overflow and out-of-range array access raise an error, and you can catch them:

```adesh
fn main() {
  let a = [1, 2];
  try {
    println(a[5]);
  } catch (e) {
    println("caught");
  }
}
```

## Limits

- `--njit` works on x86-64 only.
- `region` blocks are refused by `--njit`.
- Some string and array methods are missing and raise an error that names them.
- The destructor of an instance may run only when the program ends.
- Integers without a declared type can behave differently at 2^62 and above.

See the [full comparison](/docs/limitations). If the JIT and the interpreter give different results, the interpreter is right and we would like a [bug report](https://github.com/adeshlang/adeshlang/issues).
