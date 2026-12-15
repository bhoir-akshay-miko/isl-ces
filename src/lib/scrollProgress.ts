/** Where an element's top edge is, as a share of the window, when progress starts and ends. */
const START = 0.94;
const END = 0.5;
/** Boxes further right lag slightly, so a row runs left to right. */
const ROW_LAG = 0.12;
/** How quickly progress catches up with the scroll position, per second. */
const CATCH_UP = 9;

type Listener = (progress: number, width: number, height: number) => void;
type Tracked = { listener: Listener; value: number; shown: string };

const tracked = new Map<HTMLElement, Tracked>();
let reducedMotion: MediaQueryList | null = null;
let frame = 0;
let last = 0;

function tick(now: number) {
  const ease = 1 - Math.exp((-CATCH_UP * Math.min(now - last, 50)) / 1000);
  last = now;
  const { innerWidth, innerHeight } = window;

  // Read every position before writing any styles, so layout runs only once.
  const rects = [...tracked].map(([element, state]) => ({
    state,
    rect: element.getBoundingClientRect(),
  }));

  let moving = false;
  for (const { state, rect } of rects) {
    const lag = (Math.max(rect.left, 0) / innerWidth) * ROW_LAG;
    const raw = (START - lag - rect.top / innerHeight) / (START - END - ROW_LAG);
    const target = reducedMotion?.matches ? 1 : Math.min(Math.max(raw, 0), 1);
    const gap = target - state.value;
    if (Number.isNaN(state.value) || Math.abs(gap) < 0.002) state.value = target;
    else {
      state.value += gap * ease;
      moving = true;
    }
    const shown = `${state.value} ${rect.width} ${rect.height}`;
    if (shown === state.shown) continue;
    state.shown = shown;
    state.listener(state.value, rect.width, rect.height);
  }
  frame = moving ? requestAnimationFrame(tick) : 0;
}

function wake() {
  if (frame) return;
  last = performance.now();
  frame = requestAnimationFrame(tick);
}

/**
 * Reports 0–1 as the element scrolls up into the window, smoothed, and back
 * down again when scrolling away. All elements share one loop, which stops
 * when nothing is moving. Reduced-motion visitors always get 1.
 */
export function trackScrollProgress(element: HTMLElement, listener: Listener) {
  if (!tracked.size) {
    reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    reducedMotion.addEventListener("change", wake);
  }
  tracked.set(element, { listener, value: NaN, shown: "" });
  wake();

  return () => {
    tracked.delete(element);
    if (tracked.size) return;
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    reducedMotion?.removeEventListener("change", wake);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}
