/** The round pixels shared by the homepage's mouse effect and its whale, so both light up the same dots. */
export const PIXEL_SIZE = 8;
export const SUBPIXELS = 12;
export const DOT_RADIUS = SUBPIXELS * 0.375;

/** Sizes the canvas to whole pixels and returns the grid that covers it. */
export function fitPixelGrid(canvas: HTMLCanvasElement) {
  const { width, height } = canvas.getBoundingClientRect();
  const columns = Math.max(1, Math.ceil(width / PIXEL_SIZE));
  const rows = Math.max(1, Math.ceil(height / PIXEL_SIZE));
  canvas.width = columns * SUBPIXELS;
  canvas.height = rows * SUBPIXELS;
  return { columns, rows, cellWidth: Math.max(width, 1) / columns, cellHeight: Math.max(height, 1) / rows };
}
