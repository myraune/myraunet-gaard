"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { VB_SKRIFT } from "./symbols";
import { nav, site } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="top" className={[home && "home", scrolled && "scrolled"].filter(Boolean).join(" ")}>
      <div className="wrap bar">
        <Link className="brand" href="/">
          <svg viewBox={VB_SKRIFT} role="img" aria-label={site.name}><use href="#skrift" /></svg>
        </Link>
        <nav aria-label="Hovedmeny">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
