---
id: observatory
title: Adesh Observatory
sidebar_label: Observatory
description: Record and inspect the time, memory and compiler stages of Adesh runs and builds.
---

# Adesh Observatory

Something got slower. Observatory tells you which stage, in which run.

While it is open, it records each `adesh` run and build on your machine: how long the compiler stages took, which engine ran, the exit code, and CPU and memory use. The same data is available in the terminal, as JSON or CSV, and in a desktop app.

## Open the dashboard

```bash
adesh monitor
```

| Key | Action |
| --- | --- |
| `↑` `↓` or `k` `j` | Move through the sessions |
| `r` | Refresh |
| `c` or `x` | Delete all recorded sessions |
| `q` or `Esc` | Quit |

## Record without the dashboard

Nothing is recorded while the dashboard is closed. In CI or a script, turn recording on yourself:

```bash
ADESH_OBSERVATORY_CAPTURE=1 adesh build main.adesh
adesh monitor list
```

## Use it in scripts

```bash
# The latest sessions
adesh monitor list --limit 20

# Everything about one session, and the time of each compiler stage
adesh monitor show <session-id>
adesh monitor trace <session-id>

# A report for your CI
adesh monitor export <session-id> --format json --out report.json
```

`adesh aro` and `adesh observatory` are other names for the same command.

## Where the data goes

Sessions are stored in `~/.adesh/observatory.db` on your computer.

- Delete the history: `adesh monitor purge`
- Turn recording off: set `ADESH_NO_OBSERVATORY=1`

If nothing is recorded, run `adesh monitor doctor`.
