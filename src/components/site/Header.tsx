"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { VB_SKRIFT } from "./symbols";
import { allPages, nav, site } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobilmenyen er en <details> og lukker seg ikke av seg selv når man bytter side.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  /** Link gjør ingenting når man alt står på forsiden, så da ruller vi til toppen selv. */
  function tilToppen(e: MouseEvent<HTMLAnchorElement>) {
    if (!home || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const rolig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: rolig ? "auto" : "smooth" });
  }

  return (
    <header id="top" className={[home && "home", scrolled && "scrolled"].filter(Boolean).join(" ")}>
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label={`${site.name}, til toppen av forsiden`} onClick={tilToppen}>
          <svg viewBox={VB_SKRIFT} aria-hidden="true"><use href="#skrift" /></svg>
        </Link>
        <nav aria-label="Hovedmeny">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <details className="menu" ref={menu}>
          <summary>Meny</summary>
          <nav className="panel" aria-label="Alle sider">
            {allPages.map((item) => (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
