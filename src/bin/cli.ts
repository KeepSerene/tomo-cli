#!/usr/bin/env node

/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

import pkg from "../../package.json" with { type: "json" };
import { Command, InvalidArgumentError } from "commander";

function isNodeSupported() {
  const [major = 0, minor = 0] = process.versions.node.split(".").map(Number);

  return major > 26 || (major === 26 && minor >= 9);
}

const toSeconds = (minutes: number) => Math.round(minutes * 60);

function parseMinutes(value: string): number {
  if (!/^\d*\.?\d+$/.test(value)) {
    throw new InvalidArgumentError("Use a positive number, like 25 or 0.5.");
  }

  const mins = Number(value);

  if (toSeconds(mins) < 1 || mins > 999) {
    throw new InvalidArgumentError(
      "Use a duration from 1 second to 999 minutes.",
    );
  }

  return mins;
}

const program = new Command();

program
  .name("tomo")
  .version(pkg.version)
  .description("A zen Pomodoro companion for your terminal")
  .option(
    "-w, --work <minutes>",
    "focus minutes (decimals allowed)",
    parseMinutes,
    25,
  )
  .option(
    "-b, --break <minutes>",
    "break minutes (decimals allowed)",
    parseMinutes,
    5,
  )
  .action(async (options: { work: number; break: number }) => {
    if (!isNodeSupported()) {
      program.error(
        `Tomo needs Node.js 26.9.0 or newer. You have ${process.versions.node}.`,
      );
    }

    process.removeAllListeners("warning");
    process.on("warning", (warning) => {
      if (
        warning.name === "ExperimentalWarning" &&
        warning.message.includes("FFI")
      ) {
        return;
      }

      console.warn(warning);
    });

    const { default: startApp } = await import("../ui/app.ts");

    await startApp({
      workSeconds: toSeconds(options.work),
      breakSeconds: toSeconds(options.break),
    });
  });

await program.parseAsync();
