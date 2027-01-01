"use client";

import { useEffect, useRef } from "react";

import { DOT_RADIUS, SUBPIXELS, fitPixelGrid } from "@/lib/pixel-grid";
import { SHADES, Whale } from "@/lib/whale";

const FRAME = 1000 / 30;
const FIRST_PASS = 1200; // ms after the page opens
const GAP = 18_500; // ms between passes; with the time it swims just off screen, the page is clear for about 20 seconds
const TEXT_CHECK = 300; // ms between looks at where the text is, when the page is not scrolling
const TEXT_FADE = 5; // pixels over which the whale fades out around text
const BEHIND_TEXT = 0.1; // how much of the whale stays visible behind text
// A marked area counts as one box, so hidden labels inside it are left out.
const TEXT = ":is(h1, h2, h3, p, a, button, li):not([data-whale-avoid] *), [data-whale-avoid]";

type Color = [number, number, number];

// Each ramp runs from shadow to highlight. In order: back, belly, eye.
const LIGHT_THEME: Color[][] = [
  [[20, 44, 132], [30, 84, 222], [45, 126, 246], [84, 172, 250], [150, 212, 255]],
  [[92, 124, 214], [138, 170, 240], [176, 203, 252], [204, 224, 255]],
  [[34, 211, 238], [214, 250, 255]],
];
const DARK_THEME: Color[][] = [
  [[13, 26, 88], [24, 62, 190], [35, 118, 245], [70, 168, 247], [150, 225, 255]],
  [[35, 50, 130], [62, 92, 190], [110, 145, 232], [165, 195, 255]],
  [[34, 211, 238], [235, 253, 255]],
];

/** One round pixel per shade, drawn once and copied from then on. */
function makePixels(theme: Color[][]) {
  const sheet = document.createElement("canvas");
  sheet.width = theme.length * SHADES * SUBPIXELS;
  sheet.height = SUBPIXELS;
  const context = sheet.getContext("2d");
  theme.forEach((ramp, material) => {
    for (let shade = 0; shade < SHADES; shade++) {
      const at = (shade / (SHADES - 1)) * (ramp.length - 1);
      const from = Math.min(ramp.length - 2, Math.floor(at));
      const color = ramp[from]!.map((v, i) => Math.round(v + (ramp[from + 1]![i]! - v) * (at - from)));
      if (!context) return;
      context.fillStyle = `rgb(${color.join(",")})`;
      context.beginPath();
      context.arc((material * SHADES + shade + 0.5) * SUBPIXELS, SUBPIXELS / 2, DOT_RADIUS, 0, Math.PI * 2);
      context.fill();
    }
  });
  return sheet;
}

/**
 * A whale made of the mouse effect's round pixels. It swims across behind the page, leaves, and stays
 * away long enough to read before coming back. It fades where it passes behind text, and never appears with reduced motion.
 */
export function PixelWhale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const range = document.createRange();
    const whale = new Whale();
    let pixels = makePixels(root.classList.contains("dark") ? DARK_THEME : LIGHT_THEME);
    let grid = fitPixelGrid(canvas);
    let opacity = new Float32Array(0);
    let textChecked = -Infinity;
    let last = 0;
    let due = 0;
    let frame = 0;
    let timer: number | undefined;

    function findText() {
      const { columns, rows, cellWidth, cellHeight } = grid;
      opacity.fill(1);
      const boxes = Array.from(document.querySelectorAll(TEXT)).flatMap((element) => {
        const box = element.getBoundingClientRect();
        if (!box.width || box.bottom < 0 || box.top > window.innerHeight) return [];
        if (element.matches("a, button, [data-whale-avoid]")) return [box];
        // The lines of text themselves, because a heading's own box runs the full width of its column.
        range.selectNodeContents(element);
        return Array.from(range.getClientRects());
      });
      for (const box of boxes) {
        const left = box.left / cellWidth;
        const right = box.right / cellWidth;
        const top = box.top / cellHeight;
        const bottom = box.bottom / cellHeight;
        for (let row = Math.max(0, Math.floor(top - TEXT_FADE)); row < Math.min(rows, bottom + TEXT_FADE); row++) {
          const dy = Math.max(top - row - 0.5, row + 0.5 - bottom, 0);
          for (let column = Math.max(0, Math.floor(left - TEXT_FADE)); column < Math.min(columns, right + TEXT_FADE); column++) {
            const dx = Math.max(left - column - 0.5, column + 0.5 - right, 0);
            const t = Math.min(1, Math.hypot(dx, dy) / TEXT_FADE);
            const value = BEHIND_TEXT + (1 - BEHIND_TEXT) * t * t * (3 - 2 * t);
            const index = row * columns + column;
            if (value < opacity[index]!) opacity[index] = value;
          }
        }
      }
    }

    function paint() {
      const { columns } = grid;
      whale.draw();
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
      whale.cells.forEach((cell, index) => {
        if (!cell) return;
        context!.globalAlpha = opacity[index]!;
        context!.drawImage(
          pixels,
          (cell - 1) * SUBPIXELS, 0, SUBPIXELS, SUBPIXELS,
          (index % columns) * SUBPIXELS, Math.floor(index / columns) * SUBPIXELS, SUBPIXELS, SUBPIXELS
        );
      });
    }

    function tick(now: number) {
      frame = window.requestAnimationFrame(tick);
      if (now < due) return;
      // Counting from the last due time keeps the average at 30 a second on any screen; after a stall it starts afresh.
      due = Math.max(due + FRAME, now);
      if (now - textChecked > TEXT_CHECK) {
        textChecked = now;
        findText();
      }
      const crossing = whale.advance((now - last) / 1000);
      last = now;
      if (crossing) paint();
      else wait(GAP);
    }

    function stop() {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      context!.clearRect(0, 0, canvas!.width, canvas!.height);
    }

    /** Clears the screen and does nothing at all until the next pass. */
    function wait(delay: number) {
      stop();
      if (document.hidden || motion.matches) return;
      timer = window.setTimeout(() => {
        whale.nextPass();
        last = performance.now();
        textChecked = -Infinity;
        frame = window.requestAnimationFrame(tick);
      }, delay);
    }

    const restart = () => wait(GAP);

    function resize() {
      grid = fitPixelGrid(canvas!);
      opacity = new Float32Array(grid.columns * grid.rows);
      textChecked = -Infinity;
      // Huge: most of the window's width, and all of a phone's.
      whale.resize(grid.columns, grid.rows, Math.min(Math.max(grid.columns * 0.8, 50), grid.rows * 1.75));
      // A pass under way just carries on: a phone's address bar resizes the page on every scroll.
    }

    function onScroll() {
      textChecked = -Infinity;
    }

    const theme = new MutationObserver(() => {
      pixels = makePixels(root.classList.contains("dark") ? DARK_THEME : LIGHT_THEME);
    });

    resize();
    wait(FIRST_PASS);
    theme.observe(root, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);

    return () => {
      stop();
      theme.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-pixel-whale
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
