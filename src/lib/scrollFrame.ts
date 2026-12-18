/** Runs `update` now and then at most once per frame while the window scrolls or resizes. */
export function onScrollFrame(update: () => void) {
  let frame = 0;
  const run = () => {
    frame = 0;
    update();
  };
  const wake = () => {
    frame ||= requestAnimationFrame(run);
  };
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", wake);
  wake();

  return () => {
    window.removeEventListener("scroll", wake);
    window.removeEventListener("resize", wake);
    cancelAnimationFrame(frame);
  };
}
