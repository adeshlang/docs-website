---
id: benchmarks
title: Benchmarks
sidebar_label: Benchmarks
description: How native Adesh programs compare with rustc -O, how it was measured, and what the numbers do not say.
---

# Benchmarks

Eight small programs, each written in Adesh and in Rust, built natively and timed on the same machine.

| Program | Adesh | `rustc -O` | Ratio |
| --- | --- | --- | --- |
| Struct update | 4.30 ms | 4.16 ms | 1.03 |
| Bubble sort | 4.65 ms | 4.42 ms | 1.05 |
| Matrix product | 3.14 ms | 2.91 ms | 1.08 |
| String scan | 1.72 ms | 1.56 ms | 1.10 |
| Function calls | 11.76 ms | 10.17 ms | 1.16 |
| Binary trees | 6.73 ms | 5.47 ms | 1.23 |
| N-body | 3.37 ms | 2.41 ms | 1.40 |
| Array fill and sum | 9.28 ms | 6.50 ms | 1.43 |

A ratio of 1.10 means that Adesh took 10% longer.

## How it was measured

- Linux x86-64, one shared machine, 27 December 2026
- `adesh build -O2`, with the runtime from a debug build
- Median of 25 runs
- Adesh checks every addition for overflow. `rustc -O` does not

The project recorded these numbers in its [native quality guide](https://github.com/adeshlang/adeshlang/blob/main/docs/compiler-and-runtime/NATIVE_QUALITY_GUIDE.md).

## What they do not say

- The programs are small and fully typed. Larger programs, and code with many untyped values, will behave differently.
- They cover Linux x86-64 only.
- They were measured by the people who make Adesh. Run them yourself before you quote them.

## Run them yourself

You need Rust, Python and a source checkout:

```bash
python3 examples/perf/native_core/run.py
```

The programs are in [`examples/perf/native_core`](https://github.com/adeshlang/adeshlang/tree/main/examples/perf/native_core).

## Time your own program

`adesh bench app.adesh` measures a program in the interpreter. To see where the time of a build or run goes, use [Observatory](/docs/tools/observatory). For a native executable, use a tool such as `hyperfine` or `perf` on the finished file.
