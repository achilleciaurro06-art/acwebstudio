"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import { gsap } from "gsap";

const EVENT = "ac:navigate";
type Detail = { href: string; title?: string };

/** Link that plays the curtain transition before navigating to another page. */
export function TransitionLink({ title, onClick, ...props }: ComponentProps<typeof Link> & { title?: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    window.dispatchEvent(new CustomEvent<Detail>(EVENT, { detail: { href: String(props.href), title } }));
  };
  return <Link {...props} onClick={handle} />;
}

/** Full-screen curtain shared by every page. */
export function Curtain() {
  const router = useRouter();
  const pathname = usePathname();
  const el = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const covering = useRef(false);

  useEffect(() => {
    const onNav = (e: Event) => {
      const { href, title } = (e as CustomEvent<Detail>).detail;
      if (!el.current || !label.current || covering.current) return;
      if (new URL(href, location.href).pathname === location.pathname) {
        router.push(href);
        return;
      }
      covering.current = true;
      label.current.textContent = title ?? "";
      gsap
        .timeline({ onComplete: () => router.push(href) })
        .set(el.current, { yPercent: 100, visibility: "visible", pointerEvents: "auto" })
        .to(el.current, { yPercent: 0, duration: 0.8, ease: "expo.inOut" })
        .fromTo(label.current, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, "-=0.35");
    };
    addEventListener(EVENT, onNav);
    return () => removeEventListener(EVENT, onNav);
  }, [router]);

  useEffect(() => {
    if (!covering.current || !el.current) return;
    covering.current = false;
    window.scrollTo(0, 0);
    gsap
      .timeline()
      .to(label.current, { autoAlpha: 0, y: -20, duration: 0.4, ease: "power2.in" })
      .to(el.current, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.1")
      .set(el.current, { yPercent: 100, visibility: "hidden", pointerEvents: "none" });
  }, [pathname]);

  return (
    <div ref={el} className="curtain" aria-hidden="true">
      <div ref={label} className="curtain-title" />
    </div>
  );
}
