/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import {
  BoxRenderable,
  TextRenderable,
  TextAttributes,
  type CliRenderer,
} from "@opentui/core";
import { COLORS } from "../constants.ts";

const KEY_HINTS = [
  { key: "space", action: "start/pause" },
  { key: "s", action: "skip" },
  { key: "q", action: "quit" },
];

export default function createKeyHints(renderer: CliRenderer) {
  const hintBar = new BoxRenderable(renderer, {
    id: "key-hints",
    flexDirection: "row",
    justifyContent: "center",
    columnGap: 1,
  });

  for (const [index, { key, action }] of KEY_HINTS.entries()) {
    if (index > 0) {
      hintBar.add(
        new TextRenderable(renderer, { content: "•", fg: COLORS.muted }),
      );
    }

    const hint = new BoxRenderable(renderer, {
      flexDirection: "row",
      gap: 1,
    });

    hint.add(
      new TextRenderable(renderer, {
        content: key,
        fg: COLORS.onShell,
      }),
    );

    hint.add(
      new TextRenderable(renderer, {
        content: action,
        fg: COLORS.onMuted,
        attributes: TextAttributes.BOLD,
      }),
    );

    hintBar.add(hint);
  }

  return hintBar;
}
