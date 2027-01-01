---
id: faq
title: Frequently asked questions
sidebar_label: FAQ
description: Short, direct answers about Adesh, its status, speed, safety and installation.
---

# Frequently asked questions

## The basics

### What is Adesh?

A statically typed, memory-safe programming language without a garbage collector. It has its own compiler and linker, and one source file can run in an interpreter, a JIT, a native executable or WebAssembly. The name is Hindi (आदेश) for "command".

### Is it ready for production?

No. Adesh is experimental, and the language can still change. It is a good fit for learning, command-line tools, prototypes and for anyone curious about compilers. Read the [limitations](/docs/limitations) before you depend on it.

### Which version should I use?

0.3.1 is the current release. 0.4.0 is in development on `main`, and these docs describe it. See [what's new](/docs/whats-new).

### What does it cost?

Nothing. Adesh is open source under the AdeshLang License 2.0, which is compatible with MIT.

## Installing

### How do I install it?

Use an installer from the [install page](/docs/install), or try the [web editor](https://editor.adeshlang.org) without installing anything.

### Do I need LLVM, GCC or Rust?

Not to use Adesh. The compiler and linker are included. You need Rust only to [build Adesh itself](/docs/contributing).

### Something is broken after installing

Run `adesh doctor`. It checks your setup and tells you what to fix. `adesh repair` fixes common problems.

## The language

### How is memory freed without a garbage collector?

Each value has one owner and is freed when the owner goes out of scope. Assigning it to another variable moves it, and using the old name is a compile error:

```adesh
class Session {
  Session(user: string) { this.user = user; }
}

fn main() {
  let a = new Session("asha");
  let b = a;            // a is moved
  println(b.user);      // asha
  // println(a.user);   // error[MEM-E001]: use of moved value `a`
}
```

When several parts of a program need the same value, use [`share`, `strong` and `weak`](/docs/advanced/arc).

### How is it different from Rust?

Adesh borrows the idea of ownership and leaves out most of the notation. There is no `mut`, no `&mut` and no lifetimes to write. It adds classes, exceptions and an interpreter. Rust is mature and checks far more, so choose it when you need those guarantees.

### Does it have classes?

Yes: constructors, inheritance, interfaces, access modifiers and operator overloading. See [structs and classes](/docs/language-guide/structs-classes).

### Does it have generics?

Yes, with plain parameters: `fn first<T>(items: [T]): T`. Bounds such as `<T: Ord>` are not supported.

## Running and speed

### Which engine should I use?

| You want to | Use |
| --- | --- |
| Write and debug | `adesh run app.adesh` |
| Run heavy computation without a build step | `adesh run --njit app.adesh` |
| Give someone a program | `adesh build app.adesh` |
| Run in a browser or a WASI host | `adesh build --target=wasm32-unknown-wasi app.adesh` |

[The engine guide](/docs/backends/overview) compares them.

### How fast is it?

On eight small typed programs, native executables took 1.03 to 1.43 times as long as `rustc -O`. Large programs have not been measured. [Method and results](/docs/performance/benchmarks).

### Can it use my GPU?

No. Adesh does not generate GPU code.

## Getting help

### Where do I ask questions or report bugs?

On [GitHub](https://github.com/adeshlang/adeshlang/issues). For a compiler error, `adesh --explain <code>` often has the answer already.

### How can I contribute?

Start with the [contributing guide](/docs/contributing). Examples, bug reports and fixes to these docs all help.
