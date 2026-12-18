"use client";

import { useGlCanvas } from "@/lib/useGlCanvas";
import { createProgram, themeColor } from "@/lib/webgl";
import styles from "./GrainSilk.module.css";

const LAYERS = 4;
const STRANDS = 14;
/** How loosely grains are spun around their strand. */
const FUZZ = 0.3;
const GRAINS_PER_LAYER = 42_000;
const INTRO_SECONDS = 2.6;
/** On phones the intro starts partly done, so the grain shows as soon as the page loads. */
const NARROW_INTRO_START = 0.5;
const isNarrow = () => window.matchMedia("(max-width: 760px)").matches;
const MAX_DPR = 1.75;
/** Pointer position that is too far away to stir anything. */
const AWAY = 9;

export const vertexSource = `
precision highp float;

attribute vec4 a_data; // along the strand, across the sheet, layer, random

uniform float u_time;
uniform float u_intro;
uniform float u_aspect;
uniform float u_dpr;
uniform float u_stir;
uniform float u_scatter;
uniform vec2 u_pointer;
uniform vec3 u_deep;
uniform vec3 u_base;
uniform vec3 u_light;

varying vec4 v_color;

const float LAYERS = ${LAYERS}.0;

float hash(float n) { return fract(sin(n) * 43758.5453123); }
vec2 hash2(float n) { return vec2(hash(n), hash(n + 19.19)); }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

void main() {
  float layer = a_data.z;
  float r = a_data.w;
  float ph = layer * 1.93 + 0.4;

  // Grains stream along their strand, each strand at its own pace.
  float u = fract(a_data.x + u_time * 0.018 * (0.55 + 0.9 * hash(floor(a_data.y * 220.0) + layer)));
  float v = a_data.y - 0.5;

  // A broad arc crossing the frame, rising from the lower left. Portrait
  // screens keep it full size and let it run off the edges.
  float span = max(u_aspect, 1.0);
  float x = mix(-1.05, 1.3, u) * span;
  float xn = x / span;
  float yc = -0.42 + 0.78 * sin((u * 0.85 + 0.12) * 3.14159) + 0.12 * xn
           + (layer - LAYERS * 0.5) * 0.13 - step(u_aspect, 1.0) * 0.12;

  // Billows travel through the sheets, which twist as they go.
  float drift = u_time * 0.22;
  float billow = sin(u * 5.0 + drift * 2.2 + ph) * 0.075 + sin(u * 11.0 - drift * 1.6 + ph * 2.0) * 0.03;
  float twist = sin(u * 3.4 + drift * 1.3 + ph) * 1.35 + layer * 0.6;
  float across = v * (0.46 + 0.12 * sin(u * 2.0 + ph + drift));

  vec3 p = vec3(x, yc + billow + across * cos(twist), across * sin(twist) + (layer - LAYERS * 0.5) * 0.12);
  p.y += sin(xn * 2.3 - drift * 1.8 + ph) * 0.045;
  p.xy = rot(sin(u_time * 0.05 + ph) * 0.035) * p.xy;

  // Gather out of a haze on load.
  vec2 h = hash2(r * 91.7 + layer);
  vec3 haze = vec3((h.x * 2.0 - 1.0) * u_aspect * 1.3, h.y * 2.0 - 1.0, (hash(r * 13.1) - 0.5) * 1.2);
  float k = smoothstep(0.0, 1.0, clamp(u_intro * 1.35 - r * 0.35, 0.0, 1.0));
  p = mix(haze, p, k);

  // The pointer loosens strands into drifting dust.
  vec2 d = p.xy - vec2(u_pointer.x * u_aspect, u_pointer.y);
  float f = exp(-dot(d, d) * 9.0) * u_stir;
  vec2 jitter = hash2(r * 37.3 + floor(u_time * 0.5)) - 0.5;
  p.xy += normalize(d + 1e-4) * f * 0.10 + jitter * f * 0.32;
  p.z += f * 0.25;

  // A click scatters everything.
  p.xy += (hash2(r * 71.3) - 0.5) * u_scatter * 1.1;
  p.z += (hash(r * 5.7) - 0.5) * u_scatter * 0.8;

  float perspective = 1.0 / (1.0 + p.z * 0.55);
  gl_Position = vec4(p.x / u_aspect * perspective, p.y * perspective, 0.0, 1.0);

  // Grains away from the focal plane soften into glow.
  float defocus = abs(p.z) * 2.0 + f * 1.5;
  gl_PointSize = 1.1 * u_dpr * (1.0 + defocus * 2.4) * perspective;
  float alpha = (1.0 / (1.0 + defocus * 2.8)) * (0.35 + 0.65 * k);

  float face = 0.5 + 0.5 * cos(twist - 0.8);
  vec3 color = mix(u_deep, u_base, smoothstep(0.1, 0.9, face));
  color = mix(color, u_light, pow(face, 6.0) * 0.75);
  color *= 0.7 + 0.75 * smoothstep(-0.2, 0.6, v + 0.5 * sin(u * 3.0 + ph));
  v_color = vec4(color, alpha);
}
`;

export const fragmentSource = `
precision mediump float;
varying vec4 v_color;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = (1.0 - smoothstep(0.0, 0.5, d)) * v_color.a;
  gl_FragColor = vec4(v_color.rgb * a, a);
}
`;

function start(canvas: HTMLCanvasElement, host: HTMLElement) {
  const gl = canvas.getContext("webgl", { antialias: false, depth: false });
  const program = gl && createProgram(gl, vertexSource, fragmentSource);
  if (!gl || !program) {
    host.dataset.noWebgl = "";
    return () => {};
  }
  delete host.dataset.noWebgl;

  const controller = new AbortController();
  const { signal } = controller;
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uTime = uniform("u_time");
  const uIntro = uniform("u_intro");
  const uAspect = uniform("u_aspect");
  const uDpr = uniform("u_dpr");
  const uStir = uniform("u_stir");
  const uScatter = uniform("u_scatter");
  const uPointer = uniform("u_pointer");

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const base = themeColor("--accent");
  gl.uniform3fv(uniform("u_base"), base);
  gl.uniform3fv(uniform("u_light"), themeColor("--accent-light"));
  gl.uniform3fv(
    uniform("u_deep"),
    base.map((channel) => channel * 0.4),
  );

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const aData = gl.getAttribLocation(program, "a_data");
  gl.enableVertexAttribArray(aData);
  gl.vertexAttribPointer(aData, 4, gl.FLOAT, false, 0, 0);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = [AWAY, AWAY];
  let target = [AWAY, AWAY];
  let count = 0;
  let time = 0;
  let intro = isNarrow() ? NARROW_INTRO_START : 0;
  let stir = 0;
  let scatter = 0;
  let frame = 0;
  let last = 0;
  let visible = false;

  const draw = () => {
    const still = reducedMotion.matches;
    gl.uniform1f(uTime, still ? 12 : time);
    gl.uniform1f(uIntro, still ? 1 : intro);
    gl.uniform1f(uStir, stir);
    gl.uniform1f(uScatter, scatter);
    gl.uniform2f(uPointer, pointer[0], pointer[1]);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const tick = (now: number) => {
    const elapsed = (now - last) / 1000;
    const delta = Math.min(elapsed, 0.05);
    // Not capped like the rest, so a slow device is not left waiting for it.
    intro = Math.min(intro + elapsed / INTRO_SECONDS, 1);
    last = now;
    time += delta;
    const follow = Math.min(1, delta * 6);
    pointer[0] += (target[0] - pointer[0]) * follow;
    pointer[1] += (target[1] - pointer[1]) * follow;
    stir *= 0.18 ** delta;
    scatter *= 0.12 ** delta;
    draw();
    frame = requestAnimationFrame(tick);
  };

  /** Runs the loop only while the canvas is on screen and motion is welcome. */
  const update = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      stir = scatter = 0;
      draw();
    } else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uAspect, width / height);
    gl.uniform1f(uDpr, dpr);

    const area = Math.min(Math.max((width * height) / (1440 * 900), 0.35), 1.4);
    const perLayer = Math.round(GRAINS_PER_LAYER * area);
    if (count !== perLayer * LAYERS) {
      count = perLayer * LAYERS;
      const data = new Float32Array(count * 4);
      for (let i = 0; i < count; i++) {
        const strand = Math.floor(Math.random() * STRANDS);
        const stray = (Math.random() - 0.5) * FUZZ * 2.2;
        data[i * 4] = Math.random();
        data[i * 4 + 1] = (strand + 0.5 + stray) / STRANDS;
        data[i * 4 + 2] = Math.floor(i / perLayer);
        data[i * 4 + 3] = Math.random();
      }
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    }
    draw();
  };

  host.addEventListener(
    "pointermove",
    (event) => {
      if (reducedMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      target = [
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        1 - ((event.clientY - rect.top) / rect.height) * 2,
      ];
      stir = Math.min(1, stir + 0.08);
    },
    { signal, passive: true },
  );
  host.addEventListener("pointerleave", () => (target = [AWAY, AWAY]), { signal });
  host.addEventListener(
    "click",
    (event) => {
      if (reducedMotion.matches || (event.target as Element).closest("a, button")) return;
      scatter = Math.min(0.9, scatter + 0.55);
    },
    { signal },
  );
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
}

/**
 * Ribbons of flowing grain, in the theme's greens. Fills its positioned parent;
 * moving the pointer over the parent loosens them and a click scatters them.
 * Sets `data-no-webgl` on the parent when WebGL is unavailable.
 */
export default function GrainMass() {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={styles.canvas} />;
}
