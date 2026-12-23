"use client";

import { useEffect, useRef } from "react";
import { themeColor, type Rgb } from "@/lib/webgl";
import styles from "./GlyphEmber.module.css";

/** Glyphs the fire is drawn with; sorted by ink at runtime, so cool tips get the lightest. */
const CHARSET = "0123456789ABCDEF";
/** Colour steps from a cooling tip to the hottest glyph. */
const LEVELS = 16;
/** Glyph height in CSS px, which is also the row height. */
const GLYPH = 15;
const FONT = `${GLYPH}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
/** Column pitch, in glyph widths. */
const SPACING = 3;
/** Heat of the bed, 0–2. */
const FUEL = 0.9;
/** How high the flames reach, as a fraction of the height. */
const REACH = 0.58;
const TURBULENCE = 0.6;
/** Steady breeze, -1 (left) to 1 (right); gusts come and go around it. */
const WIND = 0.11;
/** How often glyphs shimmer to a neighbouring heat, 0–1. */
const FLICKER = 0.38;
const SPARKS = 0.64;
/** Smoke trailing off the cooling tips, 0–1. */
const SMOKE = 0.36;
/** The bed's heat breathing in and out, 0–1. */
const PULSE = 0;
const SPEED = 2;
/** Bloom around the hottest glyphs, 0–3. */
const GLOW = 0.35;
/** Exposure of the whole fire. */
const INTENSITY = 0.85;
const SNUFF_RADIUS = 65;
const SNUFF_STRENGTH = 0.8;
const STOKE_STRENGTH = 1.1;
/** Fire steps per second at a speed of 1; flames climb one row per step. */
const BASE_STEPS = 20;
const MAX_DPR = 1.5;

type Particle = { x: number; y: number; vx: number; vy: number; life: number; age: number };

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = ([r, g, b]: Rgb) => `rgb(${r * 255},${g * 255},${b * 255})`;

/** The charset ordered from least to most ink, measured by drawing each glyph. */
function byInk(charset: string) {
  const size = GLYPH * 2;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [...charset];
  ctx.font = FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const ink = (glyph: string) => {
    ctx.clearRect(0, 0, size, size);
    ctx.fillText(glyph, size / 2, size / 2);
    const pixels = ctx.getImageData(0, 0, size, size).data;
    let sum = 0;
    for (let i = 3; i < pixels.length; i += 4) sum += pixels[i];
    return sum;
  };
  return [...new Set(charset)]
    .map((glyph) => ({ glyph, ink: ink(glyph) }))
    .sort((a, b) => a.ink - b.ink)
    .map(({ glyph }) => glyph);
}

/** One glyph, pre-drawn with its glow, so each frame only copies images. */
function sprite(glyph: string, color: Rgb, glow: number, dpr: number) {
  const pad = Math.ceil(glow * GLYPH * 0.7) + 2;
  const size = Math.ceil((GLYPH + pad * 2) * dpr);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.scale(dpr, dpr);
  ctx.font = FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = css(color);
  if (glow > 0) {
    ctx.shadowColor = css(color);
    ctx.shadowBlur = glow * GLYPH * 0.7 * dpr;
  }
  ctx.fillText(glyph, size / dpr / 2, size / dpr / 2);
  return canvas;
}

function start(canvas: HTMLCanvasElement, host: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const back = themeColor("--bg");
  const body = themeColor("--accent");
  const core = themeColor("--accent-light");
  const deep = mix(back, body, 0.35);
  const smokeColor = mix(back, [0.62, 0.66, 0.65], 0.7);
  /** Heat 0–1 to colour: deep green tips, the accent body, a pale core. */
  const heatColor = (t: number) =>
    (t < 0.55 ? mix(deep, body, t / 0.55) : mix(body, core, (t - 0.55) / 0.45)).map(
      (channel) => channel * INTENSITY,
    ) as Rgb;
  const ramp = byInk(CHARSET);

  let dpr = 1;
  let cellWidth = GLYPH * 0.6;
  let cols = 0;
  let rows = 0;
  let heat = new Float32Array(0);
  let next = new Float32Array(0);
  let stoke = new Float32Array(0);
  let flames: HTMLCanvasElement[] = [];
  let spark: HTMLCanvasElement[] = [];
  let smoke: HTMLCanvasElement | null = null;
  const sparks: Particle[] = [];
  const smokes: Particle[] = [];

  let time = 0;
  let last = 0;
  let pending = 0;
  let frame = 0;
  let visible = false;
  const pointer = { x: 0, y: 0, active: false };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.font = FONT;
    cellWidth = (ctx.measureText("M").width || GLYPH * 0.6) * SPACING;
    cols = Math.ceil(width / cellWidth);
    rows = Math.ceil(height / GLYPH);
    heat = new Float32Array(cols * rows);
    next = new Float32Array(cols * rows);
    stoke = new Float32Array(cols);

    flames = [];
    for (let level = 0; level < LEVELS; level++) {
      const t = (level + 1) / LEVELS;
      const glyph = ramp[Math.min(ramp.length - 1, Math.floor(t * ramp.length))];
      flames.push(sprite(glyph, heatColor(t), GLOW * 3 * Math.max(0, t - 0.5) * 2, dpr));
    }
    // Sparks and smoke take the lightest glyphs of the set.
    spark = [sprite(ramp[1] ?? ramp[0], heatColor(1), GLOW * 3, dpr), sprite(ramp[0], heatColor(1), GLOW * 2, dpr)];
    smoke = sprite(ramp[0], smokeColor, 0, dpr);

    // Start already burning rather than from a cold bed.
    for (let i = 0; i < rows; i++) step(false);
    render();
  };

  /** Moves the fire on by one tick: heat rises from the bed, drifting and cooling. */
  const step = (moving = true) => {
    const decay = 2 / (REACH * rows);
    const gust = WIND + Math.sin(time * 0.35) * 0.25 + Math.sin(time * 0.13 + 1) * 0.15;
    const bed = (rows - 1) * cols;
    const fuel = FUEL * (1 + PULSE * 0.35 * Math.sin(time * 1.3));
    for (let x = 0; x < cols; x++) {
      heat[bed + x] = Math.min(2, fuel * (0.8 + Math.random() * 0.3) + stoke[x]);
      next[bed + x] = heat[bed + x];
      stoke[x] *= 0.93;
    }
    for (let y = 0; y < rows - 1; y++) {
      for (let x = 0; x < cols; x++) {
        // Reading from upwind carries the flames downwind.
        const r = Math.random();
        let shift = r < TURBULENCE * 0.25 ? -1 : r < TURBULENCE * 0.5 ? 1 : 0;
        if (Math.random() < Math.abs(gust) * 0.5) shift += gust > 0 ? -1 : 1;
        const from = Math.min(cols - 1, Math.max(0, x + shift));
        const rising = heat[(y + 1) * cols + from];
        const cooled = Math.max(0, rising - Math.random() * decay);
        next[y * cols + x] = cooled;
        // Flame tips that burn out give off a wisp of smoke.
        if (
          moving &&
          rising > 0.12 &&
          cooled <= 0.12 &&
          smokes.length < 150 &&
          Math.random() < SMOKE * 0.03
        ) {
          smokes.push({
            x: (x + 0.5) * cellWidth,
            y: (y + 0.5) * GLYPH,
            vx: gust * 20 + (Math.random() - 0.5) * 10,
            vy: -20 - Math.random() * 20,
            life: 1 + Math.random(),
            age: 0,
          });
        }
      }
    }

    // The pointer smothers the flames it touches, leaving smoke.
    if (moving && pointer.active) {
      const reach = Math.ceil(SNUFF_RADIUS / GLYPH);
      const cx = Math.floor(pointer.x / cellWidth);
      const cy = Math.floor(pointer.y / GLYPH);
      for (let y = Math.max(0, cy - reach); y < Math.min(rows - 1, cy + reach); y++) {
        for (let x = Math.max(0, cx - reach * 2); x < Math.min(cols, cx + reach * 2); x++) {
          const dx = (x + 0.5) * cellWidth - pointer.x;
          const dy = (y + 0.5) * GLYPH - pointer.y;
          const near = 1 - Math.hypot(dx, dy) / SNUFF_RADIUS;
          if (near <= 0) continue;
          const i = y * cols + x;
          if (next[i] > 0.35 && Math.random() < 0.02 && smokes.length < 120) {
            smokes.push({
              x: (x + 0.5) * cellWidth,
              y: (y + 0.5) * GLYPH,
              vx: (Math.random() - 0.5) * 12,
              vy: -25 - Math.random() * 25,
              life: 1.2 + Math.random(),
              age: 0,
            });
          }
          next[i] *= 1 - SNUFF_STRENGTH * Math.min(near * 1.6, 1);
        }
      }
    }
    [heat, next] = [next, heat];

    if (moving && Math.random() < cols * SPACING * 0.004 * SPARKS && sparks.length < 80) {
      sparks.push({
        x: Math.random() * cols * cellWidth,
        y: rows * GLYPH * (1 - REACH * (0.3 + Math.random() * 0.4)),
        vx: gust * 40 + (Math.random() - 0.5) * 30,
        vy: -60 - Math.random() * 90,
        life: 1 + Math.random() * 1.5,
        age: 0,
      });
    }
  };

  const drift = (list: Particle[], dt: number) => {
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.age += dt;
      if (p.age >= p.life) {
        list.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt + Math.sin((p.age + i) * 5) * 0.4;
      p.y += p.vy * dt;
    }
  };

  const draw = (image: HTMLCanvasElement, x: number, y: number) =>
    ctx.drawImage(image, x * dpr - image.width / 2, y * dpr - image.height / 2);

  const render = () => {
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = "lighter";
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const h = heat[y * cols + x];
        if (h < 0.05) continue;
        let level = Math.min(LEVELS - 1, Math.floor(h * LEVELS));
        if (Math.random() < FLICKER * 0.15) level = Math.max(0, level + (Math.random() < 0.5 ? -1 : 1));
        draw(flames[Math.min(level, LEVELS - 1)], (x + 0.5) * cellWidth, (y + 0.5) * GLYPH);
      }
    }
    for (const p of sparks) {
      ctx.globalAlpha = 1 - p.age / p.life;
      draw(spark[p.age < p.life * 0.4 ? 0 : 1], p.x, p.y);
    }
    if (smoke) {
      ctx.globalCompositeOperation = "source-over";
      for (const p of smokes) {
        ctx.globalAlpha = 0.6 * (1 - p.age / p.life);
        draw(smoke, p.x, p.y);
      }
    }
    ctx.globalAlpha = 1;
  };

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    const rate = BASE_STEPS * SPEED;
    pending += dt * rate;
    if (pending >= 1) {
      // Sparks and smoke keep pace with the flames.
      const elapsed = (Math.floor(pending) / rate) * SPEED * 0.6;
      for (; pending >= 1; pending--) {
        time += 1 / rate;
        step();
      }
      drift(sparks, elapsed);
      drift(smokes, elapsed);
      render();
    }
    frame = requestAnimationFrame(tick);
  };

  /** Runs only while on screen and motion is welcome; otherwise holds a still frame. */
  const update = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (reducedMotion.matches) {
      sparks.length = smokes.length = 0;
      pointer.active = false;
      render();
    } else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const locate = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    return pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
  };
  host.addEventListener(
    "pointermove",
    (event) => {
      pointer.active = event.pointerType !== "touch" && locate(event);
    },
    { signal, passive: true },
  );
  host.addEventListener("pointerleave", () => (pointer.active = false), { signal });
  // A click works like bellows: the flames there leap and throw sparks.
  host.addEventListener(
    "pointerdown",
    (event) => {
      if (reducedMotion.matches || !locate(event)) return;
      const cx = pointer.x / cellWidth;
      for (let x = Math.max(0, Math.floor(cx - 8)); x < Math.min(cols, cx + 8); x++) {
        stoke[x] += STOKE_STRENGTH * (1 - Math.abs(x - cx) / 8);
      }
      for (let i = 0; i < 24 && sparks.length < 120; i++) {
        sparks.push({
          x: pointer.x + (Math.random() - 0.5) * 60,
          y: rows * GLYPH * (1 - REACH * Math.random() * 0.6),
          vx: (Math.random() - 0.5) * 60,
          vy: -90 - Math.random() * 140,
          life: 0.8 + Math.random() * 1.2,
          age: 0,
        });
      }
    },
    { signal, passive: true },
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
  };
}

/**
 * A fire made of glyphs, rising from a glowing bed, in the theme's greens.
 * Position and size it with `className`; it listens for the pointer on its
 * parent. The pointer snuffs flames into smoke, and a click stokes them.
 */
export default function GlyphEmber({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    return start(canvas, host);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
