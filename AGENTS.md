# AGENTS.md

Collection of self-contained OpenCode Desktop GUI plugins. Each top-level folder
is its own package with its own entrypoint; the repository root is not a
workspace and has no shared build.

## Packages

| Folder | Kind | Main files |
| --- | --- | --- |
| `2d-stargate` | legacy server + GUI | `src/index.ts` (server config RPC), `src/rpc.ts` (typed contract), `src/gui.tsx` (GUI entry), `src/gui/floating.tsx` (window/docking), `src/gui/stargate/*` (Canvas 2D renderer), `src/config.ts` (shared defaults + validation) |
| `go-limits-psychoscript` | Psychoscript GUI (OpenCode Desktop 2.6.0+) | `plugin.toml` (manifest, `contract = "1.21"`), `init.js` (window half: sidebar meter + commands), `README.md` |

`go-limits-psychoscript` uses `@opencode/plugin` + `@opencode/ui` inside the
Desktop Psychoscript runtime (`defineWindow`, `ctx.AddSlot`, `ctx.AddCommand`,
declarative `ui.*` nodes). There is no DOM, Solid, CSS injection or Vite bundle.

`2d-stargate` is still on the legacy `@opencode/plugin/gui` + Vite build and is
pending a separate Psychoscript migration.

## Build and verify

`go-limits-psychoscript` needs no build. Verify its syntax with:

```bash
node --check go-limits-psychoscript/init.js
```

For `2d-stargate` (legacy bundle):

```bash
cd 2d-stargate
npm install        # first time only
npm run typecheck  # tsc --noEmit
npm run build      # vite build, refreshes the committed bundle
```

`npm run watch` rebuilds continuously. `2d-stargate` also has `npm run preview`
— a standalone tuning page on port 5180 (`strictPort`).

There are no tests, lint, formatting, CI, or root scripts. Verification is
syntax/typecheck + build where applicable, the OpenCode log, and a manual check
in Desktop.

## Exploration and tooling

Generic search, documentation, and PowerShell rules live in the global
`~/.config/opencode/AGENTS.md`.

- Psychoscript API truth source: unpack `@opencode/plugin@2.6.0` and read
  `gui-experimental/opencode.d.ts`, `gui-experimental/plugin.schema.json`, and
  `gui-experimental/tsconfig.json`.
- Legacy GUI API declarations: `<package>/node_modules/@opencode/plugin/dist/gui/*.d.ts`.
- Scope listings to the package being changed (dependency analysis is the
  exception). For `app.asar`, extract one file or a 2-3 KB window.

## Committed bundles — legacy 2d-stargate

Desktop 2.4.x loads the bundle, not `src`. Source changes without `npm run build`
have no effect.

- `2d-stargate`: `dist/gui-experimental.cjs`, referenced by
  `exports["./gui-experimental"]`.

Never hand-edit the built `.cjs` files. OpenCode Desktop 2.6.0 rejects legacy
`.cjs` bundles with a WARN and requires `plugin.toml`.

## Install and discovery

- This repo is checked out directly in OpenCode's global plugin directory, so
  these folders are live plugins (`2d-stargate`, `go-limits-psychoscript`).
- Immediate package directories under `~/.config/opencode/plugins/` are
  discovered automatically.
- `go-limits-psychoscript` loads from `plugin.toml` (`entry = "init.js"`) with no
  `opencode.json` entry.
- `2d-stargate` still resolves `./gui-experimental` on older Desktop versions.
- After changing a plugin, restart Desktop or run `/reload`.
- The root `package.json` (webview-bun) is untracked local tooling and is
  gitignored; do not treat it as a workspace manifest.

## 2d-stargate specifics

- The server reads `2d-stargate.config.json` per request and writes normalized
  JSON via temp file + rename. Override the path with
  `PLUGIN_2D_STARGATE_CONFIG`.
- Add every new config field in four places: the type, `DEFAULT_CONFIG`,
  `normalizeConfig` clamps, and the settings panel in `src/gui/stargate/view.tsx`.
- `assignConfig` mutates section objects in place because the renderer keeps
  references to them. Do not replace whole sections on live edits.
- The GUI subscribes to the desktop event stream and treats sessions with a
  parent as subagents. It aborts and resubscribes after idle gaps to recover
  from a stuck stream.
- Deterministic preview screenshots: `?scenario=launch|fire|pierce|subs`,
  `&freeze=<ms>`, `&seed=<n>`, and `?bench` for frame timing.
- It previously docked to `[data-go-limits="sidebar"]`; with the Psychoscript
  `go-limits-psychoscript` plugin there is no DOM host to anchor to.

## Docs

Root `README.md` is English; `go-limits-psychoscript/README.md` is Russian.
Keep install instructions consistent with the actual entrypoint (`plugin.toml`
for Psychoscript, `dist/gui-experimental.cjs` for legacy `2d-stargate`).
