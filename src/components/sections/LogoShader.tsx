"use client";

import { useEffect, useRef } from "react";

const FRAG = `
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;  // normalized 0-1, Y flipped
uniform vec2  u_dir;    // normalized movement direction
uniform float u_speed;  // 0=still  1=moving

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
    mix(hash(i), hash(i+vec2(1,0)), u.x),
    mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv  = gl_FragCoord.xy / u_res.xy;
  float ar = u_res.x / u_res.y;

  vec2 p     = vec2(uv.x * ar, uv.y);
  vec2 mouse = vec2(u_mouse.x * ar, u_mouse.y);

  float t = u_time * 0.035;

  // --- smoke base ---------------------------------------------------------
  // slow drifting domain warp for atmospheric wisps
  vec2 q = vec2(
    fbm(p + vec2(0.0, t * 0.8)),
    fbm(p + vec2(3.7, -t * 0.6))
  );
  float f = fbm(p + q * 1.4 + vec2(t * 0.4, t * 0.25));

  // smoke: near-black bg, soft gray-white wisps
  vec3 smoke = mix(vec3(0.02, 0.02, 0.022), vec3(0.26, 0.25, 0.24), pow(f, 1.3));

  // --- needle parting -----------------------------------------------------
  vec2 blade_perp = vec2(-u_dir.y, u_dir.x); // perpendicular to travel
  vec2 toPixel    = p - mouse;
  float perp_dist = dot(toPixel, blade_perp); // signed dist from needle line
  float along     = dot(toPixel, u_dir);       // dist along travel axis

  // tight ellipse around cursor — no wake, symmetric
  // very thin across the blade, short along it
  float needle_shape = exp(
    -perp_dist * perp_dist * 380.0
    -along     * along     * 28.0
  );

  // parting: smoke pushed outward perpendicular to travel
  float side = sign(perp_dist + 0.0001);
  vec2  part = blade_perp * side * needle_shape * u_speed * 0.28;

  // sample smoke at displaced coords — the two halves split open
  vec2  pp = p + part;
  vec2  q2 = vec2(fbm(pp + vec2(0.0, t * 0.8)), fbm(pp + vec2(3.7, -t * 0.6)));
  float f2 = fbm(pp + q2 * 1.4 + vec2(t * 0.4, t * 0.25));
  vec3  col = mix(vec3(0.02, 0.02, 0.022), vec3(0.26, 0.25, 0.24), pow(f2, 1.3));

  // --- needle glint: thin neon slit right at cursor -----------------------
  // only the extremely sharp center line — like light catching a needle edge
  float slit = exp(
    -perp_dist * perp_dist * 700.0
    -along     * along     * 28.0
  ) * u_speed;
  vec3 neon = vec3(0.80, 1.0, 0.0); // #ccff00
  col += neon * slit * 0.75;

  // very faint neon glow halo around the slit (bloom, not a blob)
  float halo = exp(
    -perp_dist * perp_dist * 120.0
    -along     * along     * 18.0
  ) * u_speed * 0.18;
  col += neon * halo;

  // --- vignette -----------------------------------------------------------
  float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
  col *= mix(0.4, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

export default function LogoShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const s = useRef({
    x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, // position
    vx: 0.0, vy: 0.0,                   // smoothed velocity
    rdx: 0.0, rdy: 0.0,                 // raw event delta (accumulates between frames)
    dirX: 1.0, dirY: 0.0,               // last known direction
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
      gl.shaderSource(sh, src); gl.compileShader(sh); return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog); gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes   = gl.getUniformLocation(prog, "u_res");
    const uTime  = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uDir   = gl.getUniformLocation(prog, "u_dir");
    const uSpeed = gl.getUniformLocation(prog, "u_speed");

    gl.uniform2f(uDir, 1.0, 0.0);
    gl.uniform1f(uSpeed, 0.0);

    // resize
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth  * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas); resize();

    // mouse — track on window, relative to canvas
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const c = s.current;
      const nx = (e.clientX - rect.left)  / rect.width;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height;
      c.rdx += nx - c.tx;
      c.rdy += ny - c.ty;
      c.tx = nx; c.ty = ny;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // render
    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const c = s.current;

      // position lerp
      c.x += (c.tx - c.x) * 0.14;
      c.y += (c.ty - c.y) * 0.14;

      // velocity — smooth raw delta, then decay
      c.vx += (c.rdx - c.vx) * 0.3;
      c.vy += (c.rdy - c.vy) * 0.3;
      c.rdx *= 0.5; c.rdy *= 0.5;

      const spd = Math.sqrt(c.vx * c.vx + c.vy * c.vy);
      if (spd > 0.0001) {
        c.dirX = c.vx / spd;
        c.dirY = c.vy / spd;
      }

      // speed: fast rise, fast fall — no lingering trail
      c.tspeed = Math.min(spd * 140.0, 1.0);
      c.speed += (c.tspeed - c.speed) * (c.tspeed > c.speed ? 0.25 : 0.12);

      gl.uniform1f(uTime,  (now - start) / 1000);
      gl.uniform2f(uMouse, c.x, c.y);
      gl.uniform2f(uDir,   c.dirX, c.dirY);
      gl.uniform1f(uSpeed, c.speed);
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
