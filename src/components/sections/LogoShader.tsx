"use client";

import { useEffect, useRef } from "react";

const FRAG = `
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform vec2  u_mouse;    // normalized 0-1, Y flipped for GL
uniform float u_strength; // 0=idle  1=full hover (smoothly lerped)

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

  // aspect-correct space
  vec2 p     = vec2(uv.x * ar, uv.y);
  vec2 mouse = vec2(u_mouse.x * ar, u_mouse.y);

  float t = u_time * 0.04;

  // --- mouse dispersion ---------------------------------------------------
  vec2  delta = p - mouse;
  float dist  = length(delta);

  // radial scatter: push the sample point outward from cursor
  float repulse = u_strength * exp(-dist * 3.2) * 1.8;
  vec2  scatter = normalize(delta + 0.0001) * repulse;

  // swirl component: perpendicular, oscillating
  vec2  perp  = vec2(-delta.y, delta.x);
  float swirl = u_strength * exp(-dist * 4.5) * 0.6 * sin(u_time * 5.0 + dist * 14.0);
  scatter += normalize(perp + 0.0001) * swirl;

  vec2 pp = p + scatter;

  // --- base fbm field on distorted coords ---------------------------------
  vec2  q = vec2(fbm(pp + vec2(0.0,  t)), fbm(pp + vec2(5.2, -t)));
  float f = fbm(pp + q * 1.6 + vec2(t * 0.5, t * 0.3));

  // grayscale base: near-black  →  dark gray
  vec3 col = mix(vec3(0.02), vec3(0.16), smoothstep(0.2, 0.9, f));

  // --- neon yellow (#ccff00) accents --------------------------------------
  float neonMask = smoothstep(0.62, 0.82, f)
                 * (0.18 + 0.18 * sin(t * 6.0 + f * 8.0));
  // extra neon bloom around cursor
  neonMask += u_strength * exp(-dist * 4.0) * 0.45;
  vec3 neon = vec3(0.80, 1.0, 0.0);
  col += neon * neonMask;

  // expanding ripple ring from cursor
  float ringR = 0.10 + 0.05 * sin(u_time * 4.0);
  float ring  = smoothstep(0.018, 0.0, abs(dist - ringR * u_strength))
              * u_strength * 0.5;
  col += neon * ring;

  // soft vignette: edges stay deep black for the fade masks
  float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
  col *= mix(0.45, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

type MouseState = {
  x: number; y: number;       // current (lerped)
  tx: number; ty: number;     // target
  strength: number;            // current
  tstrength: number;           // target
};

export default function LogoShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouse = useRef<MouseState>({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, strength: 0, tstrength: 0 });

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

    const uRes      = gl.getUniformLocation(prog, "u_res");
    const uTime     = gl.getUniformLocation(prog, "u_time");
    const uMouse    = gl.getUniformLocation(prog, "u_mouse");
    const uStrength = gl.getUniformLocation(prog, "u_strength");

    // --- resize -------------------------------------------------------------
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

    // --- mouse tracking (on window so it works through z-index layers) ------
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top  && e.clientY <= rect.bottom;
      const m = mouse.current;
      if (inside) {
        m.tx = (e.clientX - rect.left)  / rect.width;
        m.ty = 1.0 - (e.clientY - rect.top) / rect.height; // flip Y for WebGL
        m.tstrength = 1.0;
      } else {
        m.tstrength = 0.0;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // --- render loop --------------------------------------------------------
    let raf = 0;
    const start = performance.now();

    const render = (now: number) => {
      const m = mouse.current;
      // smooth lerp toward targets
      m.x        += (m.tx        - m.x)        * 0.07;
      m.y        += (m.ty        - m.y)        * 0.07;
      m.strength += (m.tstrength - m.strength) * 0.055;

      gl.uniform1f(uTime,     (now - start) / 1000);
      gl.uniform2f(uMouse,    m.x, m.y);
      gl.uniform1f(uStrength, m.strength);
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
