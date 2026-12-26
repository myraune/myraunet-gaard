import Link from "next/link";
import { allPages, site } from "@/lib/content";
import Segl from "./Segl";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="flogo">
          <Segl className="segl" />
        </div>
        <div className="contact">
          <span>{site.address.street}, {site.address.postal} {site.address.city}</span>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <nav className="fnav" aria-label="Alle sider">
          {allPages.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <div className="legal">
          <span>Myraunet Gård, Frosta</span>
          <a href={site.olavsrosa} rel="noopener" target="_blank" style={{ textDecoration: "none" }}>
            Olavsrosa, Norsk Kulturarv
          </a>
        </div>
      </div>
    </footer>
  );
}
