"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, withBasePath } from "@/lib/utils";
import type { VideoPreview } from "@/types";

export function LoopVideo({ preview, className }: { preview: VideoPreview; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const intent = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (visible.current && intent.current !== "pause" && (!motion.matches || intent.current === "play")) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.3);
      sync();
    }, { threshold: 0.3 });
    observer.observe(video);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      intent.current = "play";
      void video.play().catch(() => {});
    } else {
      intent.current = "pause";
      video.pause();
    }
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      <video
        ref={videoRef}
        src={withBasePath(preview.src)}
        poster={withBasePath(preview.poster)}
        aria-label={preview.title}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-contain"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${preview.title}`}
        title={playing ? "Pause video" : "Play video"}
        className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full border border-white/30 bg-slate-950/85 text-white shadow-sm transition-colors hover:bg-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {playing ? <Pause aria-hidden className="size-4" fill="currentColor" /> : <Play aria-hidden className="size-4" fill="currentColor" />}
      </button>
    </div>
  );
}
