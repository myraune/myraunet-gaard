"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { allPages, nav } from "@/lib/content";
import { VB_SKRIFT, VB_TEGNING } from "./symbols";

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

  // Mobilmenyen er en <details> og lukker seg ikke av seg selv ved klientnavigasjon.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <header id="top" className={[home && "home", scrolled && "scrolled"].filter(Boolean).join(" ")}>
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="Myraunet Gård, forsiden">
          <svg className="t" viewBox={VB_TEGNING} aria-hidden="true"><use href="#tegning" /></svg>
          <svg className="s" viewBox={VB_SKRIFT} aria-hidden="true"><use href="#skrift" /></svg>
        </Link>
        <nav aria-label="Hovedmeny">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="btn" href="/kontakt">Sjekk dato</Link>
        <details className="menu" ref={menu}>
          <summary>Meny</summary>
          <div className="panel">
            {allPages.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
