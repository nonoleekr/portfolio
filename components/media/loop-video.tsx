"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { cn, withBasePath } from "@/lib/utils";
import type { VideoPreview } from "@/types";

export function LoopVideo({ preview, className }: { preview: VideoPreview; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const intent = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [failed, setFailed] = useState(false);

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

    // Keep the real screenshot visible until the decoder presents a frame.
    const markReady = () => setFrameReady(true);
    let frameId: number | undefined;
    const scheduleFrame = () => {
      if (typeof video.requestVideoFrameCallback === "function") {
        frameId = video.requestVideoFrameCallback(markReady);
      } else if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        markReady();
      }
    };
    video.addEventListener("playing", scheduleFrame);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      video.removeEventListener("playing", scheduleFrame);
      if (frameId !== undefined) video.cancelVideoFrameCallback(frameId);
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
    <div className={cn("group/video relative h-full w-full overflow-hidden", className)}>
      <Image src={withBasePath(preview.poster)} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-contain" />
      <video
        ref={videoRef}
        src={withBasePath(preview.src)}
        poster={withBasePath(preview.poster)}
        aria-label={preview.title}
        muted
        loop
        playsInline
        preload="metadata"
        className={cn("relative h-full w-full object-contain", frameReady && !failed ? "opacity-100" : "opacity-0")}
        onError={() => { setFailed(true); setFrameReady(false); setPlaying(false); }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!failed && <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${preview.title}`}
        title={playing ? "Pause video" : "Play video"}
        className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full border border-white/30 bg-slate-950/85 text-white shadow-sm opacity-0 transition-[opacity,background-color] duration-150 [transition-delay:0ms] group-hover/video:opacity-100 group-hover/video:[transition-delay:400ms] focus-visible:opacity-100 focus-visible:![transition-delay:0ms] [@media(hover:none)]:opacity-100 [@media(hover:none)]:![transition-delay:0ms] hover:bg-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {playing ? <Pause aria-hidden className="size-4" fill="currentColor" /> : <Play aria-hidden className="size-4" fill="currentColor" />}
      </button>}
    </div>
  );
}
