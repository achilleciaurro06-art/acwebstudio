"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Mark } from "./Icons";
import type { Locale } from "@/lib/i18n";

type Labels = {
  work: string;
  services: string;
  process: string;
  about: string;
  contact: string;
  cta: string;
  menu: string;
  close: string;
  home: string;
  switchLang: string;
};

export default function Nav({ lang, labels, email }: { lang: Locale; labels: Labels; email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  const other: Locale = lang === "it" ? "en" : "it";
  const switchHref = pathname.replace(/^\/(it|en)(?=\/|$)/, `/${other}`) || `/${other}`;
  const home = `/${lang}`;
  const links = [
    { href: `${home}#work`, label: labels.work },
    { href: `${home}#services`, label: labels.services },
    { href: `${home}#process`, label: labels.process },
    { href: `${home}#about`, label: labels.about },
    { href: `${home}#contact`, label: labels.contact },
  ];

  useEffect(() => {
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > lastY + 2);
      if (y < lastY - 2) setHidden(false);
      lastY = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes (state derived during render, no effect needed).
  const [route, setRoute] = useState(pathname);
  if (route !== pathname) {
    setRoute(pathname);
    setOpen(false);
  }

  // The menu is a small panel in the top-right corner: the page stays visible and scrollable.
  // It closes on Escape, on a click outside it, and when the page scrolls.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!sheet.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    const y0 = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - y0) > 60) setOpen(false);
    };
    addEventListener("pointerdown", onDown);
    addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(() => sheet.current?.querySelector<HTMLElement>("a")?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
      removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <>
      <header className="nav" data-scrolled={scrolled || open} data-hidden={hidden && !open}>
        <div className="wrap">
          <Link href={home} className="brand" aria-label={labels.home}>
            <Mark className="brand-mark" />
            <span>web studio</span>
          </Link>
          <nav aria-label="Main">
            <ul className="nav-links">
              {links.slice(0, 4).map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-right">
            <Link className="lang" href={switchHref} hrefLang={other} lang={other} aria-label={labels.switchLang}>
              {other.toUpperCase()}
            </Link>
            <Link className="btn btn-ghost" href={`${home}#contact`}>
              {labels.cta}
              <Arrow />
            </Link>
            <button
              ref={btn}
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="menu-sheet"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? labels.close : labels.menu}
            </button>
          </div>
        </div>
      </header>
      <div id="menu-sheet" ref={sheet} className="sheet" data-open={open} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          <ul>
            {links.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  <span className="num">0{i + 1}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sheet-foot">
          <a href={`mailto:${email}`}>{email}</a>
          <Link href={switchHref} hrefLang={other}>
            {labels.switchLang}
          </Link>
        </div>
      </div>
    </>
  );
}
