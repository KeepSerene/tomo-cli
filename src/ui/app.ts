/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import { createRenderer } from "./renderer.ts";
import createView from "./view.ts";
import createKeymap from "./keymap.ts";
import Timer from "../core/timer.ts";
import notify from "../core/notify.ts";

interface AppOptions {
  workSeconds: number;
  breakSeconds: number;
}

export default async function startApp(options: AppOptions) {
  const renderer = await createRenderer();
  const render = createView(renderer);

  const timer = new Timer({
    ...options,
    onChange: () => render(timer),
    onComplete: notify,
  });

  renderer.on("destroy", () => timer.stopTicking());
  createKeymap(renderer, timer);
  render(timer);
}
