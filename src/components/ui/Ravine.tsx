"use client";

import { shaderBackdrop, TRAIL } from "@/lib/shaderBackdrop";
import { useGlCanvas } from "@/lib/useGlCanvas";
import styles from "./Ravine.module.css";

export const fragmentSource = `
// Some Android GPUs have no highp in fragment shaders; asking for it there fails the compile.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform float u_scale;  // device px per CSS px
uniform float u_width;  // CSS px
uniform float u_height; // CSS px
uniform float u_time;
uniform float u_intro;
uniform vec4 u_trail[${TRAIL}]; // x, y, strength, age
uniform vec3 u_near;  // sky, and what the distance fades into
uniform vec3 u_far;   // lit rock
uniform vec3 u_crest; // thin lines where light grazes the folds

const float SPEED = 3.2;         // along the floor, per second
const float RIPPLE = 0.25;       // frequency of the ripples in the rock
const float SPREAD = 34.0;       // how far out the walls reach full height
const float WALL_CURVE = 2.5;    // steepness of the wall profile
const float FADE = 55.0;         // distance over which the rock fades out
const float CAMERA_HEIGHT = 6.0;
const float TILT = 0.05;         // looks down, in radians
const float ROLL = 0.075;        // bank, in radians
const float RIM = 0.8;
const float FAR = 140.0;
const int STEPS = 96;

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

const mat2 TURN = mat2(1.6, 1.2, -1.2, 1.6);

// Ridged noise, which folds the rock into sharp crests.
float ripples(vec2 p, float octaves) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    if (float(i) >= octaves) break;
    float n = 1.0 - abs(noise(p) * 2.0 - 1.0);
    sum += n * n * amp;
    p = TURN * p;
    amp *= 0.5;
  }
  return sum;
}

// The canyon winds gently; this is its centre line.
float path(float z) {
  return sin(z * 0.03) * 6.0 + sin(z * 0.011 + 1.3) * 9.0;
}

float terrain(vec3 p, float octaves) {
  float x = abs(p.x - path(p.z));
  float wall = pow(x / SPREAD, WALL_CURVE) * SPREAD;
  return wall + ripples(p.xz * RIPPLE, octaves) * (1.2 + wall * 0.45);
}

void main() {
  vec2 size = vec2(u_width, u_height);
  float unit = min(u_width, u_height);
  vec2 uv = (gl_FragCoord.xy / u_scale - 0.5 * size) / unit;

  // Fly along the floor, looking down the bends and banking into them.
  float z = u_time * SPEED;
  vec3 ro = vec3(path(z), CAMERA_HEIGHT, z);
  float turn = path(z + 10.0) - path(z);
  vec3 forward = normalize(vec3(turn, -TILT * 10.0, 10.0));
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), forward));
  vec3 up = cross(forward, right);
  float roll = ROLL + turn * 0.02;
  uv = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * uv;
  vec3 rd = normalize(uv.x * right + uv.y * up + forward);

  // The pointer steers the light across the walls; a press brightens the crests.
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${TRAIL}; i++) sum += vec3(u_trail[i].xy, 1.0) * u_trail[i].z;
  float held = min(sum.z * 3.0, 1.0);
  vec2 pointer = sum.z > 0.001 ? sum.xy / sum.z : 0.5 * size;
  vec2 aim = (vec2(pointer.x, u_height - pointer.y) - 0.5 * size) / unit;
  float swing = 0.9 + sin(u_time * 0.1) * 0.3 - aim.x * 1.8 * held;
  vec3 light = normalize(vec3(sin(swing), 0.35 + aim.y * 0.5 * held, cos(swing)));
  float press = clamp(sum.z - 0.5, 0.0, 1.0);

  vec3 sky = u_near + u_far * 0.14 * exp(-max(rd.y, 0.0) * 9.0);
  vec3 color = sky;

  float t = 0.1;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = ro + rd * t;
    float d = p.y - terrain(p, 3.0);
    if (d < 0.002 * t || t > FAR) break;
    t += d * 0.5;
  }

  if (t < FAR) {
    vec3 p = ro + rd * t;
    float e = 0.02 + 0.002 * t;
    vec3 n = normalize(vec3(
      terrain(p - vec3(e, 0.0, 0.0), 4.0) - terrain(p + vec3(e, 0.0, 0.0), 4.0),
      2.0 * e,
      terrain(p - vec3(0.0, 0.0, e), 4.0) - terrain(p + vec3(0.0, 0.0, e), 4.0)
    ));
    float facing = dot(n, light);
    float lit = max(facing, 0.0);
    float graze = 1.0 - abs(dot(n, rd));
    float crest = exp(-facing * facing / 0.004);
    float fog = 1.0 - exp(-pow(t / FADE, 1.6));

    vec3 rock = u_near + u_far * (0.05 + 0.5 * lit * lit) * (0.4 + 0.6 * graze);
    rock += u_crest * crest * (RIM * 0.3 + held * 0.12 + press * 0.4);
    color = mix(rock, sky, fog);
  }

  color += (hash(gl_FragCoord.xy) - 0.5) * 0.012;
  gl_FragColor = vec4(mix(u_near, color, u_intro), 1.0);
}
`;

const start = shaderBackdrop({
  fragment: fragmentSource,
  colors: { u_near: "--bg", u_far: "--accent", u_crest: "--accent-light" },
  maxDpr: 1,
  // Ray marching is costly per pixel; it's a soft background, so render it smaller.
  maxPixels: 800_000,
  move: { spacing: 30, strength: 0.5 },
  press: { strength: 1.5 },
  soak: 5,
  dry: 0.8,
});

/**
 * An endless flight down a dark canyon, in the theme's greens. Fills its
 * positioned parent; the pointer steers the light and a press lights the crests.
 */
export default function Ravine({ className = "" }: { className?: string }) {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
