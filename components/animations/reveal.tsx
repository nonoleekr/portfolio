"use client";

import { motion, MotionConfig } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  delay?: number;
  children?: React.ReactNode;
}

export function Reveal({ children, className, delay = 0, ...props }: RevealProps) {
  return (
    // Reduced motion keeps the fade and drops the movement. Rendering a plain div instead would not match the
    // server's HTML, which leaves the content stuck at opacity 0.
    <MotionConfig reducedMotion="user">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeInUp}
        transition={{ delay }}
        className={cn(className)}
        {...props}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
