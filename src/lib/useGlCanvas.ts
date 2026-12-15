import { useEffect, useRef } from "react";

/**
 * Runs `start` on a canvas and its parent element, restarting it if the browser
 * drops and restores the WebGL context. `start` returns its own cleanup and must
 * be defined at module level, since a new function restarts the canvas.
 */
export function useGlCanvas(start: (canvas: HTMLCanvasElement, host: HTMLElement) => () => void) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    let stop = start(canvas, host);
    const onLost = (event: Event) => {
      event.preventDefault();
      stop();
    };
    const onRestored = () => {
      stop = start(canvas, host);
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      stop();
    };
  }, [start]);

  return ref;
}
