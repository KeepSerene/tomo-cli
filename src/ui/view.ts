/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import type { CliRenderer } from "@opentui/core";
import { createAppShell } from "./renderer.ts";
import createSessionTitle from "./components/session-title.ts";
import createTimerDisplay, { formatTime } from "./components/timer-display.ts";
import createProgressBar from "./components/progress-bar.ts";
import createKeyHints from "./components/key-hints.ts";
import { COLORS } from "./constants.ts";
import type Timer from "../core/timer.ts";

/** Builds the screen once and returns a function that refreshes it. */
export default function createView(renderer: CliRenderer) {
  const appShell = createAppShell(renderer);
  const title = createSessionTitle(renderer);
  const clock = createTimerDisplay(renderer);
  const progress = createProgressBar(renderer);

  appShell.add(title);
  appShell.add(clock);
  appShell.add(progress.track);
  appShell.add(createKeyHints(renderer));
  renderer.root.add(appShell);

  return function render(timer: Timer) {
    const phase = timer.getPhase();
    const phaseColor = phase === "Focus" ? COLORS.primary : COLORS.secondary;
    const color = timer.isEndingSoon() ? COLORS.warning : phaseColor;

    title.content =
      timer.getStatus() === "paused" ? `${phase} (paused)` : phase;
    title.fg = color;
    clock.text = formatTime(timer.getRemainingSeconds());
    clock.color = color;
    progress.fill.width = `${timer.getProgressPercent()}%`;
    progress.fill.backgroundColor = color;
  };
}
