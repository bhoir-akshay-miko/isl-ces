"use client";

import { shaderBackdrop, TRAIL } from "@/lib/shaderBackdrop";
import { useGlCanvas } from "@/lib/useGlCanvas";
import styles from "./WarpTwister.module.css";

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
uniform vec3 u_back;
uniform vec3 u_base;   // strands on one side of the twist
uniform vec3 u_accent; // strands on the other

const float PI = 3.14159265;
const float RADIUS = 1.5;          // at the narrowest point
const float NARROW = 1.8;          // larger opens the ends more gradually
const float LENGTH = 10.0;         // including the fading ends
const float CAMERA = 8.5;          // distance to the tube's axis
const float EDGE_FADE = 2.0;
const float SPIRAL = 0.5;          // twist, radians per unit of length
const float ROT_SPEED = 0.0;       // turn about the axis, radians per second
const float DEPTH = 0.32;          // how much of the far side shows through
const float HAZE_SPEED = 0.5;
const float HAZE_STRENGTH = 0.25;
const float HAZE_FREQUENCY = 100.0;
const float DUST_SPEED = 1.0;
const float DUST_DENSITY = 300.0;  // lanes per half turn
const float DUST_SIZE = 100.0;     // larger makes shorter flecks
const float DUST_OPACITY = 0.1;
const float GRAIN = 0.035;
const float RESPONSE = 0.65;       // extra current from the pointer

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

float radiusAt(float x) {
  return RADIUS * sqrt(1.0 + x * x / (NARROW * NARROW));
}

// Light from one surface of the tube, at a point along it and an angle around it.
vec3 strands(float x, float angle, float surge) {
  // Constant along each strand of the helix.
  float s = angle - SPIRAL * x - u_time * ROT_SPEED;

  // Haze flowing along the strands, in fine filaments.
  float flow = x - u_time * HAZE_SPEED - surge;
  float across = s * HAZE_FREQUENCY / PI;
  float filaments = noise(vec2(across, flow * 0.8)) * 0.65
                  + noise(vec2(across * 2.3 + 7.0, flow * 1.7)) * 0.35;
  float haze = HAZE_STRENGTH * (0.35 + 1.8 * filaments * filaments);

  // Dust drifting along its own lanes, each at its own pace.
  float lane = s * DUST_DENSITY / PI;
  float id = floor(lane);
  float pace = 0.6 + hash(vec2(id, 1.0));
  float along = fract((x - u_time * DUST_SPEED * pace - surge) * 0.7 + hash(vec2(id, 2.0)) * 9.0);
  float fleck = exp(-pow((along - 0.5) * DUST_SIZE * 0.08, 2.0))
              * exp(-pow((fract(lane) - 0.5) * 3.0, 2.0))
              * step(0.55, hash(vec2(id, 3.0)));
  float dust = DUST_OPACITY * 8.0 * fleck;

  // Fine grain that stays put on the strands.
  float grain = 1.0 + (hash(gl_FragCoord.xy) - 0.5) * GRAIN * 10.0;
  float tone = smoothstep(-0.35, 0.35, sin(s));
  return mix(u_base, u_accent, tone) * (haze + dust) * grain;
}

void main() {
  vec2 size = vec2(u_width, u_height);
  vec2 px = gl_FragCoord.xy / u_scale;
  float unit = max(u_width * 0.5, u_height * 0.9);
  vec3 rd = normalize(vec3((px - 0.5 * size) / unit, -1.0));

  // Strokes and taps energise the flow beneath them.
  float energy = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec2 at = vec2(u_trail[i].x, u_height - u_trail[i].y);
    vec2 away = px - at;
    energy += exp(-dot(away, away) / (160.0 * 160.0)) * u_trail[i].z;
  }
  float surge = energy * RESPONSE * 1.5;

  // The tube lies along x; find where this ray enters and leaves it.
  float x = CAMERA * rd.x / -rd.z;
  float r = radiusAt(x);
  float a = rd.y * rd.y + rd.z * rd.z;
  float b = 2.0 * CAMERA * rd.z;
  float c = CAMERA * CAMERA - r * r;
  float disc = b * b - 4.0 * a * c;

  vec3 color = vec3(0.0);
  if (disc > 0.0) {
    float half_ = sqrt(disc) / (2.0 * a);
    float t0 = -b / (2.0 * a);
    float tNear = t0 - half_;
    float tFar = t0 + half_;

    // Soft at the silhouette, denser where the surface is seen edge-on.
    float g = clamp(half_ / r, 0.0, 1.0);
    float weight = smoothstep(0.0, 0.2, g) * (0.55 + 0.9 * (1.0 - g));
    float ends = smoothstep(LENGTH * 0.5, LENGTH * 0.5 - EDGE_FADE, abs(x));
    float lift = 1.0 + energy * RESPONSE;

    float yN = tNear * rd.y;
    float zN = CAMERA + tNear * rd.z;
    color += strands(tNear * rd.x, atan(yN, zN), surge) * weight;

    if (DEPTH > 0.0) {
      // Measured from the back, so the angle's seam falls where no ray lands.
      float yF = tFar * rd.y;
      float zF = CAMERA + tFar * rd.z;
      color += strands(tFar * rd.x, atan(yF, -zF) + PI, surge) * weight * DEPTH;
    }
    color *= ends * lift;
  }

  gl_FragColor = vec4(u_back + color * u_intro, 1.0);
}
`;

const start = shaderBackdrop({
  fragment: fragmentSource,
  colors: { u_back: "--bg", u_base: "--accent-light", u_accent: "--accent" },
  maxDpr: 2,
  maxPixels: 3_000_000,
  move: { spacing: 40, strength: 0.5 },
  press: { strength: 1.2 },
  soak: 6,
  dry: 1,
});

/**
 * A twisting tube of haze and drifting dust, in the theme's greens. Fills its
 * positioned parent; strokes and taps send an extra current along the flow.
 */
export default function WarpTwister({ className = "" }: { className?: string }) {
  const ref = useGlCanvas(start);
  return <canvas ref={ref} aria-hidden="true" className={`${styles.canvas} ${className}`} />;
}
