"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersStill, useClientValue } from "@/lib/useClient";

/**
 * Muted loop that only downloads and plays while on screen.
 * Reduced motion or data saver: the poster is shown instead.
 */
export function LoopVideo({ src, poster, alt, priority }: { src: string; poster: string; alt: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = useClientValue(prefersStill, false);

  useEffect(() => {
    const v = ref.current;
    if (still || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, still]);

  if (still) return <Image src={poster} alt={alt} fill sizes="(max-width: 900px) 100vw, 66vw" priority={priority} />;
  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={alt} />;
}

/** Case-study film with an explicit play / pause control. */
export function Film({ src, poster, alt, labels }: { src: string; poster: string; alt: string; labels: { play: string; pause: string } }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().then(() => setPlaying(true), () => {});
        else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true), () => {});
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="film" data-reveal>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={alt} />
      <button type="button" className="film-toggle" onClick={toggle} aria-pressed={playing}>
        {playing ? labels.pause : labels.play}
      </button>
    </div>
  );
}
