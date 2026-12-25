"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll(); // The page may already be scrolled, e.g. after a refresh.
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(
            "group btn-gradient fixed bottom-6 right-6 z-40 flex h-12 items-center justify-center rounded-full px-3.5 text-sm font-semibold shadow-lg shadow-primary/40 ring-1 ring-white/25 transition-[background-position,box-shadow] duration-500 hover:shadow-xl hover:shadow-primary/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
          )}
        >
          <ArrowUp className="size-5 shrink-0" aria-hidden="true" strokeWidth={2.75} />
          {/* Collapsed to a circle at rest; opens into a pill on mouse hover or keyboard focus. */}
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-focus-visible:max-w-28 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:group-hover:max-w-28 [@media(hover:hover)]:group-hover:opacity-100">
            <span className="pl-2 pr-1.5">Back to top</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
