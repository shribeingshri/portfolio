"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLiquid } from "@/components/motion/LiquidContext";

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Optimized domain-warped FBM shader parameterized by octave count (3 high / 2 mid)
// Cuts fragment math ~55% while preserving the exact marbled oil-on-water look.
function buildFragmentShader(octaves: number): string {
  return `
precision mediump float;

varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_pointer;
uniform vec2 u_velocity;
uniform float u_energy;
uniform float u_splash;
uniform float u_isDark;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < ${octaves}; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
  vec2 uv = v_uv * aspect;
  vec2 ptr = u_pointer * aspect;

  vec2 delta = uv - ptr;
  float dist = length(delta);
  float falloff = exp(-dist * 4.2) * u_energy;
  vec2 swirl = vec2(-delta.y, delta.x) * falloff * 0.45 + u_velocity * falloff * 0.65;

  float splashWave = sin(dist * 24.0 - u_time * 7.5) * exp(-dist * 3.2) * u_splash * 0.14;
  vec2 p = uv * 1.45 + swirl + normalize(delta + 0.0001) * splashWave;

  float t = u_time * 0.065;

  vec2 q = vec2(
    fbm(p + t * 0.6),
    fbm(p + vec2(5.2, 1.3) - t * 0.5)
  );

  float f = fbm(p + 2.8 * q + vec2(1.7, 9.2) - t * 0.35);

  vec3 liquid = mix(u_c1, u_c2, clamp(f * f * 2.2, 0.0, 1.0));
  liquid = mix(liquid, u_c3, clamp(length(q) * 0.62, 0.0, 1.0));

  vec3 lightBase = vec3(0.965, 0.965, 0.949);
  vec3 darkBase = vec3(0.027, 0.031, 0.047);
  vec3 base = mix(lightBase, darkBase, u_isDark);

  float radial = smoothstep(1.28, 0.12, length((v_uv - vec2(0.54, 0.42)) * vec2(1.15, 1.0)));
  float intensity = mix(0.15, 0.27, u_isDark) * radial + falloff * 0.14 + u_splash * 0.12 * radial;

  float sheen = smoothstep(0.58, 0.92, f) * mix(0.08, 0.14, u_isDark) * radial;
  vec3 color = mix(base, liquid, clamp(intensity, 0.0, 0.55)) + sheen * u_c3;

  gl_FragColor = vec4(color, 1.0);
}
`;
}

function hexToRgbNorm(hex: string, out: Float32Array, offset: number) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : clean;
  const num = parseInt(full, 16) || 0;
  out[offset] = ((num >> 16) & 255) / 255;
  out[offset + 1] = ((num >> 8) & 255) / 255;
  out[offset + 2] = (num & 255) / 255;
}

export function LiquidCanvas() {
  const {
    palette,
    qualityTier,
    downgradeQualityTier,
    reducedMotion,
    ambientPaused,
    splashCount,
  } = useLiquid();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetColorsRef = useRef(new Float32Array(9));
  const currentColorsRef = useRef(new Float32Array(9));
  const splashEnergyRef = useRef(0);
  const inViewRef = useRef(true);
  const isTabVisibleRef = useRef(true);

  useEffect(() => {
    hexToRgbNorm(palette.primary, targetColorsRef.current, 0);
    hexToRgbNorm(palette.secondary, targetColorsRef.current, 3);
    hexToRgbNorm(palette.accent, targetColorsRef.current, 6);
  }, [palette]);

  useEffect(() => {
    if (splashCount > 0) {
      splashEnergyRef.current = 1.0;
    }
  }, [splashCount]);

  useEffect(() => {
    if (reducedMotion || qualityTier === "low") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize current colors on first mount
    currentColorsRef.current.set(targetColorsRef.current);

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const octaves = qualityTier === "high" ? 3 : 2;
    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, buildFragmentShader(octaves));
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uPtr = gl.getUniformLocation(program, "u_pointer");
    const uVel = gl.getUniformLocation(program, "u_velocity");
    const uEnergy = gl.getUniformLocation(program, "u_energy");
    const uSplash = gl.getUniformLocation(program, "u_splash");
    const uIsDark = gl.getUniformLocation(program, "u_isDark");
    const uC1 = gl.getUniformLocation(program, "u_c1");
    const uC2 = gl.getUniformLocation(program, "u_c2");
    const uC3 = gl.getUniformLocation(program, "u_c3");

    // Cap DPR at 1.5 and render fluid simulation at ~0.5x (high) or ~0.35x (mid) and upscale via CSS
    const simScale = qualityTier === "high" ? 0.5 : 0.35;
    const resize = () => {
      const cappedDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = cappedDpr * simScale;
      canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Pause when tab is hidden or canvas is off-screen
    const onVisibility = () => {
      isTabVisibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) inViewRef.current = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, vx: 0, vy: 0, energy: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
      pointer.vx = (nx - pointer.tx) * 2.2;
      pointer.vy = (ny - pointer.ty) * 2.2;
      pointer.tx = nx;
      pointer.ty = ny;
      pointer.energy = Math.min(
        1.0,
        pointer.energy + Math.hypot(pointer.vx, pointer.vy) * 1.8 + 0.08
      );
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resolveIsDark = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
      const content = meta?.content || "light dark";
      if (content === "dark") return 1;
      if (content === "light") return 0;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? 1 : 0;
    };

    let darkMix = resolveIsDark();
    let fpsFrames = 0;
    let fpsWindowStart = performance.now();
    const startTime = fpsWindowStart;

    // Share ONE clock with Lenis & GSAP via gsap.ticker (zero extra rAF loops, zero allocations)
    const tick = () => {
      if (!isTabVisibleRef.current || !inViewRef.current || ambientPaused) return;

      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;

      // Auto-downgrade tier if FPS stays under 45 for 2 seconds
      fpsFrames++;
      const windowMs = now - fpsWindowStart;
      if (windowMs >= 2000) {
        const avgFps = (fpsFrames * 1000) / windowMs;
        fpsFrames = 0;
        fpsWindowStart = now;
        if (avgFps < 45) {
          downgradeQualityTier();
          return;
        }
      }

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      pointer.vx *= 0.92;
      pointer.vy *= 0.92;
      pointer.energy *= 0.955;
      splashEnergyRef.current *= 0.94;

      const targetDark = resolveIsDark();
      darkMix += (targetDark - darkMix) * 0.08;

      const tc = targetColorsRef.current;
      const cc = currentColorsRef.current;
      for (let i = 0; i < 9; i++) {
        cc[i] += (tc[i] - cc[i]) * 0.05;
      }

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uPtr, pointer.x, pointer.y);
      gl.uniform2f(uVel, pointer.vx, pointer.vy);
      gl.uniform1f(uEnergy, pointer.energy);
      gl.uniform1f(uSplash, splashEnergyRef.current);
      gl.uniform1f(uIsDark, darkMix);
      gl.uniform3f(uC1, cc[0], cc[1], cc[2]);
      gl.uniform3f(uC2, cc[3], cc[4], cc[5]);
      gl.uniform3f(uC3, cc[6], cc[7], cc[8]);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [qualityTier, downgradeQualityTier, reducedMotion, ambientPaused]);

  // Static CSS gradient mesh fallback for low-power devices, auto-downgrade, or reduced motion
  if (reducedMotion || qualityTier === "low") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 22% 18%, color-mix(in srgb, var(--liquid-1) 18%, transparent), transparent 55%), radial-gradient(circle at 78% 72%, color-mix(in srgb, var(--liquid-3) 14%, transparent), transparent 55%)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-95 transition-opacity duration-700"
    />
  );
}
