---
id: profiling
title: Profiling
sidebar_label: Profiling
description: Find out where an Adesh program spends its time and memory.
---

# Profiling

Start with the built-in commands. Move to your system's profiler when you need to see individual functions.

## Time and memory of one run

```bash
# Print the total execution time
adesh run --profile main.adesh

# Print the variables and how much memory each type uses
adesh run --memory main.adesh
```

`--profile` prints one number. It does not list functions, and Adesh does not draw flame graphs.

## Benchmark a program

```bash
adesh bench benchmarks/sort.adesh
```

`adesh bench` uses the interpreter. To time native code, build the program and time the executable:

```bash
adesh build sort.adesh -o sort
time ./sort
```

## Compare runs

The [Observatory](/docs/tools/observatory) records the duration, CPU and memory of each run, so you can compare them later.

```bash
ADESH_OBSERVATORY_CAPTURE=1 adesh run main.adesh
adesh monitor list
```

## Find the slow function

Native executables keep their symbol names unless you pass `--strip`, so `perf` can name your functions on Linux:

```bash
adesh build main.adesh -o main
perf record -g ./main
perf report
```

Line-by-line information is not available: on Linux, `-g` does not add DWARF debug sections yet.

## Find boxed values

Boxed values are slower than typed ones. This lists each place the compiler had to use one, and why:

```bash
adesh build main.adesh --emit-boxing-report
```

Adding a type to the variable or parameter usually removes the box. See [Optimization](/docs/performance/optimization).
