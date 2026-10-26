import Link from "next/link";
import { allPages, site } from "@/lib/content";
import { VB_SKRIFT, VB_TEGNING } from "./symbols";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="flogo">
          <svg className="t" viewBox={VB_TEGNING} aria-hidden="true"><use href="#tegning" /></svg>
          <svg className="s" viewBox={VB_SKRIFT} role="img" aria-label={site.name}><use href="#skrift" /></svg>
          <span className="since">Siden 1557</span>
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
