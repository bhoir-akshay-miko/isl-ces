"use client";

import { shaderBackdrop, TRAIL } from "@/lib/shaderBackdrop";
import { useGlCanvas } from "@/lib/useGlCanvas";
import styles from "./ChromaCurrent.module.css";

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
uniform float u_intro;
uniform vec4 u_trail[${TRAIL}]; // x, y, strength, age
uniform vec3 u_back;
uniform vec3 u_current;
uniform vec3 u_crest;

const float PITCH = 8.0;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// How far the currents meander from a straight line at p.
float meander(vec2 p) {
  return (noise(p / vec2(420.0, 520.0) + vec2(-u_time * 0.05, u_time * 0.03)) - 0.5) * 330.0
       + (noise(p / vec2(170.0, 260.0) + vec2(-u_time * 0.11, 7.0)) - 0.5) * 80.0;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x / u_scale, u_height - gl_FragCoord.y / u_scale);
  vec2 cell = (floor(px / PITCH) + 0.5) * PITCH;

  // The pointer curls the water around it; a press also lets out spreading dye.
  vec2 at = cell;
  float dye = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 away = cell - u_trail[i].xy;
    float reach = 70.0 + u_trail[i].w * 55.0;
    float near = exp(-dot(away, away) / (reach * reach)) * u_trail[i].z;
    at += vec2(-away.y, away.x) * near * 0.7;
    dye += near;
  }

  float bend = meander(at);
  float slope = (meander(at + vec2(6.0, 0.0)) - bend) / 6.0;
  float across = (at.y + bend) / 215.0;
  float stream = floor(across);
  float lane = abs(fract(across) - 0.5) * 2.0;
  float band = exp(-lane * lane * 5.5);

  // Particles carried along each stream, leaving long trails of light.
  float pace = 0.75 + 0.5 * hash(vec2(stream, 3.0));
  float along = at.x / 150.0 - u_time * pace;
  float threads = noise(vec2(along, across * 11.0)) * 0.6
                + noise(vec2(along * 2.3 + 5.0, across * 23.0)) * 0.4;
  float surge = noise(vec2(at.x / 520.0 - u_time * pace * 0.35, stream * 4.7));
  float light = band * (0.12 + 1.25 * smoothstep(0.42, 0.85, threads)) * (0.45 + 0.9 * surge);
  light += min(dye, 1.2) * (0.12 + 0.55 * smoothstep(0.35, 0.8, threads));
  light = clamp(light, 0.0, 1.0) * u_intro;

  // Lit dots grow with brightness and stretch along the flow.
  vec2 heading = normalize(vec2(1.0, -slope));
  vec2 local = px - cell;
  vec2 turned = vec2(dot(local, heading), dot(local, vec2(-heading.y, heading.x)));
  turned.x /= 1.0 + light * 0.35;
  float radius = PITCH * 0.31 * mix(0.55, 1.0, sqrt(light));
  float far = length(turned);
  float aa = 0.6 / u_scale;
  float dot_ = 1.0 - smoothstep(radius - aa, radius + aa, far);
  float bloom = exp(-far * far / 11.0) * light * light * 0.3;

  // The two greens drift slowly along each stream.
  float tint = noise(vec2(at.x / 380.0 - u_time * 0.12, stream * 2.3 + 11.0));
  vec3 color = mix(u_current, u_crest, smoothstep(0.45, 0.85, tint) * 0.55 + light * light * 0.25);
  float grain = 1.0 + (hash(gl_FragCoord.xy + fract(u_time) * 61.0) - 0.5) * 0.2;
  float amount = dot_ * (0.07 + light * 0.93) * grain + bloom;

  gl_FragColor = vec4(mix(u_back, color, clamp(amount, 0.0, 1.0)), 1.0);
}
`;

const start = shaderBackdrop({
  fragment: fragmentSource,
  colors: { u_back: "--bg", u_current: "--accent", u_crest: "--accent-light" },
  maxDpr: 2,
  maxPixels: 4_500_000,
  move: { spacing: 45, strength: 0.4 },
  press: { strength: 1.3 },
  soak: 7,
  dry: 1.3,
});

/**
 * Currents of light flowing across a grid of dots, in the theme's greens. Fills
 * its positioned parent; the pointer stirs the flow and a press releases dye.
 */
export default function ChromaCurrent({ className = "" }: { className?: string }) {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
