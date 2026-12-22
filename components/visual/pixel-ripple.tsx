"use client";

import { useEffect, useRef } from "react";

const PIXEL_SIZE = 5;
const WAVE_DURATION = 1050;
const WAVE_INTERVAL = 75;
const WAVE_SPACING = 18;
const MAX_WAVES = 13;

type Wave = { x: number; y: number; started: number; phase: number };

/** A low-resolution, cursor-reactive water ripple, drawn only while active. */
export function PixelRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !surface || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let waves: Wave[] = [];
    let lastWave: Wave | null = null;
    let frame: number | null = null;
    let scaleX = 1;
    let scaleY = 1;

    const enabled = () => !motion.matches && pointer.matches && !document.hidden;

    function clear() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      waves = [];
      lastWave = null;
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
    }

    function resize() {
      clear();
      const { width, height } = canvas!.getBoundingClientRect();
      canvas!.width = Math.max(1, Math.ceil(width / PIXEL_SIZE));
      canvas!.height = Math.max(1, Math.ceil(height / PIXEL_SIZE));
      scaleX = canvas!.width / Math.max(width, 1);
      scaleY = canvas!.height / Math.max(height, 1);
    }

    // Slightly uneven crests give the concentric rings an ocean-like shape.
    function ring(wave: Wave, radius: number, width: number, alpha: number, phase: number) {
      if (radius < 1 || alpha <= 0) return;
      const x = wave.x * scaleX;
      const y = wave.y * scaleY;
      const r = radius / PIXEL_SIZE;
      context!.beginPath();
      for (let step = 0; step <= 56; step++) {
        const angle = (step / 56) * Math.PI * 2;
        const crest = r + Math.sin(angle * 3 + phase) * Math.min(r * 0.09, 1.2)
          + Math.cos(angle * 5 - phase * 0.7) * Math.min(r * 0.05, 0.55);
        const px = x + Math.cos(angle) * crest;
        const py = y + Math.sin(angle) * crest;
        if (step === 0) context!.moveTo(px, py);
        else context!.lineTo(px, py);
      }
      context!.closePath();
      context!.lineWidth = width / PIXEL_SIZE;
      context!.strokeStyle = `rgba(75, 172, 248, ${alpha})`;
      context!.stroke();
    }

    function render(now: number) {
      frame = null;
      if (!enabled()) {
        clear();
        return;
      }
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      waves = waves.filter((wave) => now - wave.started < WAVE_DURATION);
      for (const wave of waves) {
        const progress = Math.max(0, (now - wave.started) / WAVE_DURATION);
        const radius = 8 + progress * 180;
        const fade = Math.min(1, progress * 9) * Math.pow(1 - progress, 1.65);
        const phase = wave.phase + progress * 1.5;
        ring(wave, radius + 6, 4, fade * 0.08, phase);
        ring(wave, radius, 9, fade * 0.23, phase);
        ring(wave, radius - 13, 6, fade * 0.13, phase + 0.6);
      }
      if (waves.length) frame = window.requestAnimationFrame(render);
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled() || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      const now = performance.now();
      const { clientX: x, clientY: y } = event;
      if (lastWave && (now - lastWave.started < WAVE_INTERVAL
        || Math.hypot(x - lastWave.x, y - lastWave.y) < WAVE_SPACING)) return;
      const wave = { x, y, started: now, phase: (x + y) * 0.025 };
      lastWave = wave;
      waves.push(wave);
      if (waves.length > MAX_WAVES) waves.shift();
      if (frame === null) frame = window.requestAnimationFrame(render);
    }

    function onPointerLeave() {
      lastWave = null;
    }

    function onPreferenceChange() {
      clear();
      resize();
    }

    resize();
    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", clear, { passive: true });
    document.addEventListener("visibilitychange", clear);
    motion.addEventListener("change", onPreferenceChange);
    pointer.addEventListener("change", onPreferenceChange);

    return () => {
      clear();
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", clear);
      document.removeEventListener("visibilitychange", clear);
      motion.removeEventListener("change", onPreferenceChange);
      pointer.removeEventListener("change", onPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-pixel-ripple
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full [image-rendering:pixelated] motion-reduce:hidden"
    />
  );
}
