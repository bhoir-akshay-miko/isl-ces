"use client";

import { shaderBackdrop, TRAIL } from "@/lib/shaderBackdrop";
import { useGlCanvas } from "@/lib/useGlCanvas";
import styles from "./Watercolor.module.css";

export const fragmentSource = `
// Some Android GPUs have no highp in fragment shaders; asking for it there fails the compile.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform float u_scale;  // device px per CSS px
uniform float u_height; // CSS px
uniform float u_time;
uniform vec4 u_trail[${TRAIL}]; // x, y, strength, age
uniform vec3 u_paper;
uniform vec3 u_pigment;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

const mat2 TURN = mat2(0.8, 0.6, -0.6, 0.8);

float soft(vec2 p) {
  float sum = noise(p) * 0.57;
  p = TURN * p * 2.1;
  sum += noise(p) * 0.28;
  p = TURN * p * 2.2;
  return sum + noise(p) * 0.15;
}

float detailed(vec2 p) {
  float sum = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 6; i++) {
    sum += noise(p) * weight;
    p = TURN * p * 2.15 + 7.3;
    weight *= 0.5;
  }
  return sum / 0.984;
}

// One layer of wash: an even tint with pigment pooled just inside its edge.
float wash(float wet, float level, float pooling) {
  float inside = smoothstep(level - 0.006, level + 0.012, wet);
  float edge = exp(-max(wet - level, 0.0) * 42.0);
  return inside * (0.3 + edge * pooling);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x / u_scale, u_height - gl_FragCoord.y / u_scale);
  vec2 p = px / 430.0;

  vec2 current = vec2(soft(p + vec2(u_time * 0.05, 3.1)), soft(p + vec2(8.2, -u_time * 0.04)));
  vec2 flow = p + (current - 0.5) * 2.2;
  vec2 fine = vec2(
    soft(flow * 1.7 + vec2(1.7, u_time * 0.08)),
    soft(flow * 1.7 + vec2(-u_time * 0.07, 9.4))
  );
  float wet = detailed(flow + (fine - 0.5) * 0.9);

  float touch = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 away = (px - u_trail[i].xy) / 150.0;
    touch += exp(-dot(away, away)) * u_trail[i].z;
  }
  touch = min(touch, 1.0);
  wet += touch * 0.07;

  float pooling = 0.55 + touch * 0.5;
  float pigment = wash(wet, 0.43, pooling * 0.7)
                + wash(wet, 0.52, pooling)
                + wash(wet, 0.61, pooling);

  // Pigment settles unevenly, then catches in the tooth of the paper.
  pigment *= 0.6 + 0.8 * fine.x;
  float tooth = noise(px * 0.55) * 0.6 + noise(px * 1.1 + 40.0) * 0.4;
  pigment *= 1.0 + (tooth - 0.5) * 0.55;

  float tint = 1.0 - exp(-pigment * 0.75);
  vec3 color = mix(u_paper, u_pigment, tint);
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(color, 1.0);
}
`;

const start = shaderBackdrop({
  fragment: fragmentSource,
  colors: { u_paper: "--bg", u_pigment: "--accent" },
  // The wash is soft, so it doesn't need full resolution.
  maxDpr: 1.5,
  maxPixels: 1_100_000,
  move: { spacing: 60, strength: 0.6 },
  press: { strength: 1.2 },
  // Pigment soaks in quickly and dries slowly.
  soak: 5,
  dry: 0.9,
});

/**
 * A slow watercolor wash in the theme's green on its dark background. Fills its
 * positioned parent; the pointer wets the paper and deepens the pigment there.
 */
export default function Watercolor({ className = "" }: { className?: string }) {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
