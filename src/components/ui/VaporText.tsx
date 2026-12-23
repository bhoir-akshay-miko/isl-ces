"use client";

import { useEffect, useRef } from "react";
import { createProgram, themeColor } from "@/lib/webgl";
import styles from "./VaporText.module.css";

const CONDENSE_SECONDS = 1.8;
const DISSOLVE_SECONDS = 1.3;
/** Pointer positions remembered at once, so blown letters settle behind the cursor. */
const TRAIL = 10;
const BYTES_PER_GRAIN = 16;

const vertexSource = `
precision highp float;

attribute vec2 a_home;   // resting place, device px from the canvas's top left
attribute vec4 a_color;
attribute vec4 a_seed;

uniform vec2 u_size;
uniform float u_font;
uniform float u_dpr;
uniform float u_time;
uniform float u_progress;
uniform float u_leaving;
uniform vec3 u_trail[${TRAIL}]; // x, y, strength
uniform vec3 u_vapor;

varying vec4 v_color;

void main() {
  vec2 q = a_home / u_font;

  // Neighbouring grains leave together, in wisps.
  float clump = 0.5 + 0.25 * (sin(q.x * 9.0 + sin(q.y * 7.0) * 1.7) + sin(q.y * 11.0 - q.x * 5.0));
  float order = a_home.x / u_size.x * 0.65 + clump * 0.25 + a_seed.x * 0.1;
  float local = smoothstep(0.0, 1.0, clamp(u_progress * 1.9 - order * 0.9, 0.0, 1.0));
  float loose = mix(1.0 - local, local, u_leaving);

  vec2 push = vec2(0.0);
  float blown = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 away = q - u_trail[i].xy / u_font;
    float near = exp(-dot(away, away) * 9.0) * u_trail[i].z;
    blown += near;
    push += away * near;
  }
  loose = max(loose, min(blown * (0.45 + clump * 0.5 + a_seed.x * 0.2), 0.95));

  // Slow air currents, plus a little scatter so the wisps read as dust.
  vec2 air = vec2(
    sin(q.y * 4.0 + u_time * 0.9) + sin(q.y * 9.0 - q.x * 3.0 + u_time * 1.3) * 0.5,
    cos(q.x * 4.5 - u_time * 0.8) * 0.6
  );
  float spin = a_seed.y * 6.2831853;
  vec2 scatter = vec2(cos(spin), sin(spin)) * a_seed.z;
  vec2 drift = air * 0.2 + scatter * 0.32 + vec2(0.12, -0.55 * (0.4 + a_seed.w)) + push * 0.8;

  vec2 pos = a_home + drift * loose * sqrt(loose) * u_font;
  gl_Position = vec4((pos / u_size * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0);
  gl_PointSize = 1.0 + loose * u_dpr * 0.7;

  float alpha = a_color.a * pow(1.0 - loose, 1.4);
  v_color = vec4(mix(a_color.rgb, u_vapor, min(loose * 1.6, 1.0)) * alpha, alpha);
}
`;

const fragmentSource = `
precision mediump float;
varying vec4 v_color;
void main() {
  gl_FragColor = v_color;
}
`;

/** The element's speckle texture, so grains carry the same colours as the text. */
async function loadTexture(style: CSSStyleDeclaration) {
  const url = /url\("?(.+?)"?\)/.exec(style.backgroundImage)?.[1];
  if (!url) throw new Error("VaporText needs a background image to take its colours from");
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

let cachedTile: { src: string; tile: HTMLCanvasElement } | null = null;

/**
 * Scales the texture with plain bilinear sampling, as browsers do for CSS
 * backgrounds. Canvas's own scaling averages the speckle away, which would show
 * as a jump in contrast when the real text takes over.
 */
function shrinkTexture(texture: HTMLImageElement, width: number) {
  if (cachedTile?.src === texture.src && cachedTile.tile.width === width) return cachedTile.tile;

  const { naturalWidth: w, naturalHeight: h } = texture;
  const source = document.createElement("canvas");
  source.width = w;
  source.height = h;
  const sourceCtx = source.getContext("2d", { willReadFrequently: true });
  const tile = document.createElement("canvas");
  tile.width = width;
  tile.height = Math.round((width * h) / w);
  const tileCtx = tile.getContext("2d");
  if (!sourceCtx || !tileCtx) return null;

  sourceCtx.drawImage(texture, 0, 0);
  const from = sourceCtx.getImageData(0, 0, w, h).data;
  const output = tileCtx.createImageData(tile.width, tile.height);
  const to = output.data;
  for (let y = 0, o = 0; y < tile.height; y++) {
    const sy = ((y + 0.5) * h) / tile.height - 0.5;
    const y0 = Math.floor(sy);
    const fy = sy - y0;
    for (let x = 0; x < tile.width; x++, o += 4) {
      const sx = ((x + 0.5) * w) / tile.width - 0.5;
      const x0 = Math.floor(sx);
      const fx = sx - x0;
      let r = 0;
      let g = 0;
      let b = 0;
      let alpha = 0;
      for (let corner = 0; corner < 4; corner++) {
        const dx = corner & 1;
        const dy = corner >> 1;
        const i = (((y0 + dy + h) % h) * w + ((x0 + dx + w) % w)) * 4;
        const weight = (dx ? fx : 1 - fx) * (dy ? fy : 1 - fy) * from[i + 3];
        r += from[i] * weight;
        g += from[i + 1] * weight;
        b += from[i + 2] * weight;
        alpha += weight;
      }
      if (!alpha) continue;
      to[o] = r / alpha;
      to[o + 1] = g / alpha;
      to[o + 2] = b / alpha;
      to[o + 3] = alpha;
    }
  }
  tileCtx.putImageData(output, 0, 0);
  cachedTile = { src: texture.src, tile };
  return tile;
}

/**
 * Paints the text exactly where the browser laid it out, wrapping included, and
 * returns one grain per covered device pixel.
 */
function sampleText(text: HTMLElement, canvas: HTMLCanvasElement, texture: HTMLImageElement) {
  const node = text.firstChild as Text;
  const style = getComputedStyle(text);
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const font = parseFloat(style.fontSize);

  const range = document.createRange();
  const lines: { left: number; top: number; right: number; words: { x: number; word: string }[] }[] =
    [];
  for (const match of node.data.matchAll(/\S+/g)) {
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].length);
    const rect = range.getBoundingClientRect();
    let line = lines.at(-1);
    if (!line || Math.abs(line.top - rect.top) > 2) {
      line = { left: rect.left, top: rect.top, right: rect.right, words: [] };
      lines.push(line);
    }
    line.right = rect.right;
    const word = style.textTransform === "uppercase" ? match[0].toUpperCase() : match[0];
    line.words.push({ x: rect.left, word });
  }

  // Leave room for vapor around the text, and land on whole device pixels.
  const snap = (value: number) => Math.floor(value * dpr) / dpr;
  const left = snap(Math.min(...lines.map((line) => line.left)) - font * 0.6);
  const top = snap(lines[0].top - font);
  const width = Math.ceil((Math.max(...lines.map((line) => line.right)) + font * 0.6 - left) * dpr);
  const height = Math.ceil((lines[lines.length - 1].top + font * 1.9 - top) * dpr);

  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${width / dpr}px`;
  canvas.style.height = `${height / dpr}px`;
  // Not a transform: a fractional one would resample the canvas and blur it.
  canvas.style.left = canvas.style.top = "0px";
  const origin = canvas.getBoundingClientRect();
  canvas.style.left = `${left - origin.left}px`;
  canvas.style.top = `${top - origin.top}px`;

  const paint = document.createElement("canvas");
  paint.width = width;
  paint.height = height;
  const ctx = paint.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;

  const tileWidth = parseFloat(style.backgroundSize);
  const tile = shrinkTexture(texture, Math.round(tileWidth * dpr));
  if (!tile) return null;
  const pattern = ctx.createPattern(tile, "repeat");
  if (!pattern) return null;

  ctx.scale(dpr, dpr);
  ctx.translate(-left, -top);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
  const ascent = ctx.measureText("H").fontBoundingBoxAscent;
  const scale = tileWidth / tile.width;
  let textureX = 0;
  for (const line of lines) {
    // The browser runs an inline background on from one line to the next.
    // It also snaps it to whole pixels; matching that keeps the speckle crisp.
    const x0 = Math.round((line.left - textureX) * dpr) / dpr;
    const y0 = Math.round(line.top * dpr) / dpr;
    pattern.setTransform(new DOMMatrix([scale, 0, 0, scale, x0, y0]));
    ctx.fillStyle = pattern;
    for (const { x, word } of line.words) ctx.fillText(word, x, line.top + ascent);
    textureX += line.right - line.left;
  }

  const pixels = ctx.getImageData(0, 0, width, height).data;
  let count = 0;
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 4) count++;

  const data = new ArrayBuffer(count * BYTES_PER_GRAIN);
  const homes = new Float32Array(data);
  const bytes = new Uint8Array(data);
  let grain = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] <= 4) continue;
    const pixel = i / 4;
    homes[grain * 4] = (pixel % width) + 0.5;
    homes[grain * 4 + 1] = Math.floor(pixel / width) + 0.5;
    for (let j = 0; j < 4; j++) {
      bytes[grain * BYTES_PER_GRAIN + 8 + j] = pixels[i + j];
      bytes[grain * BYTES_PER_GRAIN + 12 + j] = Math.random() * 256;
    }
    grain++;
  }
  return { data, count, width, height, dpr, font: font * dpr };
}

/** Resolves once the finite animations and transitions on the text's ancestors have ended. */
function settled(text: HTMLElement) {
  const moving = document.getAnimations().filter((animation) => {
    const effect = animation.effect as KeyframeEffect | null;
    const target = effect?.target;
    return (
      target instanceof Element &&
      target !== text &&
      target.contains(text) &&
      Number.isFinite(effect?.getComputedTiming().endTime)
    );
  });
  return Promise.all(moving.map((animation) => animation.finished.catch(() => {})));
}

function start(text: HTMLElement, canvas: HTMLCanvasElement, host: HTMLElement) {
  const controller = new AbortController();
  const { signal } = controller;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let teardown = () => {};

  const showText = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    text.dataset.state = "solid";
    canvas.style.visibility = "hidden";
  };

  const run = async () => {
    if (reducedMotion.matches) return showText();
    const [texture] = await Promise.all([loadTexture(getComputedStyle(text)), document.fonts.ready]);
    if (signal.aborted) return;

    // The GL state exists only while the phrase is on screen or animating. A page
    // holds many of these, and phones allow few live WebGL contexts: past the
    // limit the browser silently kills the oldest ones, which are the page's
    // background effects.
    type Gl = {
      gl: WebGLRenderingContext;
      program: WebGLProgram;
      buffer: WebGLBuffer | null;
      uTime: WebGLUniformLocation | null;
      uProgress: WebGLUniformLocation | null;
      uLeaving: WebGLUniformLocation | null;
      uTrail: WebGLUniformLocation | null;
      uSize: WebGLUniformLocation | null;
      uFont: WebGLUniformLocation | null;
      uDpr: WebGLUniformLocation | null;
    };
    let state: Gl | null = null;
    let pending: Promise<Gl | null> | null = null;
    let lose: WEBGL_lose_context | null = null;
    let releasing = false;

    const setup = async (): Promise<Gl | null> => {
      const gl = canvas.getContext("webgl", { antialias: false, depth: false });
      if (!gl) return null;
      if (gl.isContextLost()) {
        // Released earlier: ask for it back and wait until it is usable.
        if (!lose) return null;
        const restored = new Promise((resolve) =>
          canvas.addEventListener("webglcontextrestored", resolve, { once: true, signal }),
        );
        lose.restoreContext();
        await restored;
        if (signal.aborted) return null;
      }
      lose ??= gl.getExtension("WEBGL_lose_context");
      const program = createProgram(gl, vertexSource, fragmentSource);
      if (!program) return null;

      const uniform = (name: string) => gl.getUniformLocation(program, name);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform3fv(uniform("u_vapor"), themeColor("--accent"));

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      const attribute = (name: string, size: number, type: number, offset: number) => {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, type, type !== gl.FLOAT, BYTES_PER_GRAIN, offset);
      };
      attribute("a_home", 2, gl.FLOAT, 0);
      attribute("a_color", 4, gl.UNSIGNED_BYTE, 8);
      attribute("a_seed", 4, gl.UNSIGNED_BYTE, 12);

      stale = true;
      return {
        gl,
        program,
        buffer,
        uTime: uniform("u_time"),
        uProgress: uniform("u_progress"),
        uLeaving: uniform("u_leaving"),
        uTrail: uniform("u_trail"),
        uSize: uniform("u_size"),
        uFont: uniform("u_font"),
        uDpr: uniform("u_dpr"),
      };
    };

    const acquire = () => {
      if (state) return Promise.resolve(state);
      pending ??= setup().then((ready) => {
        pending = null;
        state = signal.aborted ? null : ready;
        return state;
      });
      return pending;
    };

    /** Hands the context back to the browser; `acquire` makes a new one when needed. */
    const release = () => {
      if (!state || !lose) return;
      const { gl, buffer, program } = state;
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      state = null;
      releasing = true;
      lose.loseContext();
    };

    const trail = new Float32Array(TRAIL * 3);
    let trailIndex = 0;
    let phase: "waiting" | "condensing" | "leaving" | "formed" = "waiting";
    let progress = 0;
    let time = 0;
    let last = 0;
    let count = 0;
    let font = 1;
    let dpr = 1;
    let stale = true;
    let onScreen = false;

    const build = () => {
      if (!state) return false;
      const { gl, uSize, uFont, uDpr } = state;
      const sample = sampleText(text, canvas, texture);
      if (!sample) return false;
      ({ count, font, dpr } = sample);
      gl.bufferData(gl.ARRAY_BUFFER, sample.data, gl.STATIC_DRAW);
      gl.viewport(0, 0, sample.width, sample.height);
      gl.uniform2f(uSize, sample.width, sample.height);
      gl.uniform1f(uFont, font);
      gl.uniform1f(uDpr, dpr);
      stale = false;
      return true;
    };

    const tick = (now: number) => {
      if (!state || (stale && !build())) return showText();
      const { gl, uTime, uProgress, uLeaving, uTrail } = state;
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += delta;

      if (phase === "condensing" || phase === "leaving") {
        progress += delta / (phase === "leaving" ? DISSOLVE_SECONDS : CONDENSE_SECONDS);
        if (progress >= 1) {
          progress = phase === "leaving" ? 0 : 1;
          phase = phase === "leaving" ? "condensing" : "formed";
        }
      }
      const settle = Math.exp(-delta * 2.6);
      let stirred = false;
      for (let i = 2; i < trail.length; i += 3) {
        trail[i] = trail[i] < 0.01 ? 0 : trail[i] * settle;
        stirred ||= trail[i] > 0;
      }

      // Nothing left in the air: hand back to the real text and stop drawing.
      if (phase === "formed" && !stirred) {
        showText();
        if (!onScreen) release();
        return;
      }

      gl.uniform1f(uTime, time);
      gl.uniform1f(uProgress, progress);
      gl.uniform1f(uLeaving, phase === "leaving" ? 1 : 0);
      gl.uniform3fv(uTrail, trail);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
      canvas.style.visibility = "visible";
      text.dataset.state = "vapor";
      frame = requestAnimationFrame(tick);
    };

    let waking = false;
    const wake = () => {
      if (frame || waking) return;
      waking = true;
      void acquire().then((ready) => {
        waking = false;
        if (signal.aborted || frame) return;
        if (!ready) return showText();
        last = performance.now();
        frame = requestAnimationFrame(tick);
      });
    };

    text.dataset.state = "vapor";
    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        viewObserver.disconnect();
        if (reducedMotion.matches) return;
        // Let anything carrying the text into place (a line rising into view)
        // finish first, so the grains gather where the text will rest.
        void settled(text).then(() => {
          if (signal.aborted) return;
          phase = "condensing";
          wake();
        });
      },
      { threshold: 0.5 },
    );
    viewObserver.observe(text);

    // Off screen, finish at once and give the context back.
    const screenObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen || phase === "waiting") return;
      cancelAnimationFrame(frame);
      frame = 0;
      trail.fill(0);
      phase = "formed";
      progress = 1;
      showText();
      release();
    });
    screenObserver.observe(text);

    const resizeObserver = new ResizeObserver(() => {
      stale = true;
    });
    resizeObserver.observe(host);

    let previous: PointerEvent | null = null;
    host.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch" || phase === "waiting" || reducedMotion.matches) return;
        // The first move after the context was released only brings it back.
        if (!state) return wake();
        const from = previous;
        const distance = from
          ? Math.hypot(event.clientX - from.clientX, event.clientY - from.clientY)
          : Infinity;
        if (distance < 12) return;
        previous = event;
        // The canvas may have moved since it was last built, so locate it first.
        if (stale && !build()) return;
        const rect = canvas.getBoundingClientRect();
        // Quicker movement blows harder.
        const speed = from ? distance / Math.max(event.timeStamp - from.timeStamp, 1) : 0;
        trail.set(
          [
            (event.clientX - rect.left) * dpr,
            (event.clientY - rect.top) * dpr,
            Math.min(0.45 + speed * 0.3, 1),
          ],
          trailIndex * 3,
        );
        trailIndex = (trailIndex + 1) % TRAIL;
        wake();
      },
      { signal, passive: true },
    );
    text.addEventListener(
      "click",
      () => {
        if (phase !== "formed" || reducedMotion.matches) return;
        phase = "leaving";
        progress = 0;
        wake();
      },
      { signal },
    );
    reducedMotion.addEventListener(
      "change",
      () => {
        if (!reducedMotion.matches) return;
        trail.fill(0);
        phase = "formed";
        progress = 1;
        showText();
        release();
      },
      { signal },
    );
    canvas.addEventListener(
      "webglcontextlost",
      (event) => {
        if (releasing) {
          // Our own release: keep the context restorable.
          releasing = false;
          event.preventDefault();
          return;
        }
        stop();
        showText();
      },
      { signal },
    );

    teardown = () => {
      viewObserver.disconnect();
      screenObserver.disconnect();
      resizeObserver.disconnect();
      if (lose) release();
      else if (state) {
        state.gl.deleteBuffer(state.buffer);
        state.gl.deleteProgram(state.program);
      }
    };
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    controller.abort();
    teardown();
  };

  run().catch((error) => {
    console.error(error);
    if (!signal.aborted) showText();
  });
  return stop;
}

/**
 * Speckled highlight text that condenses out of vapor when it scrolls into
 * view. The pointer blows letters loose, and a click evaporates and re-forms
 * the phrase. The real text stays in the page throughout.
 */
export default function VaporText({ children }: { children: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const text = textRef.current;
    const canvas = canvasRef.current;
    const host = text?.closest<HTMLElement>("h1, h2, h3") ?? text?.parentElement;
    if (!text || !canvas || !host) return;
    return start(text, canvas, host);
  }, []);

  return (
    <span style={{ position: "relative" }}>
      <span ref={textRef} data-vapor="" className={`dust ${styles.text}`}>
        {children}
      </span>
      <canvas ref={canvasRef} aria-hidden="true" className={styles.canvas} />
    </span>
  );
}
