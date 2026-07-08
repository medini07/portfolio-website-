"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

type DemoVideoProps = {
  src: string;
  poster?: string;
  className?: string;
};

/**
 * Product-style demo player.
 * - Plays only while scrolled into view, muted, looping.
 * - Pauses automatically once it leaves the viewport (saves battery/bandwidth).
 * - Falls back to a clean placeholder if `src` doesn't resolve yet —
 *   drop a real file at the given path (e.g. /videos/demo.mp4) to replace it.
 */
export function DemoVideo({ src, poster, className = "" }: DemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasSource, setHasSource] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Autoplay can be blocked before user interaction — safe to ignore. */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [mounted]);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-ink-800 bg-ink-900 shadow-lg shadow-black/30 ${className}`}
    >
      {mounted && hasSource ? (
        <motion.video
          ref={videoRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          onLoadedData={() => setLoaded(true)}
          onError={() => setHasSource(false)}
        >
          <source src={src} type="video/mp4" />
        </motion.video>
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-ink-900 text-ink-500">
          <PlayCircle size={28} strokeWidth={1.5} />
          <p className="font-mono text-xs">
            Drop <span className="text-ink-300">{src}</span> here
          </p>
        </div>
      )}
    </div>
  );
}
