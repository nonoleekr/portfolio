"use client";

import { useEffect } from "react";

const HEADER = 65; // h-16 plus its border, as in .screen-section
const GESTURE_GAP = 150; // ms without wheel events that ends a gesture
const COOLDOWN = 700; // ms after a jump in which slow wheel notches still count as the same gesture
const HOLD = 1100; // ms before a wheel that never stops spinning moves on again
const MIN_WHEEL = 8; // px; ignores a finger resting on a trackpad
const MIN_SWIPE = 30; // px
const PHONE = "(pointer: coarse) and (max-width: 767px), (pointer: coarse) and (max-height: 500px)"; // upright or sideways; also in globals.css

/**
 * Full-page scrolling: one wheel gesture, swipe or key press moves one section. The CSS scroll snapping in globals.css does
 * the locking, and handles the scrollbar and resizing. A section taller than the window scrolls normally until near its edge.
 * Phones scroll freely, so none of this runs there.
 */
export function SectionScroll() {
  useEffect(() => {
    const phone = window.matchMedia(PHONE);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let moving = false;
    let movingTimer: number | undefined;

    const stop = () => {
      moving = false;
      window.clearTimeout(movingTimer);
    };

    function jump(top: number) {
      moving = true;
      window.clearTimeout(movingTimer);
      movingTimer = window.setTimeout(stop, 1000); // for browsers without scrollend
      window.scrollTo({ top, behavior: motion.matches ? "instant" : "smooth" });
    }

    /** Where to go next: a scroll position, or null to let the browser scroll (inside a tall section, or at the page's ends). */
    function destination(direction: 1 | -1) {
      const boxes = Array.from(document.querySelectorAll(".screen-section"), (el) => el.getBoundingClientRect());
      const view = window.innerHeight;
      let current = 0;
      boxes.forEach((box, i) => {
        if (box.top <= HEADER + 2) current = i;
      });
      const box = boxes[current];
      if (!box) return null;
      // The last section shares its view with the footer, so it ends where the page does.
      const bottom = current === boxes.length - 1 ? document.documentElement.scrollHeight - window.scrollY : box.bottom;
      const room = direction === 1 ? bottom - view : HEADER - box.top;
      if (room > view / 2) return null;
      if (room > 2) return window.scrollY + direction * room;
      const next = boxes[current + direction];
      if (!next) return null;
      // Going up into a tall section lands on its end, so nothing is skipped.
      return window.scrollY + (direction === 1 ? next.top - HEADER : Math.max(next.top - HEADER, next.bottom - view));
    }

    // Dialogs and the mobile menu lock the page and scroll their own content. A zoomed-in page needs to pan freely.
    const inactive = () => document.body.hasAttribute("data-scroll-locked") || (window.visualViewport?.scale ?? 1) > 1.01;

    let used: "jump" | "scroll" | null = null; // what the current wheel gesture has already done
    let usedAt = 0;
    let lastTime = -Infinity;
    let lastDelta = 0;
    let total = 0;

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || inactive() || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
      const now = performance.now();
      const size = Math.abs(event.deltaY);
      const lastSize = Math.abs(lastDelta);
      // After the fingers lift, a trackpad keeps sending events that shrink. Growing means a new swipe; equal steps mean a mouse wheel.
      const renewed = size > lastSize * 1.5 + 10 || (size >= 50 && size === lastSize) || event.deltaMode !== 0;
      const fresh =
        (now - lastTime > GESTURE_GAP && (used !== "jump" || now - usedAt > COOLDOWN)) ||
        Math.sign(event.deltaY) !== Math.sign(lastDelta) ||
        (now - usedAt > HOLD && renewed);
      lastTime = now;
      lastDelta = event.deltaY;

      if (moving) {
        event.preventDefault();
        return;
      }
      if (fresh) {
        used = null;
        total = 0;
      }
      if (used === "jump") {
        event.preventDefault();
        return;
      }
      const top = destination(event.deltaY > 0 ? 1 : -1);
      if (top === null) {
        used = "scroll";
        usedAt = now;
        return;
      }
      event.preventDefault();
      total += size;
      if (used || (total < MIN_WHEEL && event.deltaMode === 0)) return;
      used = "jump";
      usedAt = now;
      jump(top);
    }

    let touch: { x: number; y: number; mode: "undecided" | "native" | "swipe" | "done" } | null = null;

    function onTouchStart(event: TouchEvent) {
      const point = event.touches[0];
      touch = event.touches.length === 1 && point && !inactive() ? { x: point.clientX, y: point.clientY, mode: "undecided" } : null;
    }

    function onTouchMove(event: TouchEvent) {
      const point = event.touches[0];
      if (!touch || !point || touch.mode === "native") return;
      if (event.touches.length > 1) {
        touch = null;
        return;
      }
      const dy = touch.y - point.clientY;
      if (touch.mode === "undecided") {
        if (!dy) return;
        const sideways = Math.abs(touch.x - point.clientX) > Math.abs(dy);
        touch.mode = moving ? "done" : sideways || destination(dy > 0 ? 1 : -1) === null ? "native" : "swipe";
        if (touch.mode === "native") return;
      }
      if (event.cancelable) event.preventDefault();
      if (touch.mode === "done" || Math.abs(dy) < MIN_SWIPE) return;
      if (Math.abs(touch.x - point.clientX) > Math.abs(dy)) return; // a sideways swipe, as on a card row, that began with a little drift
      touch.mode = "done";
      const top = destination(dy > 0 ? 1 : -1);
      if (top !== null) jump(top);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || inactive()) return;
      const element = event.target as HTMLElement;
      if (element.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === " " && element.closest("button")) return;
      const down = event.key === "ArrowDown" || event.key === "PageDown" || (event.key === " " && !event.shiftKey);
      const up = event.key === "ArrowUp" || event.key === "PageUp" || (event.key === " " && event.shiftKey);
      if (!down && !up) return;
      const top = moving ? null : destination(down ? 1 : -1);
      if (moving || top !== null) event.preventDefault();
      if (top !== null) jump(top);
    }

    function unlisten() {
      stop();
      touch = null;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scrollend", stop);
    }

    // Runs again when a foldable opens or a tablet enters split screen, to stay in step with the CSS.
    function update() {
      unlisten();
      if (phone.matches) return;
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("scrollend", stop);
    }

    update();
    phone.addEventListener("change", update);
    return () => {
      phone.removeEventListener("change", update);
      unlisten();
    };
  }, []);

  return null;
}
