"use client";

import type { ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";

const PHONE = "(max-width: 767px)"; // below Tailwind's md
const INSET = 24; // px from the screen's edge to the resting card, the same as the container's padding

/**
 * On phones, a single row of cards to swipe sideways that loops forever. On wider screens it does nothing, and the cards sit
 * in whatever grid `className` gives them. The loop moves the real cards around, so there are no copies for screen readers.
 * Wrap each card in a SwipeItem. Together, all but one of them must be wider than the screen, or there is nothing to loop.
 */
export function SwipeRow({ className, children }: { className: string; children: ReactNode }) {
  const [viewport] = useEmblaCarousel({
    active: false,
    loop: true,
    skipSnaps: true,
    align: () => INSET,
    breakpoints: { [PHONE]: { active: true } },
  });
  return (
    <div ref={viewport} className="max-md:-mx-6 max-md:overflow-hidden max-md:py-1">
      <div className={`max-md:flex max-md:touch-pan-y max-md:touch-pinch-zoom ${className}`}>{children}</div>
    </div>
  );
}

/** One card in the row. `className` sets its width on phones and its place in the grid on wider screens. */
export function SwipeItem({ className, children }: { className: string; children: ReactNode }) {
  // A margin, not a gap, so the last and the first card are spaced too when the row loops.
  return <div className={`min-w-0 max-md:mr-3 max-md:shrink-0 ${className}`}>{children}</div>;
}
