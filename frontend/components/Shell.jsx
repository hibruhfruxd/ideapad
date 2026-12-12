"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { assetUrl } from "@/lib/api";

export default function Shell({ content, children }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const c = content;

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const header = document.querySelector("header");
    const onScroll = () => { if (header) header.classList.toggle("scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div className="utility">
        <div className="wrap">
          <span>{c.utility.location}</span>
          <div className="u-right">
            <a href={`mailto:${c.utility.email}`}>{c.utility.email}</a>
            <a href={`tel:${c.utility.phoneTel}`}>{c.utility.phone}</a>
          </div>
        </div>
      </div>

      <header id="top">
        <div className="wrap">
          <nav className="nav">
            <Link href="/" className="brand" aria-label="IdeaPad home">
              <img src="/logo.png" alt="IdeaPad logo" className="brand-logo" />
              <span><b>{c.brand.name}</b><span>{c.brand.sub}</span></span>
            </Link>
            <div className="navlinks">
              {c.nav.links.map((l) => (
                <Link key={l.href} href={l.href} className={pathname === l.href ? "active" : ""}>{l.label}</Link>
              ))}
            </div>
            <Link href={c.nav.ctaHref || "/contact"} className="btn">{c.nav.cta} <span className="arr">→</span></Link>
            <button className={`menu-btn ${open ? "open" : ""}`} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              <span></span><span></span><span></span>
            </button>
          </nav>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`} id="mobileMenu">
        {c.nav.links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label} <span>→</span></Link>
        ))}
        <div className="m-contact">
          ITM Campus, NH-75 Sithouli,<br />Jhansi Road, Gwalior (M.P.) 474001<br /><br />
          {c.utility.email}<br />{c.utility.phone}
        </div>
      </div>

      <main>{children}</main>

      <footer>
        <div className="wrap">
          <div className="foot-main">
            <div className="foot-brand">
              <Link href="/" className="brand">
                <img src="/logo.png" alt="IdeaPad logo" className="brand-logo" />
                <span><b>{c.brand.name}</b><span>{c.brand.sub}</span></span>
              </Link>
              <p>{c.footer.tagline}</p>
            </div>
            <div className="foot-col">
              <h5>Explore</h5>
              {c.footer.explore.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </div>
            <div className="foot-col">
              <h5>Ecosystem</h5>
              {c.footer.ecosystem.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </div>
            <div className="foot-col">
              <h5>Contact</h5>
              <a href={`mailto:${c.contact.email}`}>{c.contact.email}</a>
              <a href={`tel:${c.contact.phone1Tel}`}>{c.contact.phone1}</a>
              <p>{c.footer.contactLocation}</p>
            </div>
          </div>
          <div className="foot-bot">
            <span>{c.footer.bottomLeft}</span>
            <span>{c.footer.bottomRight} <Link href="/">Back to top ↑</Link></span>
          </div>
        </div>
      </footer>
    </>
  );
}
