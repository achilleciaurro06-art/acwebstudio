"use client";

import { useEffect, useRef, useState } from "react";
import { canWebGL, useClientValue } from "@/lib/useClient";

/** Fixed, full-viewport 3D void behind the home page. */
export default function VoidScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  // null until hydrated, so server and first client render match.
  const gl = useClientValue<boolean | null>(canWebGL, null);
  const fallback = gl === false || state === "failed";

  useEffect(() => {
    const el = ref.current;
    if (!el || !gl) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowPower =
      matchMedia("(max-width: 760px), (pointer: coarse)").matches ||
      (nav.hardwareConcurrency ?? 8) <= 4 ||
      (nav.deviceMemory ?? 8) <= 4;

    let disposed = false;
    let api: Awaited<ReturnType<typeof import("./createVoid").createVoid>> | null = null;
    const root = document.documentElement;

    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const work = document.getElementById("work");
    const contact = document.getElementById("contact");
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      api?.setScroll(scrollY / max);
      // Dim the crystals after the hero; let them return around the contact section.
      const leave = clamp01((scrollY - innerHeight * 0.4) / innerHeight);
      const back = contact ? clamp01((innerHeight - contact.getBoundingClientRect().top) / innerHeight) : 0;
      root.style.setProperty("--dim", String(leave * (1 - back * 0.65)));
      // The opaque work section hides the scene entirely: stop rendering meanwhile.
      if (work) {
        const r = work.getBoundingClientRect();
        api?.setActive(!(r.top <= 0 && r.bottom >= innerHeight));
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      api?.setPointer((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
    };

    import("./createVoid")
      .then(({ createVoid }) => {
        if (disposed) return;
        try {
          api = createVoid(el, lowPower ? "lite" : "high", reduced);
        } catch {
          setState("failed");
          return;
        }
        onScroll();
        requestAnimationFrame(() => setState("ready"));
      })
      .catch(() => setState("failed"));

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    if (!reduced) addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      disposed = true;
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onPointer);
      root.style.removeProperty("--dim");
      api?.destroy();
    };
  }, [gl]);

  return (
    <>
      <div ref={ref} className="void" data-ready={state === "ready"} aria-hidden="true">
        {fallback && (
          <div className="void-fallback">
            <i style={{ width: "22vmin", height: "22vmin", right: "16%", top: "26%", transform: "rotate(18deg)" }} />
            <i style={{ width: "9vmin", height: "30vmin", right: "6%", top: "40%", transform: "rotate(-8deg)" }} />
            <i style={{ width: "12vmin", height: "12vmin", left: "8%", bottom: "14%", transform: "rotate(32deg)" }} />
            <i style={{ width: "6vmin", height: "6vmin", right: "34%", top: "16%", transform: "rotate(40deg)" }} />
          </div>
        )}
      </div>
      <div className="veil" aria-hidden="true" />
    </>
  );
}
