import { createProgram, themeColor } from "./webgl";

/** Pointer marks a backdrop remembers at once. */
export const TRAIL = 8;

type Options = {
  /**
   * Fragment shader. Besides `colors`, it may use: u_scale (device px per CSS
   * px), u_width and u_height (CSS px), u_time, u_intro (0–1 fade-in) and u_trail[TRAIL]
   * (x, y in CSS px from the top left, strength, age in seconds).
   */
  fragment: string;
  /** Colour uniforms and the theme tokens that fill them. */
  colors: Record<string, string>;
  maxDpr: number;
  /** Larger canvases render below full resolution. */
  maxPixels: number;
  /** Marks left by the pointer: CSS px between them, and how strong they are. */
  move: { spacing: number; strength: number };
  press: { strength: number };
  /** How quickly marks appear and fade, per second. */
  soak: number;
  dry: number;
};

const INTRO_SECONDS = 1.6;

export const vertexSource = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/** Makes a `useGlCanvas` starter that fills the canvas with a fragment shader. */
export function shaderBackdrop(options: Options) {
  return (canvas: HTMLCanvasElement, host: HTMLElement) => {
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
    const program = gl && createProgram(gl, vertexSource, options.fragment);
    if (!gl || !program) return () => {};

    const controller = new AbortController();
    const { signal } = controller;
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uScale = uniform("u_scale");
    const uWidth = uniform("u_width");
    const uHeight = uniform("u_height");
    const uTime = uniform("u_time");
    const uIntro = uniform("u_intro");
    const uTrail = uniform("u_trail");

    gl.useProgram(program);
    for (const [name, token] of Object.entries(options.colors)) {
      gl.uniform3fv(uniform(name), themeColor(token));
    }

    // One triangle that covers the whole canvas.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPosition = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const trail = new Float32Array(TRAIL * 4);
    const targets = new Float32Array(TRAIL);
    let trailIndex = 0;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = false;

    const draw = () => {
      gl.uniform1f(uTime, time);
      gl.uniform1f(uIntro, reducedMotion.matches ? 1 : Math.min(time / INTRO_SECONDS, 1));
      gl.uniform4fv(uTrail, trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += delta;
      const dry = Math.exp(-delta * options.dry);
      const soak = 1 - Math.exp(-delta * options.soak);
      for (let i = 0; i < TRAIL; i++) {
        targets[i] *= dry;
        trail[i * 4 + 2] += (targets[i] - trail[i * 4 + 2]) * soak;
        trail[i * 4 + 3] += delta;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    /** Runs the loop only while the canvas is on screen and motion is welcome. */
    const update = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        trail.fill(0);
        targets.fill(0);
        draw();
      } else if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      const scale = Math.min(
        window.devicePixelRatio || 1,
        options.maxDpr,
        Math.sqrt(options.maxPixels / (width * height)),
      );
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uScale, scale);
      gl.uniform1f(uWidth, width);
      gl.uniform1f(uHeight, height);
      draw();
    };

    let lastX = Infinity;
    let lastY = Infinity;
    const mark = (event: PointerEvent, strength: number, spacing: number) => {
      if (reducedMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (Math.hypot(x - lastX, y - lastY) < spacing) return;
      lastX = x;
      lastY = y;
      trail.set([x, y, 0, 0], trailIndex * 4);
      targets[trailIndex] = strength;
      trailIndex = (trailIndex + 1) % TRAIL;
    };
    const { move, press } = options;
    host.addEventListener("pointermove", (event) => mark(event, move.strength, move.spacing), {
      signal,
      passive: true,
    });
    host.addEventListener("pointerdown", (event) => mark(event, press.strength, 0), {
      signal,
      passive: true,
    });
    document.addEventListener("visibilitychange", update, { signal });
    reducedMotion.addEventListener("change", update, { signal });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    viewObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  };
}
