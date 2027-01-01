---
id: webassembly
title: WebAssembly
sidebar_label: WebAssembly
description: Compile Adesh to WebAssembly for browsers, Node.js and WASI, and know what is supported.
---

# WebAssembly

```bash
adesh build --target=wasm32-unknown-wasi app.adesh -o app.wasm
```

Adesh writes WebAssembly with its own compiler. Modules stay small because no garbage collector is included.

:::caution A smaller language
WebAssembly does not support everything the other engines do. Most gaps stop the build with an error, but a few features build and then give a wrong result. Check the [feature table](/docs/limitations#language-features-by-engine) first, and compare the output with `adesh run`.
:::

## Targets

| Target | For |
| --- | --- |
| `wasm32-unknown-wasi` | WASI Preview 1 hosts |
| `wasm32-wasi-preview2` | WASI Preview 2 components |
| `wasm32-unknown-unknown` | Browsers and Node.js |

## For browsers and Node.js

This command writes the module and a JavaScript loader into a directory:

```bash
adesh compile-wasm-js app.adesh dist
```

The [web editor](https://editor.adeshlang.org) also runs on WebAssembly, in a different way: it is the Adesh interpreter itself compiled to WebAssembly.

## What works

Integers and floats, conditions, `while` and range loops, functions and recursion, default parameters, template strings, `map` and `filter`, structs, classes without inheritance, generics, and `async`/`await`.

## What is refused

`break` and `continue`, `match` on enums, `Option` and `Result`, `try`/`catch`, inheritance, closures that capture variables, threads and raw memory.

## What to avoid

These build but gave wrong results in our tests: string methods, `push` followed by an index, `defer`, decorators, `region`, `import Math`, `JSON` and the file system module.

## Optional features

```bash
adesh build --target=wasm32-unknown-wasi --features=simd128 app.adesh
```

`simd128`, `bulk-memory`, `tail-call` and `atomics` are off by default because not every host supports them.

## Inspect a module

```bash
adesh wasm inspect app.wasm
adesh wasm validate app.wasm
```
