/**
 * @copyright 2026 Dhrubajyoti Bhattacharjee
 * @license Apache-2.0
 */

export type Phase = "Focus" | "Break";
export type Status = "idle" | "running" | "paused";

interface TimerOptions {
  workSeconds: number;
  breakSeconds: number;
  onChange: () => void;
  onComplete: (finished: Phase) => void;
}

const TICK_MS = 200;
const WARNING_RATIO = 0.1; // warn the user when 10% of the session is left

export default class Timer {
  #options: TimerOptions;
  #phase: Phase = "Focus";
  #status: Status = "idle";
  #remainingMs: number;
  #deadline = 0;
  #intervalId: ReturnType<typeof setInterval> | undefined;

  constructor(options: TimerOptions) {
    this.#options = options;
    this.#remainingMs = options.workSeconds * 1000;
  }

  getPhase() {
    return this.#phase;
  }

  getStatus() {
    return this.#status;
  }

  getRemainingSeconds() {
    return Math.ceil(this.#remainingMs / 1000);
  }

  getProgressPercent() {
    const fraction = this.getRemainingSeconds() / this.#getDurationSeconds();

    return Math.round(fraction * 100);
  }

  isEndingSoon() {
    const warningSeconds = this.#getDurationSeconds() * WARNING_RATIO;

    return this.getRemainingSeconds() <= warningSeconds;
  }

  #getDurationSeconds() {
    return this.#phase === "Focus"
      ? this.#options.workSeconds
      : this.#options.breakSeconds;
  }

  toggle() {
    if (this.#status === "running") {
      this.#pause();
    } else {
      this.#start();
    }
  }

  skip() {
    this.#moveToNextPhase();
    this.#options.onChange();
  }

  /** Stops the interval. Also used on shutdown, so it must not touch the UI. */
  stopTicking() {
    clearInterval(this.#intervalId);
    this.#intervalId = undefined;
  }

  #start() {
    this.#deadline = Date.now() + this.#remainingMs;
    this.#intervalId = setInterval(() => this.#tick(), TICK_MS);
    this.#status = "running";
    this.#options.onChange();
  }

  #pause() {
    this.stopTicking();
    this.#remainingMs = Math.max(0, this.#deadline - Date.now());

    if (this.#remainingMs === 0) {
      this.#complete();
      return;
    }

    this.#status = "paused";
    this.#options.onChange();
  }

  #tick() {
    this.#remainingMs = Math.max(0, this.#deadline - Date.now());

    if (this.#remainingMs === 0) {
      this.#complete();

      return;
    }

    this.#options.onChange();
  }

  #complete() {
    const finished = this.#phase;
    this.#moveToNextPhase();
    this.#options.onComplete(finished);
    this.#options.onChange();
  }

  #moveToNextPhase() {
    this.stopTicking();
    this.#phase = this.#phase === "Focus" ? "Break" : "Focus";
    this.#remainingMs = this.#getDurationSeconds() * 1000;
    this.#status = "idle";
  }
}
