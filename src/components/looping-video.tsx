"use client";

import { useEffect, useRef } from "react";

type LoopingVideoProps = {
  src: string;
  /** Still frame shown before the video loads and for reduced motion. */
  poster: string;
  /** Describes what happens in the clip, for screen readers. */
  label: string;
  className?: string;
};

/**
 * A silent, looping clip that only downloads and plays while on screen.
 * Visitors who prefer reduced motion see the poster frame instead.
 */
export function LoopingVideo({ src, poster, label, className }: LoopingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Autoplay can be refused (e.g. low-power mode); the poster stays.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    />
  );
}
