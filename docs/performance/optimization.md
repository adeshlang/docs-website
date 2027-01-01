---
id: optimization
title: Make your program faster
sidebar_label: Optimization
description: Practical steps that make native Adesh programs faster, and the options that control the optimizer.
---

# Make your program faster

Most of the speed comes from two habits: build natively, and tell the compiler your types.

## 1. Pick the right command

```bash
adesh build -O2 app.adesh
```

`-O3` is the default. `--fast` and `-O0` build quickly and run slowly. `-Os` and `-Oz` favor size.

## 2. Give numbers and arrays a type

Arrays of one number type are stored side by side, and compiled code reads them directly. An array of mixed or unknown values is not.

```adesh
fn total(values: [f64]): f64 {
  let sum: f64 = 0.0;
  for i in 0..values.len() {
    sum = sum + values[i];
  }
  return sum;
}

fn main() {
  println(total([1.5, 2.5, 3.0]));   // 7.0
}
```

The same applies to class fields, parameters and results.

## 3. Use plain range loops

For a loop like the one above, the compiler can often prove once that every index is valid and skip the check in each round. It can do the same for overflow checks when the values are bounded.

## 4. Find what ends up on the heap

```bash
adesh build --emit-boxing-report app.adesh
```

The report lists each value that had to leave a register, and the reason. A missing type is a common one.

## 5. Measure again

Time the executable before and after. See [profiling](/docs/performance/profiling).

## What the optimizer does

- Works out constant values and removes code that cannot run
- Inlines small functions
- Removes bounds and overflow checks it can prove unnecessary
- Handles four elements at a time in loops that do the same floating-point operation on arrays
- Unrolls loops and keeps local variables in registers

The last four are strongest on x86-64. Sums of floats keep their order, so results do not change between levels.

## Across files, and with a profile

```bash
adesh build --lto app.adesh
```

`--pgo` and `adesh pgo merge` use a recorded run to guide the optimizer.
