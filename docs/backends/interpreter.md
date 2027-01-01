---
id: interpreter
title: Interpreter and REPL
sidebar_label: Interpreter & REPL
description: Run Adesh programs without a build step, and try code line by line in the REPL.
---

# Interpreter and REPL

The interpreter is the default engine and the reference for how Adesh behaves. It walks the syntax tree of your program, so there is nothing to build.

```bash
adesh run main.adesh
```

`--interpreter` selects it explicitly. For one line of code, skip the file:

```bash
adesh run -e "print(6 * 7)"
```

## When to use it

Use the interpreter while you write and debug, and for short scripts. For heavy computation, use the [JIT compiler](/docs/backends/native-jit) or build a [native executable](/docs/backends/aot). The program stays the same.

## REPL

```bash
adesh repl
```

```text
>> let n = [1, 2, 3];
>> println(n.map((x) => x * 10));
[10, 20, 30]
>> fn sq(x: i64): i64 { return x * x; }
>> println(sq(9));
81
```

- End each statement with `;`.
- The value of an expression is not printed, so wrap it in `println`.
- Variables and functions stay available until you leave.
- Press Ctrl+C to leave. There are no `:` commands.
