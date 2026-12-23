"use client";

import { useEffect, useState, type ReactNode } from "react";
import ChromaCurrent, { fragmentSource as chromaFragment } from "@/components/ui/ChromaCurrent";
import GrainMass, {
  fragmentSource as massFragment,
  vertexSource as massVertex,
} from "@/components/ui/GrainMass";
import GrainSilk, {
  fragmentSource as silkFragment,
  vertexSource as silkVertex,
} from "@/components/ui/GrainSilk";
import Ravine, { fragmentSource as ravineFragment } from "@/components/ui/Ravine";
import WarpTwister, { fragmentSource as twisterFragment } from "@/components/ui/WarpTwister";
import Watercolor, { fragmentSource as watercolorFragment } from "@/components/ui/Watercolor";
import { vertexSource as backdropVertex } from "@/lib/shaderBackdrop";
import { themeColor } from "@/lib/webgl";

const effects = [
  { name: "GrainSilk (home hero)", vertex: silkVertex, fragment: silkFragment },
  { name: "ChromaCurrent (platform)", vertex: backdropVertex, fragment: chromaFragment },
  { name: "Watercolor (meet)", vertex: backdropVertex, fragment: watercolorFragment },
  { name: "GrainMass (about hero)", vertex: massVertex, fragment: massFragment },
  { name: "Ravine (about, who we are)", vertex: backdropVertex, fragment: ravineFragment },
  { name: "WarpTwister (about, closing)", vertex: backdropVertex, fragment: twisterFragment },
];

type Row = [label: string, value: string, ok?: boolean];

/** Compiles and links one shader pair, returning "ok" or the driver's error log. */
function compile(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  const errors: string[] = [];
  for (const [type, source, kind] of [
    [gl.VERTEX_SHADER, vertex, "vertex"],
    [gl.FRAGMENT_SHADER, fragment, "fragment"],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return "createShader failed";
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      errors.push(`${kind}: ${gl.getShaderInfoLog(shader) || "failed, no log"}`);
    }
    gl.attachShader(program, shader);
  }
  if (errors.length) return errors.join("\n");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return `link: ${gl.getProgramInfoLog(program) || "failed, no log"}`;
  }
  return "ok";
}

function collect(): Row[] {
  const rows: Row[] = [
    ["User agent", navigator.userAgent],
    ["Device pixel ratio", String(window.devicePixelRatio)],
    ["Viewport (CSS px)", `${window.innerWidth} × ${window.innerHeight}`],
    [
      "Reduced motion",
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "ON: effects stay still (Remove animations / Battery saver)"
        : "off",
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    ],
  ];
  for (const token of ["--bg", "--accent", "--accent-light"]) {
    const rgb = themeColor(token);
    rows.push([`Theme ${token}`, rgb.map((c) => c.toFixed(3)).join(", "), rgb.every(Number.isFinite)]);
  }

  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl");
  rows.push(["WebGL 1 context", gl ? "available" : "NOT AVAILABLE (blocked or disabled)", !!gl]);
  if (!gl) return rows;

  const info = gl.getExtension("WEBGL_debug_renderer_info");
  rows.push([
    "GPU",
    info
      ? `${gl.getParameter(info.UNMASKED_VENDOR_WEBGL)} · ${gl.getParameter(info.UNMASKED_RENDERER_WEBGL)}`
      : String(gl.getParameter(gl.RENDERER)),
  ]);
  const high = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  const medium = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.MEDIUM_FLOAT);
  rows.push([
    "Fragment highp float",
    high && high.precision > 0 ? `yes (${high.precision} bits)` : "NO",
    !!high && high.precision > 0,
  ]);
  rows.push(["Fragment mediump float", `${medium?.precision ?? "?"} bits`]);
  const viewport = gl.getParameter(gl.MAX_VIEWPORT_DIMS) as Int32Array;
  rows.push(["Max viewport", `${viewport[0]} × ${viewport[1]}`]);
  rows.push(["Max renderbuffer", String(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE))]);
  rows.push(["Max texture", String(gl.getParameter(gl.MAX_TEXTURE_SIZE))]);
  rows.push(["Max vertex attribs", String(gl.getParameter(gl.MAX_VERTEX_ATTRIBS))]);
  rows.push(["Max fragment uniform vectors", String(gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS))]);
  rows.push(["Max point size", (gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE) as Float32Array).join("–")]);

  // A tall section on a phone makes a tall canvas: does the GPU shrink it?
  const tall = document.createElement("canvas");
  tall.width = 800;
  tall.height = 8000;
  const tallGl = tall.getContext("webgl");
  rows.push([
    "800 × 8000 canvas gets",
    tallGl ? `${tallGl.drawingBufferWidth} × ${tallGl.drawingBufferHeight}` : "no context",
    !!tallGl && tallGl.drawingBufferHeight === 8000,
  ]);
  tallGl?.getExtension("WEBGL_lose_context")?.loseContext();

  for (const { name, vertex, fragment } of effects) {
    const result = compile(gl, vertex, fragment);
    rows.push([`Shaders: ${name}`, result, result === "ok"]);
  }
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return rows;
}

/** Reports each live effect canvas: its size, and the size the GPU actually gave it. */
function liveCanvases(): Row[] {
  return [...document.querySelectorAll<HTMLCanvasElement>("[data-effect] canvas")].map((canvas) => {
    const name = canvas.closest<HTMLElement>("[data-effect]")!.dataset.effect!;
    const gl = canvas.getContext("webgl");
    const size = `${canvas.width} × ${canvas.height}`;
    if (!gl) return [`Live: ${name}`, `${size}, no WebGL context`, false];
    if (gl.isContextLost()) return [`Live: ${name}`, `${size}, context LOST`, false];
    const buffer = `${gl.drawingBufferWidth} × ${gl.drawingBufferHeight}`;
    const ok = buffer === size && canvas.width > 0;
    return [`Live: ${name}`, ok ? `${size}, drawing` : `canvas ${size}, buffer ${buffer}`, ok];
  });
}

function Box({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ fontSize: 13, marginBottom: 6 }}>{name}</div>
      <div
        data-effect={name}
        style={{ position: "relative", height: 240, overflow: "hidden", border: "1px solid #22302C", background: "#000" }}
      >
        {children}
      </div>
    </div>
  );
}

export default function WebglCheck() {
  const [rows, setRows] = useState<Row[]>([]);
  const [live, setLive] = useState<Row[]>([]);

  useEffect(() => {
    // Effects run after mount, so read the device once the page has settled.
    const first = setTimeout(() => setRows(collect()), 0);
    const second = setTimeout(() => setLive(liveCanvases()), 2500);
    return () => {
      clearTimeout(first);
      clearTimeout(second);
    };
  }, []);

  const all = [...rows, ...live];
  return (
    <main style={{ padding: "24px 16px 80px", fontFamily: "monospace", fontSize: 12, lineHeight: 1.5 }}>
      <h1 style={{ fontSize: 18, marginBottom: 12 }}>WebGL check</h1>
      <p style={{ marginBottom: 16 }}>Screenshot this whole page and send it. Red rows are problems.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>
          {all.map(([label, value, ok]) => (
            <tr key={label} style={{ borderBottom: "1px solid #22302C", color: ok === false ? "#ff6b6b" : undefined }}>
              <td style={{ padding: "6px 8px 6px 0", verticalAlign: "top", width: "40%" }}>{label}</td>
              <td style={{ padding: "6px 0", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {live.length === 0 && <p style={{ marginTop: 8 }}>Checking the live effects…</p>}

      <Box name="GrainSilk">
        <GrainSilk />
      </Box>
      <Box name="ChromaCurrent">
        <ChromaCurrent />
      </Box>
      <Box name="Watercolor">
        <Watercolor />
      </Box>
      <Box name="GrainMass">
        <GrainMass />
      </Box>
      <Box name="Ravine">
        <Ravine />
      </Box>
      <Box name="WarpTwister">
        <WarpTwister />
      </Box>
    </main>
  );
}
