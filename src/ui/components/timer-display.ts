/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import { ASCIIFontRenderable, type CliRenderer } from "@opentui/core";

export function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;

  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function createTimerDisplay(renderer: CliRenderer) {
  return new ASCIIFontRenderable(renderer, {
    id: "timer-display",
    font: "block",
  });
}
