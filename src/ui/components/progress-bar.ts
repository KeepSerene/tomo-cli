/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import { BoxRenderable, type CliRenderer } from "@opentui/core";
import { COLORS } from "../constants.ts";

export default function createProgressBar(renderer: CliRenderer) {
  const track = new BoxRenderable(renderer, {
    id: "progress-bar",
    width: "100%",
    maxWidth: 80,
    height: 1,
    backgroundColor: COLORS.muted,
  });

  const fill = new BoxRenderable(renderer, { height: 1 });
  track.add(fill);

  return { track, fill };
}
