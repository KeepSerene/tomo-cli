# Contributing to Tomo

## Setup

You need Node.js 26.9.0 or newer and pnpm 12.

```bash
git clone https://github.com/KeepSerene/tomo-cli.git
cd tomo-cli
pnpm install
pnpm dev
```

## Scripts

| Script           | What it does                                |
| ---------------- | ------------------------------------------- |
| `pnpm dev`       | Run from source using Node’s type stripping |
| `pnpm typecheck` | Type-check without emitting files           |
| `pnpm clean`     | Delete `dist/`                              |
| `pnpm build`     | Clean, then compile to `dist/`              |
| `pnpm start`     | Run the compiled app                        |

To pass options in development: `pnpm dev -w 0.5 -b 0.1`.

## Project structure

```
src/
├── bin/cli.ts           # Entry point: argument parsing, launches the app
├── core/
│   ├── timer.ts         # Phase and status state machine
│   └── notify.ts        # Desktop notifications
└── ui/
    ├── app.ts           # Wires renderer, view, timer, and keymap
    ├── constants.ts     # Colors
    ├── keymap.ts        # Key bindings
    ├── renderer.ts      # OpenTUI renderer and app shell
    ├── view.ts          # Builds the UI once and returns a render function
    └── components/      # Title, clock, progress bar, key hints
```

## Design notes

- **The timer knows nothing about the UI.** It reports changes through `onChange`, and the UI reads its getters.
- **Timing does not drift.** The timer stores a deadline and recalculates the remaining time from `Date.now()` on every 200 ms tick.
- **OpenTUI is loaded lazily**, so `--help` and `--version` respond quickly.
- **Notifications are fire-and-forget.** A missing notifier never crashes the timer.
- **TypeScript runs directly in development.** `erasableSyntaxOnly` and `verbatimModuleSyntax` keep the source compatible with Node’s type stripping.

## Dependencies and supply-chain safety

Versions are pinned exactly, the lockfile is committed, and pnpm refuses packages published less than 48 hours ago (`minimumReleaseAge` in `pnpm-workspace.yaml`).

## Releasing (maintainer)

Releases are published manually. Use `pnpm publish`, not `npm publish`: `devEngines` in `package.json` only allows pnpm.

1. Commit and push all changes on `main`.
2. Check the code: `pnpm install --frozen-lockfile && pnpm typecheck && pnpm build`
3. Bump the version (skip for the very first release): `pnpm version patch` (or `minor`, `major`). This commits and tags.
4. Preview the package: `pnpm publish --dry-run`
5. Sign in if needed: `pnpm login`
6. Publish: `pnpm publish` (this rebuilds through `prepack` and asks for 2FA)
7. Push the commit and tag: `git push --follow-tags`
