/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import {
  TextAttributes,
  TextRenderable,
  type CliRenderer,
} from "@opentui/core";
import { COLORS } from "../constants.ts";

export default function createSessionTitle(renderer: CliRenderer) {
  return new TextRenderable(renderer, {
    id: "session-title",
    fg: COLORS.onShell,
    attributes: TextAttributes.BOLD,
  });
}
