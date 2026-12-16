# Tomo (友)

[![npm version](https://img.shields.io/npm/v/tomo-cli)](https://www.npmjs.com/package/tomo-cli)
[![npm downloads](https://img.shields.io/npm/dm/tomo-cli)](https://www.npmjs.com/package/tomo-cli)
[![node](https://img.shields.io/node/v/tomo-cli)](https://nodejs.org)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue)](https://github.com/KeepSerene/tomo-cli/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey)](#)

A zen Pomodoro companion for your terminal — 友, _tomo_, "friend" — built with [OpenTUI](https://github.com/sst/opentui).

Tomo runs entirely in your terminal (cross-platform availability): a big ASCII clock, a draining progress bar, color-coded focus/break phases, and a desktop notification when a session ends. Three keys. No config files, no accounts, no telemetry.

## Features

- **Focus / Break cycles** — classic Pomodoro flow with configurable durations
- **Big ASCII clock** — readable from across the room
- **Progress bar** — drains as the session counts down
- **Color-coded phases** — focus (red), break (green), ending-soon (amber), paused (muted)
- **Desktop notifications** — macOS, Linux, and Windows
- **Keyboard-only** — `Space`, `S`, `Q`
- **Type-stripped TypeScript** — `.ts` runs directly in dev, no build step
- **Minimal dependencies** — OpenTUI, Commander, and Node built-ins

## Tech stack

| Layer         | Technology        | Version     | Role                                                        |
| ------------- | ----------------- | ----------- | ----------------------------------------------------------- |
| Runtime       | Node.js           | `>= 26.9.0` | ESM, native type stripping, `node:child_process` for notify |
| Language      | TypeScript        | `7.0.2`     | Source language; stripped in dev, compiled to `dist/`       |
| TUI           | `@opentui/core`   | `0.9.17`    | Terminal renderer, renderables, ASCII clock                 |
| Key handling  | `@opentui/keymap` | `0.9.17`    | Command layer and key bindings                              |
| CLI parsing   | `commander`       | `15.1.0`    | Flags, validation, `--help`, `--version`                    |
| Package mgr   | pnpm              | `12.29.0`   | Install, scripts, supply-chain guards                       |
| Notifications | OS-native         | —           | `osascript` / `notify-send` / PowerShell (no dependency)    |

Everything else — timer state machine, notifications, view composition — is written from scratch against Node built-ins.

## Requirements

- **Node.js >= 26.9.0** (development uses native TypeScript type stripping)
- **pnpm >= 12** (development only — end users just need Node)

## Installation

```bash
# Global install
npm install -g tomo-cli

# Or run without installing
npx tomo-cli
```

## Usage

### Start a session

```bash
# Default: 25 min focus, 5 min break
tomo

# Custom durations (decimals allowed)
tomo --work 50 --break 10
tomo -w 0.5 -b 0.1   # 30s focus, 6s break — handy for testing
```

### Options

| Flag                    | Description                                  | Default |
| ----------------------- | -------------------------------------------- | ------- |
| `-w, --work <minutes>`  | Focus duration in minutes (decimals allowed) | `25`    |
| `-b, --break <minutes>` | Break duration in minutes (decimals allowed) | `5`     |
| `-V, --version`         | Print version                                |         |
| `-h, --help`            | Print help                                   |         |

Durations are validated to the range **1 second – 999 minutes**; decimals are rounded to the nearest second.

### In-app controls

| Key     | Action                  |
| ------- | ----------------------- |
| `Space` | Start / pause the timer |
| `S`     | Skip to the next phase  |
| `Q`     | Quit                    |

When a session completes, you get a desktop notification and the timer switches to the next phase in an **idle** state. Press `Space` to start it.

## Operating guide (first-time users)

1. Open your terminal.
2. Run `npx tomo-cli` (or `tomo` if installed globally).
3. You'll see something like:

   ```
   Focus
   25:00
   ████████████████████████████████████████
   space start/pause • s skip • q quit
   ```

4. Press **Space** to start. The clock counts down and the bar drains.
5. Press **Space** again to pause, **S** to skip to the break, **Q** to quit.
6. When focus ends, a desktop notification fires and the screen flips to **Break** (idle). Press **Space** to start the break.
7. Want a different length? Quit (`Q`) and relaunch with flags:

   ```bash
   tomo --work 45 --break 15
   ```

That's the whole app.

## Development

### Setup

```bash
git clone https://github.com/KeepSerene/tomo-cli.git
cd tomo-cli
pnpm install
```

`pnpm install` is protected by a **2-day minimum release age** (see `pnpm-workspace.yaml`): pnpm refuses to install any package version published less than 48 hours ago. This is a supply-chain safeguard — see [Supply-chain safety](#supply-chain-safety).

### Scripts

| Script           | What it does                                                  |
| ---------------- | ------------------------------------------------------------- |
| `pnpm dev`       | Run from source with Node's type stripping (`src/bin/cli.ts`) |
| `pnpm typecheck` | `tsc --noEmit` — type-check without emitting                  |
| `pnpm build`     | `tsc` — emit JS to `dist/`                                    |
| `pnpm start`     | Run the built app (`dist/bin/cli.js`)                         |
| `pnpm prepack`   | Runs `pnpm build` automatically before pack/publish           |

### Project structure

```
src/
├── bin/
│   └── cli.ts               # Entry: Commander CLI, arg parsing, launches app
├── core/
│   ├── timer.ts             # Phase/status state machine, drift-free deadline math
│   └── notify.ts            # Cross-platform desktop notifications
└── ui/
    ├── app.ts               # Wires renderer, view, timer, keymap
    ├── constants.ts         # Color palette
    ├── keymap.ts            # Key bindings → timer commands
    ├── renderer.ts          # OpenTUI renderer + app shell layout
    ├── view.ts              # Builds UI once, returns a render(timer) refresher
    └── components/
        ├── key-hints.ts     # Bottom key legend
        ├── progress-bar.ts  # Track + fill
        ├── session-title.ts # "Focus" / "Break" / "Paused"
        └── timer-display.ts # ASCII clock + formatTime helper
```

### Architecture notes

- **`Timer` is UI-agnostic.** It owns the state machine (`idle` / `running` / `paused`, `Focus` / `Break`) and calls `onChange` on every tick. The UI only reads getters — it never reaches into timer internals.
- **Drift-free timing.** Rather than decrementing a counter each tick, `Timer` stores a `deadline` timestamp and recomputes `remainingMs = max(0, deadline - Date.now())` on every tick. Pausing recalculates remaining time from the deadline. This avoids drift from `setInterval` jitter.
- **Tick interval is 200 ms.** Fast enough for a smooth bar, slow enough to be cheap. Displayed seconds use `Math.ceil`, so the clock never shows `00:00` while a session is still running.
- **Clean shutdown.** `renderer.on("destroy", …)` stops the interval. `stopTicking()` deliberately doesn't touch the UI, so it's safe to call during teardown.
- **Notifications are fire-and-forget.** Errors from `osascript` / `notify-send` / PowerShell are swallowed — a missing notifier should never crash the timer.

## Technical decisions

### TypeScript config

`tsconfig.json` is tuned for **Node's native type stripping** — running `.ts` directly in development without a build step:

- **`erasableSyntaxOnly: true`** — forbids non-erasable TS syntax (enums, namespaces with runtime code, parameter properties). Guarantees every `.ts` file can be stripped to valid JS.
- **`rewriteRelativeImportExtensions: true`** — rewrites `.ts` import specifiers to `.js` in the emitted output. Lets source use `.ts` extensions (required by type stripping) while `dist/` uses `.js`.
- **`verbatimModuleSyntax: true`** — forces `import type` for type-only imports so they erase cleanly.
- **`module` / `moduleResolution: "nodenext"`** — matches Node's ESM resolution.
- **`target: "es2024"`** — modern output, no downleveling needed on Node 26.
- **`strict: true`** — no implicit `any`, strict null checks.

### Supply-chain safety

- **All dependency versions are pinned exactly** (no `^` or `~`). No surprise upgrades.
- **`minimumReleaseAge: 2880`** in `pnpm-workspace.yaml` — pnpm refuses any package version published less than 48 hours ago. This blunts the most common npm supply-chain attack.
- **`pnpm-lock.yaml` is committed.** Reproducible installs across machines.
- **`overrides`** pins the `typescript` peer dependency of `bun-ffi-structs` to `^5 || ^7`, keeping the dependency graph consistent.

## License

[Apache-2.0](https://github.com/KeepSerene/tomo-cli/blob/main/LICENSE) © Dhrubajyoti Bhattacharjee
