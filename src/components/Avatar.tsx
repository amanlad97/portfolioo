"use client";

import { useEffect, useRef } from "react";

// Animated illustration of Aman, rendered with HyperFrames from video/avatar.
// Safari picks the HEVC .mov (it keeps transparency there); Chrome and Firefox skip it
// and play the VP9 WebM. Visitors who prefer reduced motion get the still poster.
export default function Avatar({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      // browser extensions often tag <video> elements (e.g. data-video) before React hydrates
      suppressHydrationWarning
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/avatar-poster.png"
      aria-hidden="true"
      width={640}
      height={640}
    >
      <source src="/avatar-loop-hevc.mov" type='video/quicktime; codecs="hvc1"' />
      <source src="/avatar-loop.webm" type="video/webm" />
    </video>
  );
}
