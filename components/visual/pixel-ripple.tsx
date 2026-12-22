"use client";

import { useEffect, useRef } from "react";

const PIXEL_SIZE = 8;
const SUBPIXELS = 4;
const SPOTLIGHT_RADIUS = 155;
const LEVELS = 14;
const IDLE_DELAY_MS = 90;
const SURFACE_SELECTOR = '[data-spotlight-surface], [class*="rounded"][class*="bg-"]';

type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smoothstep = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
const bluePalette = Array.from({ length: LEVELS + 1 }, (_, level) =>
  `rgba(70, 168, 247, ${(level / LEVELS) * 0.29})`
);

const grayPalette = Array.from({ length: LEVELS + 1 }, (_, level) =>
  `rgba(156, 163, 175, ${(level / LEVELS) * 0.36})`
);

/** A motion-activated radial pixel grid that fades when the pointer stops. */
export function PixelRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const surface = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    const overlayContext = overlay?.getContext("2d");
    if (!canvas || !overlay || !surface || !context || !overlayContext) return;

    // The outermost rounded visual surfaces form the foreground mask.
    const surfaces = Array.from(surface.querySelectorAll<HTMLElement>(SURFACE_SELECTOR))
      .filter((element) => !element.parentElement?.closest(SURFACE_SELECTOR));

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let target: Point | null = null;
    let center: Point | null = null;
    let strength = 0;
    let frame: number | null = null;
    let idleTimer: number | null = null;
    let lastDraw = 0;
    let columns = 1;
    let rows = 1;
    let cellWidth = PIXEL_SIZE;
    let cellHeight = PIXEL_SIZE;

    const enabled = () => !motion.matches && pointer.matches && !document.hidden;

    function cancelIdleTimer() {
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = null;
    }

    function clear() {
      cancelIdleTimer();
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      lastDraw = 0;
      center = target = null;
      strength = 0;
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      overlayContext!.clearRect(0, 0, overlay!.width, overlay!.height);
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
      overlay!.width = canvas!.width;
      overlay!.height = canvas!.height;
    }

    function foregroundMask(x: number, y: number) {
      const path = new Path2D();
      const scaleX = SUBPIXELS / cellWidth;
      const scaleY = SUBPIXELS / cellHeight;
      for (const element of surfaces) {
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0
          || rect.right < x - SPOTLIGHT_RADIUS || rect.left > x + SPOTLIGHT_RADIUS
          || rect.bottom < y - SPOTLIGHT_RADIUS || rect.top > y + SPOTLIGHT_RADIUS) continue;

        const style = getComputedStyle(element);
        // Match each actual curved corner, not a rectangular approximation.
        const radius = (value: string) => {
          const [horizontal = "0", vertical = horizontal] = value.split(" ");
          const resolve = (part: string, size: number) =>
            Math.max(0, (Number.parseFloat(part) || 0) * (part.endsWith("%") ? size / 100 : 1));
          return {
            x: Math.min(rect.width / 2, resolve(horizontal, rect.width)) * scaleX,
            y: Math.min(rect.height / 2, resolve(vertical, rect.height)) * scaleY,
          };
        };
        path.roundRect(rect.left * scaleX, rect.top * scaleY, rect.width * scaleX,
          rect.height * scaleY, [
            radius(style.borderTopLeftRadius), radius(style.borderTopRightRadius),
            radius(style.borderBottomRightRadius), radius(style.borderBottomLeftRadius),
          ]);
      }
      return path;
    }

    function render(now: number) {
      frame = null;
      if (!enabled() || !center) {
        clear();
        return;
      }

      const dt = lastDraw ? Math.min(now - lastDraw, 50) : 1000 / 60;
      lastDraw = now;

      // Follow the pointer briefly, then snap to its exact position.
      if (target) {
        const follow = 1 - Math.exp(-dt / 38);
        center.x += (target.x - center.x) * follow;
        center.y += (target.y - center.y) * follow;
        if (Math.hypot(target.x - center.x, target.y - center.y) < 0.25) {
          center = { ...target };
        }
      }
      const desiredStrength = target ? 1 : 0;
      strength += (desiredStrength - strength) * (1 - Math.exp(-dt / (target ? 55 : 60)));
      if (!target && strength < 0.015) {
        clear();
        return;
      }
      if (target && strength > 0.995) strength = 1;

      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      overlayContext!.clearRect(0, 0, overlay!.width, overlay!.height);
      const mask = foregroundMask(center.x, center.y);
      overlayContext!.save();
      overlayContext!.clip(mask);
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

          // The brightness of each square depends only on distance from the cursor.
          const falloff = smoothstep(1 - distance);
          const level = Math.round(LEVELS * strength * falloff);
          if (level < 1) continue;

          const shade = Math.min(LEVELS, level);
          context!.fillStyle = bluePalette[shade]!;
          overlayContext!.fillStyle = grayPalette[shade]!;
          context!.fillRect(column * SUBPIXELS, row * SUBPIXELS, SUBPIXELS - 1, SUBPIXELS - 1);
          overlayContext!.fillRect(column * SUBPIXELS, row * SUBPIXELS, SUBPIXELS - 1, SUBPIXELS - 1);
        }
      }

      overlayContext!.restore();

      // Replace the background color at these exact spots, including translucent badges.
      context!.save();
      context!.globalCompositeOperation = "destination-out";
      context!.fillStyle = "#000";
      context!.fill(mask);
      context!.restore();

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
      cancelIdleTimer();
      idleTimer = window.setTimeout(onPointerLeave, IDLE_DELAY_MS);
      scheduleFrame();
    }

    function onPointerLeave() {
      cancelIdleTimer();
      target = null;
      if (center) scheduleFrame();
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
    <>
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-pixel-ripple
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full [image-rendering:pixelated] motion-reduce:hidden"
    />
    <canvas
      ref={overlayRef}
      aria-hidden="true"
      data-pixel-spotlight-overlay
      className="pointer-events-none fixed inset-0 z-10 h-full w-full [image-rendering:pixelated] motion-reduce:hidden"
    />
    </>
  );
}
