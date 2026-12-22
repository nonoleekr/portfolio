"use client";

import { useEffect, useRef } from "react";

const PIXEL_SIZE = 8;
const SUBPIXELS = 12;
const DOT_RADIUS = SUBPIXELS * 0.375;
const SPOTLIGHT_RADIUS = 100;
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

/** A stationary radial dot spotlight that animates only in response to pointer input. */
export function PixelRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const surface = document.documentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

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

      const dt = lastDraw ? Math.min(now - lastDraw, 50) : 1000 / 60;
      lastDraw = now;

      // Follow the pointer briefly, then snap to its exact position and stop rendering.
      if (target) {
        const follow = 1 - Math.exp(-dt / 38);
        center.x += (target.x - center.x) * follow;
        center.y += (target.y - center.y) * follow;
        if (Math.hypot(target.x - center.x, target.y - center.y) < 0.25) {
          center = { ...target };
        }
      }
      const desiredStrength = target ? 1 : 0;
      strength += (desiredStrength - strength) * (1 - Math.exp(-dt / (target ? 80 : 125)));
      if (!target && strength < 0.015) {
        clear();
        return;
      }
      if (target && strength > 0.995) strength = 1;

      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      const minX = Math.max(0, Math.floor((center.x - SPOTLIGHT_RADIUS) / cellWidth));
      const maxX = Math.min(columns - 1, Math.ceil((center.x + SPOTLIGHT_RADIUS) / cellWidth));
      const minY = Math.max(0, Math.floor((center.y - SPOTLIGHT_RADIUS) / cellHeight));
      const maxY = Math.min(rows - 1, Math.ceil((center.y + SPOTLIGHT_RADIUS) / cellHeight));

      for (let row = minY; row <= maxY; row++) {
        const y = (row + 0.5) * cellHeight;
        const dy = (y - center.y) / SPOTLIGHT_RADIUS;
        for (let column = minX; column <= maxX; column++) {
          const x = (column + 0.5) * cellWidth;
          const dx = (x - center.x) / SPOTLIGHT_RADIUS;
          const distance = Math.hypot(dx, dy);
          if (distance >= 1) continue;

          // The brightness of each dot depends only on distance from the cursor.
          const falloff = smoothstep(1 - distance);
          const level = Math.round(LEVELS * strength * falloff);
          if (level < 1) continue;

          context!.fillStyle = palette[Math.min(LEVELS, level)]!;
          context!.beginPath();
          context!.arc((column + 0.5) * SUBPIXELS, (row + 0.5) * SUBPIXELS, DOT_RADIUS, 0, Math.PI * 2);
          context!.fill();
        }
      }

      const settled = target && strength === 1 && center.x === target.x && center.y === target.y;
      if (!settled) frame = window.requestAnimationFrame(render);
      else lastDraw = 0;
    }

    function scheduleFrame() {
      if (frame === null) {
        lastDraw = 0;
        frame = window.requestAnimationFrame(render);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled() || (event.pointerType !== "mouse" && event.pointerType !== "pen")) return;
      if (target?.x === event.clientX && target.y === event.clientY) return;
      target = { x: event.clientX, y: event.clientY };
      if (!center) center = { ...target };
      scheduleFrame();
    }

    function onPointerLeave() {
      target = null;
      if (center) scheduleFrame();
    }

    resize();
    surface.addEventListener("pointermove", onPointerMove, { passive: true });
    surface.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize, { passive: true });
    // The canvas uses viewport coordinates; scrolling does not move the spotlight.
    document.addEventListener("visibilitychange", clear);
    motion.addEventListener("change", resize);
    pointer.addEventListener("change", resize);

    return () => {
      clear();
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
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
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full motion-reduce:hidden"
    />
  );
}
