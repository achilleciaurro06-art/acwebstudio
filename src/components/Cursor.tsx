"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

/** A soft label that follows the pointer over elements marked [data-cursor]. Desktop only. */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const node = el.current;
    if (!node || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const xTo = gsap.quickTo(node, "x", { duration: reduced ? 0 : 0.5, ease: "expo.out" });
    const yTo = gsap.quickTo(node, "y", { duration: reduced ? 0 : 0.5, ease: "expo.out" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (target && node.firstElementChild) node.firstElementChild.textContent = target.dataset.cursor ?? "";
      node.dataset.on = String(Boolean(target));
    };
    const leave = () => (node.dataset.on = "false");
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (el.current) el.current.dataset.on = "false";
  }, [pathname]);

  return (
    <div ref={el} className="cursor" aria-hidden="true" data-on="false">
      <span />
    </div>
  );
}
