# Tomo (友)

[![npm version](https://img.shields.io/npm/v/%40keepserene%2Ftomo)](https://www.npmjs.com/package/@keepserene/tomo)
[![npm downloads](https://img.shields.io/npm/dm/%40keepserene%2Ftomo)](https://www.npmjs.com/package/@keepserene/tomo)
[![node](https://img.shields.io/node/v/%40keepserene%2Ftomo)](https://nodejs.org)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue)](https://github.com/KeepSerene/tomo-cli/blob/main/LICENSE)

A zen Pomodoro companion for your terminal. _Tomo_ (友) means “friend”.

A big ASCII clock, a draining progress bar, color-coded focus and break phases, and a desktop notification when a session ends. No config files, no accounts, no telemetry.

## Quick start

```bash
npx @keepserene/tomo
```

Or install it globally and use the `tomo` command:

```bash
npm install -g @keepserene/tomo
tomo
```

**Requires Node.js 26.9.0 or newer.**

## Screenshots

|                                                                                          Focus                                                                                           |                                                              Break (paused)                                                               |                                                                                   Ending soon (paused)                                                                                   |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| ![Tomo CLI during an active focus session with a red ASCII countdown clock and draining progress bar](https://raw.githubusercontent.com/KeepSerene/tomo-cli/main/screenshots/focus.jpeg) | ![Tomo CLI paused during a green break session](https://raw.githubusercontent.com/KeepSerene/tomo-cli/main/screenshots/break-paused.jpeg) | ![Tomo CLI paused during the final 10 percent of a focus session highlighted in amber](https://raw.githubusercontent.com/KeepSerene/tomo-cli/main/screenshots/warning-focus-paused.jpeg) |

## Features

- **Focus and break cycles** with configurable durations
- **Big ASCII clock** that is readable from across the room
- **Progress bar** that drains as the session counts down
- **Color-coded phases:** focus (red), break (green), ending soon (amber, last 10%)
- **Desktop notifications** on macOS, Linux, and Windows
- **Keyboard-only** controls

## Usage

```bash
tomo                       # 25 min focus, 5 min break
tomo --work 50 --break 10  # custom durations
tomo -w 1.25 -b 0.5        # 1 min 15 s focus, 30 s break
```

| Option                  | Description    | Default |
| ----------------------- | -------------- | ------- |
| `-w, --work <minutes>`  | Focus duration | `25`    |
| `-b, --break <minutes>` | Break duration | `5`     |
| `-V, --version`         | Print version  |         |
| `-h, --help`            | Print help     |         |

Decimals are allowed. Durations can be from 1 second to 999 minutes and are rounded to the nearest second.

### Controls

| Key      | Action                 |
| -------- | ---------------------- |
| `Space`  | Start or pause         |
| `S`      | Skip to the next phase |
| `Q`      | Quit                   |
| `Ctrl+C` | Quit                   |

When a session completes, Tomo sends a notification and moves to the next phase. The timer waits for you: press `Space` to start it.

## Notifications

| Platform | Uses          | Note                                                           |
| -------- | ------------- | -------------------------------------------------------------- |
| macOS    | `osascript`   | Allow notifications if your system asks or hides them          |
| Linux    | `notify-send` | Provided by `libnotify` (`libnotify-bin` on Debian and Ubuntu) |
| Windows  | PowerShell    | The toast appears under Windows PowerShell                     |

If a notification cannot be shown, the timer carries on normally.

## Built with

TypeScript, [OpenTUI](https://github.com/sst/opentui), and [Commander](https://github.com/tj/commander.js).

## Contributing

Setup, architecture, and release steps are in [CONTRIBUTING.md](https://github.com/KeepSerene/tomo-cli/blob/main/CONTRIBUTING.md). Found a bug? [Open an issue](https://github.com/KeepSerene/tomo-cli/issues).

## License

[Apache-2.0](https://github.com/KeepSerene/tomo-cli/blob/main/LICENSE) © Dhrubajyoti Bhattacharjee
