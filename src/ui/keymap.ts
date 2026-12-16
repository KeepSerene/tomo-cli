/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import type { CliRenderer } from "@opentui/core";
import type Timer from "../core/timer.ts";
import { createDefaultOpenTuiKeymap } from "@opentui/keymap/opentui";

export default function createKeymap(renderer: CliRenderer, timer: Timer) {
  const keymap = createDefaultOpenTuiKeymap(renderer);

  keymap.registerLayer({
    commands: [
      { name: "timer.toggle", run: () => timer.toggle() },
      { name: "timer.skip", run: () => timer.skip() },
      { name: "app.quit", run: () => renderer.destroy() },
    ],
    bindings: [
      { key: "space", cmd: "timer.toggle" },
      { key: "s", cmd: "timer.skip" },
      { key: "q", cmd: "app.quit" },
    ],
  });
}
