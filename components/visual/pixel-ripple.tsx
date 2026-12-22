"use client";

import { useEffect, useRef } from "react";

const PIXEL_SIZE = 8;
const SUBPIXELS = 4;
const FRAME_INTERVAL = 1000 / 40;
const FIELD_WIDTH = 225;
const FIELD_HEIGHT = 160;
const LEVELS = 14;

type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smoothstep = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
const palette = Array.from({ length: LEVELS + 1 }, (_, level) =>
  `rgba(70, 168, 247, ${(level / LEVELS) * 0.29})`
);

/** A continuous pixel wave field with flowing crests and a cursor-driven envelope. */
export function PixelRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !surface || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let target: Point | null = null;
    let center: Point | null = null;
    let strength = 0;
    let frame: number | null = null;
    let lastDraw = 0;
    let columns = 1;
    let rows = 1;
    let cellWidth = PIXEL_SIZE;
    let cellHeight = PIXEL_SIZE;

    const enabled = () => !motion.matches && pointer.matches && !document.hidden;

    function clear() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      lastDraw = 0;
      center = target = null;
      strength = 0;
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
    }

    function resize() {
      clear();
      const { width, height } = canvas!.getBoundingClientRect();
      columns = Math.max(1, Math.ceil(width / PIXEL_SIZE));
      rows = Math.max(1, Math.ceil(height / PIXEL_SIZE));
      cellWidth = Math.max(width, 1) / columns;
      cellHeight = Math.max(height, 1) / rows;
      canvas!.width = columns * SUBPIXELS;
      canvas!.height = rows * SUBPIXELS;
    }

    function render(now: number) {
      frame = null;
      if (!enabled() || !center) {
        clear();
        return;
      }

      const elapsed = lastDraw ? now - lastDraw : FRAME_INTERVAL;
      if (elapsed < FRAME_INTERVAL) {
        frame = window.requestAnimationFrame(render);
        return;
      }
      const dt = Math.min(elapsed, 80);
      lastDraw = now;

      // Smoothly track the pointer; the wave field remains a continuous surface.
      if (target) {
        const follow = 1 - Math.exp(-dt / 68);
        center.x += (target.x - center.x) * follow;
        center.y += (target.y - center.y) * follow;
      }
      const desiredStrength = target ? 1 : 0;
      strength += (desiredStrength - strength) * (1 - Math.exp(-dt / (target ? 110 : 145)));
      if (!target && strength < 0.015) {
        clear();
        return;
      }

      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      const stretch = target ? Math.min(70, Math.hypot(target.x - center.x, target.y - center.y) * 0.28) : 0;
      const radiusX = FIELD_WIDTH + stretch;
      const radiusY = FIELD_HEIGHT + stretch * 0.32;
      const minX = Math.max(0, Math.floor((center.x - radiusX) / cellWidth));
      const maxX = Math.min(columns - 1, Math.ceil((center.x + radiusX) / cellWidth));
      const minY = Math.max(0, Math.floor((center.y - radiusY) / cellHeight));
      const maxY = Math.min(rows - 1, Math.ceil((center.y + radiusY) / cellHeight));
      const time = now / 1000;

      for (let row = minY; row <= maxY; row++) {
        const y = (row + 0.5) * cellHeight;
        const dy = (y - center.y) / radiusY;
        for (let column = minX; column <= maxX; column++) {
          const x = (column + 0.5) * cellWidth;
          const dx = (x - center.x) / radiusX;
          const distance = dx * dx + dy * dy;
          if (distance >= 1) continue;

          // Directional, gently warped crests intersect like an ocean surface,
          // rather than creating separate circular ripples at pointer positions.
          const bend = Math.sin(x * 0.018 - time * 0.85) * 1.25;
          const swell = Math.sin(y * 0.054 + x * 0.025 + bend - time * 3.1);
          const crossWave = Math.sin(x * 0.044 - y * 0.024 + time * 1.8);
          const height = (swell * 0.72 + crossWave * 0.28 + 1) * 0.5;
          const crest = 0.12 + smoothstep((height - 0.12) / 0.8) * 0.88;
          const falloff = Math.pow(1 - distance, 1.45);
          const level = Math.round(LEVELS * strength * falloff * crest);
          if (level < 1) continue;

          context!.fillStyle = palette[Math.min(LEVELS, level)]!;
          context!.fillRect(column * SUBPIXELS, row * SUBPIXELS, SUBPIXELS - 1, SUBPIXELS - 1);
        }
      }

      frame = window.requestAnimationFrame(render);
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled() || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      target = { x: event.clientX, y: event.clientY };
      if (!center) center = { ...target };
      if (frame === null) frame = window.requestAnimationFrame(render);
    }

    function onPointerLeave() {
      target = null;
    }

    resize();
    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", clear, { passive: true });
    document.addEventListener("visibilitychange", clear);
    motion.addEventListener("change", resize);
    pointer.addEventListener("change", resize);

    return () => {
      clear();
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", clear);
      document.removeEventListener("visibilitychange", clear);
      motion.removeEventListener("change", resize);
      pointer.removeEventListener("change", resize);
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
