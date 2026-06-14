"use client";

import { useEffect, useRef } from "react";

const FRAG = `
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;  // normalized 0-1, Y flipped for GL
uniform vec2  u_dir;    // normalized movement direction
uniform float u_speed;  // 0=still  1=fast (smoothly decayed)

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),              hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0,1.0)), hash(i + vec2(1.0,1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, amp = 0.5;
  for (int i = 0; i < 5; i++) { v += amp * noise(p); p *= 2.02; amp *= 0.5; }
  return v;
}

void main() {
  vec2 uv  = gl_FragCoord.xy / u_res.xy;
  float ar = u_res.x / u_res.y;

  vec2 p     = vec2(uv.x * ar, uv.y);
  vec2 mouse = vec2(u_mouse.x * ar, u_mouse.y);
  vec2 dir   = u_dir;

  float t = u_time * 0.04;

  // --- blade cut ----------------------------------------------------------
  // perpendicular axis to the blade direction
  vec2 blade_perp = vec2(-dir.y, dir.x);

  vec2  toPixel   = p - mouse;
  float along     = dot(toPixel, dir);        // position along blade axis
  float perp_dist = dot(toPixel, blade_perp); // signed dist from blade line

  // blade shape: sharp perpendicular falloff (knife edge thinness)
  float edge_sharp = exp(-perp_dist * perp_dist * 320.0);

  // asymmetric along-blade: short tip ahead, long wake trailing behind
  float tip_ahead = exp(-max(along,  0.0) * 12.0);
  float wake      = exp(-max(-along, 0.0) *  3.5);
  float blade_len = tip_ahead * wake;

  float cut = edge_sharp * blade_len * u_speed;

  // displace the two sides of the cut apart (like material pulling open)
  float side = sign(perp_dist);
  vec2  pull = blade_perp * side * cut * 0.22;

  vec2 pp = p + pull;

  // --- fbm on displaced coords -------------------------------------------
  vec2  q = vec2(fbm(pp + vec2(0.0,  t)), fbm(pp + vec2(5.2, -t)));
  float f = fbm(pp + q * 1.6 + vec2(t * 0.5, t * 0.3));

  // grayscale base
  vec3 col = mix(vec3(0.02), vec3(0.16), smoothstep(0.2, 0.9, f));

  // ambient neon on noise ridges
  float neonRidge = smoothstep(0.62, 0.82, f) * (0.18 + 0.18 * sin(t * 6.0 + f * 8.0));
  vec3  neon      = vec3(0.80, 1.0, 0.0); // #ccff00
  col += neon * neonRidge;

  // blade glint: neon line exactly on the cut edge
  float glint = edge_sharp * blade_len * u_speed * 0.9;
  col += neon * glint;

  // secondary thin highlight slightly offset — gives the "razor bevel" look
  float bevel = exp(-(perp_dist - 0.004) * (perp_dist - 0.004) * 320.0)
              * blade_len * u_speed * 0.35;
  col += vec3(1.0) * bevel;

  // vignette — edges stay deep black for the CSS fade masks
  float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
  col *= mix(0.45, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export default function LogoShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // All mutable tracking state in a single ref — no React re-renders needed
  const state = useRef({
    // mouse position (lerped)
    x: 0.5, y: 0.5, tx: 0.5, ty: 0.5,
    // velocity (smoothed delta per frame)
    vx: 0.0, vy: 0.0,
    // last known direction (kept when mouse stops)
    dirX: 1.0, dirY: 0.0,
    // raw per-event delta
    rdx: 0.0, rdy: 0.0,
    // speed uniform
    speed: 0.0, tspeed: 0.0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { antialias: true, alpha: false });
    if (!gl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes   = gl.getUniformLocation(prog, "u_res");
    const uTime  = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uDir   = gl.getUniformLocation(prog, "u_dir");
    const uSpeed = gl.getUniformLocation(prog, "u_speed");

    // initial uniforms
    gl.uniform2f(uDir, 1.0, 0.0);
    gl.uniform1f(uSpeed, 0.0);

    // --- resize ---
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth  * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width  = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // --- mouse tracking ---
    // Canvas is pointer-events:none so we track on window and check bounds
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const s = state.current;
      const nx = (e.clientX - rect.left)  / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;

      // accumulate raw delta — multiple events may fire between frames
      s.rdx += nx - s.tx;
      s.rdy += ny - s.ty;
      s.tx = nx;
      s.ty = ny;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // --- render loop ---
    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      const s = state.current;

      // lerp position
      s.x += (s.tx - s.x) * 0.12;
      s.y += (s.ty - s.y) * 0.12;

      // smooth velocity from raw delta, then decay raw
      s.vx += (s.rdx - s.vx) * 0.25;
      s.vy += (s.rdy - s.vy) * 0.25;
      s.rdx *= 0.6;
      s.rdy *= 0.6;

      // derive speed and direction
      const spd = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
      if (spd > 0.0002) {
        s.dirX = s.vx / spd;
        s.dirY = s.vy / spd;
      }
      // map per-frame delta to 0-1 (scale factor tuned for typical mouse speed)
      s.tspeed = Math.min(spd * 120.0, 1.0);
      s.speed += (s.tspeed - s.speed) * 0.07;

      gl.uniform1f(uTime,  (now - start) / 1000);
      gl.uniform2f(uMouse, s.x, s.y);
      gl.uniform2f(uDir,   s.dirX, s.dirY);
      gl.uniform1f(uSpeed, s.speed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!reduce) raf = requestAnimationFrame(render);
    };
    render(start);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}
