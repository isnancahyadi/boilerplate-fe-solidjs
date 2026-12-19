import { vi } from "vitest";

let now = 1000;
vi.spyOn(globalThis.performance, "now").mockImplementation(() => now);

// Zag machine effects rely on rAF; happy-dom paces it unreliably, so run frames on the next task (ark-ui setup-test.ts pattern)
const rafCallbacks = new Map<number, FrameRequestCallback>();
let rafId = 1;

vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) => {
  const id = rafId++;
  rafCallbacks.set(id, fn);
  now += 16;
  setTimeout(() => {
    const callback = rafCallbacks.get(id);
    if (callback) {
      rafCallbacks.delete(id);
      callback(now);
    }
  }, 0);
  return id;
});

vi.stubGlobal("cancelAnimationFrame", (id: number) => {
  rafCallbacks.delete(id);
});
