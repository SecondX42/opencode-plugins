# OpenCode Desktop plugins

A small collection of GUI plugins for OpenCode Desktop. Each plugin is a
self-contained package in its own folder.

| Plugin | What it does |
| --- | --- |
| [`2d-stargate`](2d-stargate/) | Floating Canvas 2D stargate: sessions send beams through the portal, answers strike it, subagents get smaller beams. |
| [`go-limits-psychoscript`](go-limits-psychoscript/) | Compact OpenCode Go allowance meter in the sidebar (Psychoscript, OpenCode Desktop 2.6.0+). |

> [!NOTE]
> `2d-stargate` is still on the legacy Electron `.cjs` GUI bundle and is being
> migrated to Psychoscript (`plugin.toml` + `init.js`) separately. OpenCode
> Desktop 2.6.0 no longer loads legacy `.cjs` bundles.

## Install

Copy the plugin folder you need into OpenCode's global plugin directory:

```text
~/.config/opencode/plugins/<plugin>/
```

OpenCode Desktop discovers immediate plugin directories there:

- Psychoscript plugins (`go-limits-psychoscript`) are loaded from `plugin.toml` + `init.js`; no build step is needed.
- Legacy plugins (`2d-stargate`) are loaded from their `./gui-experimental` bundle on older Desktop versions.

Restart the app or use `/reload` after adding a plugin.

## Build

Only the legacy `2d-stargate` package has a build:

```bash
cd 2d-stargate
npm install
npm run build
```

Its committed `dist/gui-experimental.cjs` is the bundle older OpenCode Desktop
versions load. `go-limits-psychoscript` is plain CommonJS Psychoscript and needs
no build step.
