/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import {
  BoxRenderable,
  createCliRenderer,
  type CliRenderer,
} from "@opentui/core";

export async function createRenderer() {
  const renderer = await createCliRenderer({ exitOnCtrlC: true });

  return renderer;
}

export function createAppShell(renderer: CliRenderer) {
  return new BoxRenderable(renderer, {
    id: "app-shell",
    width: "100%",
    height: "100%",
    paddingX: 2,
    paddingY: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 1,
  });
}
