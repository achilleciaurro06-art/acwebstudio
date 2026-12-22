"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Page motion, driven by data attributes so pages stay server components:
 *  [data-intro]        masked words rise on load
 *  [data-intro-fade]   fades up on load, after the headline
 *  [data-words=scroll] masked words rise when scrolled into view
 *  [data-reveal]       fades up when scrolled into view
 *  [data-clip]         image wipes open when scrolled into view
 *  [data-parallax]     child .frame drifts while the block crosses the viewport
 *  [data-progress]     sets --p from 0 to 1 while scrolled through
 *  [data-scrub]        plain-text paragraph lights up word by word with scroll
 *  [data-drift]        large title slides sideways with scroll (1 or -1)
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.classList.remove("intro");
      return;
    }

    const ctx = gsap.context(() => {
      const ease = "expo.out";
      const intro = gsap.utils.toArray<HTMLElement>("[data-intro] .w > span");
      const introFade = gsap.utils.toArray<HTMLElement>("[data-intro-fade]");
      gsap.set(intro, { yPercent: 110 });
      gsap.set(introFade, { autoAlpha: 0, y: 24 });
      root.classList.remove("intro");

      const tl = gsap.timeline({ delay: 0.15 });
      tl.to(intro, { yPercent: 0, duration: 1.4, ease, stagger: 0.06 });
      tl.to(introFade, { autoAlpha: 1, y: 0, duration: 1.2, ease, stagger: 0.1 }, "-=0.9");

      gsap.utils.toArray<HTMLElement>('[data-words="scroll"]').forEach((el) => {
        gsap.from(el.querySelectorAll(".w > span"), {
          yPercent: 110,
          duration: 1.2,
          ease,
          stagger: 0.04,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 40,
          duration: 1.2,
          ease,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(18% 8% 18% 8% round 4px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 4px)",
            duration: 1.6,
            ease,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const frame = el.querySelector(".frame");
        if (!frame) return;
        gsap.fromTo(
          frame,
          { yPercent: -5 },
          { yPercent: 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      // Paragraphs light up word by word as they scroll through the viewport.
      gsap.utils.toArray<HTMLElement>("[data-scrub]").forEach((el) => {
        if (!el.dataset.split) {
          const words = (el.textContent ?? "").split(/(\s+)/);
          el.textContent = "";
          for (const w of words) {
            if (/^\s+$/.test(w) || !w) el.append(w);
            else {
              const s = document.createElement("span");
              s.className = "sw";
              s.textContent = w;
              el.append(s);
            }
          }
          el.dataset.split = "1";
        }
        gsap.fromTo(
          el.querySelectorAll(".sw"),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 45%", scrub: 0.6 },
          },
        );
      });

      // Hero word: letters spread apart and fade as the hero scrolls away (as in Ponente),
      // while the bar at its foot fills.
      gsap.utils.toArray<HTMLElement>("[data-mark]").forEach((el) => {
        const hero = el.closest("section") ?? el;
        gsap.fromTo(
          el,
          { letterSpacing: "-0.03em", opacity: 1 },
          {
            letterSpacing: "0.24em",
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom 20%", scrub: true },
          },
        );
        const bar = hero.querySelector<HTMLElement>("[data-hero-bar]");
        if (bar)
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } },
          );
      });

      // Large titles drift sideways while they cross the screen.
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const dir = Number(el.dataset.drift || 1);
        gsap.fromTo(
          el,
          { xPercent: 7 * dir },
          {
            xPercent: -7 * dir,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-progress]").forEach((el) => {
        el.style.setProperty("--p", "0");
        ScrollTrigger.create({
          trigger: el,
          start: "top 75%",
          end: "bottom 55%",
          scrub: true,
          onUpdate: (self) => el.style.setProperty("--p", self.progress.toFixed(3)),
        });
      });
    });

    // Images and fonts change layout after load; keep trigger positions honest.
    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
