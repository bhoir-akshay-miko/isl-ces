"use client";

import { useGlCanvas } from "@/lib/useGlCanvas";
import { createProgram, themeColor } from "@/lib/webgl";
import styles from "./GrainSilk.module.css";

/** Pointer positions remembered at once, so stirred grain settles behind the cursor. */
const TRAIL = 8;
const LAYERS = 3;
const GRAINS_PER_PX = 0.17;
const MAX_GRAINS = 240_000;
const INTRO_SECONDS = 2.4;
/** On phones the intro starts partly done, so the grain shows as soon as the page loads. */
const NARROW_INTRO_START = 0.5;
const isNarrow = () => window.matchMedia("(max-width: 760px)").matches;

export const vertexSource = `
precision highp float;

attribute vec4 a_seed;  // along, across, two spare randoms
attribute float a_layer;

uniform float u_time;
uniform float u_aspect;
uniform float u_dpr;
uniform float u_intro;
uniform float u_burst;
uniform vec3 u_trail[${TRAIL}]; // x, y, strength
uniform vec3 u_deep;
uniform vec3 u_base;
uniform vec3 u_light;

varying vec4 v_color;

// A point on one sheet of silk. u runs along the sheet, v across it.
vec3 sheet(float u, float v, float layer) {
  float t = u_time * 0.16;
  float reach = max(u_aspect, 1.0);
  float wide = smoothstep(0.7, 1.5, u_aspect);

  float x = mix(-1.3, 1.3, u) * reach;
  float rise = mix(1.5, 1.4, wide) * smoothstep(mix(0.2, 0.4, wide), 1.0, u);
  float y = mix(-0.7, -0.95, wide) + rise + (layer - 1.0) * 0.16;
  y += 0.13 * sin(u * 5.0 - t * 1.6 + layer * 1.9);

  float width = mix(0.28, 0.66, smoothstep(0.25, 0.9, u)) * (1.0 - 0.12 * layer);
  float twist = 0.5 + layer * 0.75 + 1.25 * sin(u * 4.2 + t * 1.3 + layer * 1.4) + v * 0.55;

  // Billows travelling through the cloth.
  float billow = sin(u * 9.0 + v * 2.4 - t * 3.0 + layer * 2.0) * 0.07
               + sin(u * 15.0 - v * 3.6 + t * 2.2 + layer) * 0.03;

  return vec3(
    x + v * width * 0.35 * sin(twist * 0.8 + 1.0),
    y + v * width * cos(twist) + billow,
    v * width * sin(twist) + billow * 1.6
  );
}

void main() {
  float spin = a_seed.z * 6.2831853;
  vec2 stray = vec2(cos(spin), sin(spin)) * a_seed.w;

  float u = fract(a_seed.x + u_time * mix(0.006, 0.014, a_seed.w));

  // Pull grains onto threads, spun looser towards the edges of the sheet.
  float threads = 26.0;
  float v = a_seed.y * 2.0 - 1.0;
  float thread = (floor(a_seed.y * threads) + 0.5) / threads * 2.0 - 1.0;
  v = mix(thread, v, 0.45 + 0.4 * v * v);

  vec3 p = sheet(u, v, a_layer);
  vec3 du = sheet(u + 0.004, v, a_layer) - p;
  vec3 dv = sheet(u, v + 0.01, a_layer) - p;
  vec3 n = normalize(cross(du, dv));

  float diffuse = abs(dot(n, normalize(vec3(-0.4, 0.7, 0.6))));
  float sheen = pow(abs(dot(n, normalize(vec3(-0.2, 0.35, 0.9)))), 14.0);

  vec2 pos = p.xy * (1.0 + p.z * 0.18);
  float edge = abs(v);
  pos += stray * 0.05 * edge * edge * edge;

  float loose = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 away = pos - u_trail[i].xy;
    float near = exp(-dot(away, away) * 28.0) * u_trail[i].z;
    pos += (stray * 0.14 + away * 0.25) * near;
    loose += near;
  }

  float haze = 1.0 - u_intro;
  pos += stray * (haze * haze * 0.9 + u_burst * 0.4);

  gl_Position = vec4(pos.x / u_aspect, pos.y, 0.0, 1.0);

  float defocus = smoothstep(0.15, 0.6, abs(p.z));
  gl_PointSize = (1.25 + a_seed.w * 0.5 + defocus * 0.7) * u_dpr;

  vec3 color = mix(u_deep, u_base, smoothstep(0.1, 0.95, diffuse));
  color = mix(color, u_light, clamp(sheen * 0.75 + loose * 0.2, 0.0, 0.85));

  float alpha = mix(0.22, 0.8, diffuse) * (1.0 - smoothstep(0.7, 1.0, edge) * 0.75);
  alpha *= (1.0 - defocus * 0.35) * u_intro * (1.0 - u_burst * 0.35);
  v_color = vec4(color, alpha);
}
`;

export const fragmentSource = `
precision mediump float;
varying vec4 v_color;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = v_color.a * (1.0 - smoothstep(0.25, 0.5, d));
  gl_FragColor = vec4(v_color.rgb * a, a);
}
`;

function start(canvas: HTMLCanvasElement, host: HTMLElement) {
  const gl = canvas.getContext("webgl", { antialias: false, depth: false });
  const program = gl && createProgram(gl, vertexSource, fragmentSource);
  if (!gl || !program) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uTime = uniform("u_time");
  const uAspect = uniform("u_aspect");
  const uDpr = uniform("u_dpr");
  const uIntro = uniform("u_intro");
  const uBurst = uniform("u_burst");
  const uTrail = uniform("u_trail");

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const base = themeColor("--accent");
  const bg = themeColor("--bg");
  gl.uniform3fv(uniform("u_base"), base);
  gl.uniform3fv(uniform("u_light"), themeColor("--accent-light"));
  gl.uniform3fv(
    uniform("u_deep"),
    base.map((channel, i) => channel * 0.3 + bg[i] * 0.7),
  );

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  const aSeed = gl.getAttribLocation(program, "a_seed");
  const aLayer = gl.getAttribLocation(program, "a_layer");
  gl.enableVertexAttribArray(aSeed);
  gl.enableVertexAttribArray(aLayer);
  gl.vertexAttribPointer(aSeed, 4, gl.FLOAT, false, 20, 0);
  gl.vertexAttribPointer(aLayer, 1, gl.FLOAT, false, 20, 16);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const trail = new Float32Array(TRAIL * 3);
  let trailIndex = 0;
  let capacity = 0;
  let count = 0;
  let time = 0;
  let intro = isNarrow() ? NARROW_INTRO_START : 0;
  let burst = 0;
  let burstTarget = 0;
  let frame = 0;
  let last = 0;
  let visible = true;

  const draw = () => {
    const still = reducedMotion.matches;
    gl.uniform1f(uTime, time + 20);
    gl.uniform1f(uIntro, still ? 1 : 1 - (1 - intro) ** 3);
    gl.uniform1f(uBurst, burst);
    gl.uniform3fv(uTrail, trail);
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
    burstTarget *= Math.exp(-delta * 2.2);
    burst += (burstTarget - burst) * (1 - Math.exp(-delta * 7));
    const settle = Math.exp(-delta * 1.5);
    for (let i = 2; i < trail.length; i += 3) trail[i] *= settle;
    draw();
    frame = requestAnimationFrame(tick);
  };

  /** Runs the loop only while the silk is on screen and motion is welcome. */
  const update = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      trail.fill(0);
      burst = burstTarget = 0;
      draw();
    } else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uAspect, width / height);
    gl.uniform1f(uDpr, dpr);

    count = Math.min(Math.round(width * height * GRAINS_PER_PX), MAX_GRAINS);
    if (count !== capacity) {
      // Grains are grouped by layer so nearer sheets paint over farther ones.
      const data = new Float32Array(count * 5);
      for (let i = 0; i < count; i++) {
        for (let j = 0; j < 4; j++) data[i * 5 + j] = Math.random();
        data[i * 5 + 4] = LAYERS - 1 - Math.floor((i / count) * LAYERS);
      }
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      capacity = count;
    }
    draw();
  };

  let lastX = Infinity;
  let lastY = Infinity;
  host.addEventListener(
    "pointermove",
    (event) => {
      if (reducedMotion.matches) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
      const px = (x * rect.width) / rect.height;
      // Drop a new trail point only once the pointer has travelled a little.
      if (Math.hypot(px - lastX, y - lastY) < 0.07) return;
      lastX = px;
      lastY = y;
      trail.set([px, y, 0.7], trailIndex * 3);
      trailIndex = (trailIndex + 1) % TRAIL;
    },
    { signal, passive: true },
  );
  host.addEventListener(
    "click",
    (event) => {
      if (reducedMotion.matches || (event.target as Element).closest("a, button")) return;
      burstTarget = 1;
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
 * Layered silk made of fine grain, in the theme's greens. Fills its positioned
 * parent; moving the pointer over the parent stirs it and a click scatters it.
 */
export default function GrainSilk({ className = "" }: { className?: string }) {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
