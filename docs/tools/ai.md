---
id: ai
title: Adesh Intelligence
sidebar_label: Adesh Intelligence (AI)
description: The optional AI assistant in the Adesh toolchain. Explains, generates and fixes code, and checks it with the compiler.
---

# Adesh Intelligence

`adesh ai` is an assistant that knows the language and has to answer to the compiler. When it proposes a fix, the compiler checks the result before you see it as a patch.

It is optional. Running, checking and building programs never needs an API key, a model or a network connection.

## Set it up

Use a model on your own machine:

```bash
adesh ai setup --provider ollama --base-url http://localhost:11434 --model llama3
```

Or a hosted provider. The key stays in an environment variable:

```bash
adesh ai setup --provider openai --api-key-env OPENAI_API_KEY --model gpt-4.1
```

OpenAI, Anthropic, Gemini, Ollama and servers compatible with the OpenAI API are supported. Check the result with `adesh ai status`.

## Everyday commands

```bash
adesh ai diagnose broken.adesh      # compiler errors, explained
adesh ai explain main.adesh         # what this file does
adesh ai fix broken.adesh           # show a patch
adesh ai fix broken.adesh --apply --yes   # write the patch
adesh ai generate "a function that adds two integers"
adesh ai chat
```

`adesh ai intel` shows what the compiler knows, for example who owns a value:

```bash
adesh ai intel ownership main.adesh
adesh ai intel ir main.adesh mir
```

## Agents

Agents work in several steps and can read files and compiler output in your workspace. They have limits on time and number of steps.

```bash
adesh ai agent list
adesh ai agent exec debugger "check main.adesh"
```

## What it may do

- Files are written only when you pass `--yes`.
- It reads files only inside the workspace.
- `adesh ai mode offline` makes no network requests. `adesh ai mode local` never falls back to a cloud provider.
- With a hosted provider, your prompt and the code it needs are sent to that provider.

## Connect other tools

`adesh ai mcp start` serves the compiler tools over the Model Context Protocol, and `adesh ai a2a serve` offers them to other agents. Run `adesh ai --help` for every command.

AI output can be wrong even if it compiles. Review it as you would review any other change.
