import Link from "next/link";
import { allPages, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <img className="flogo" src="/logo/myraunet-gard-svart.svg" width={996} height={478} alt={site.name} loading="lazy" />
        <address>
          <span>{site.address.street}<br />{site.address.postal} {site.address.city}</span>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </address>
        <nav className="fnav" aria-label="Alle sider">
          {allPages.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <a href={site.facebook} rel="noopener" target="_blank">Facebook</a>
          <a href={site.olavsrosa} rel="noopener" target="_blank">Olavsrosa</a>
        </nav>
      </div>
    </footer>
  );
}
