"use client";

import { ChevronDown, LayoutGrid, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { siteConfig } from "@/lib/data";
import { navigation } from "@/lib/navigation";

export function SiteHeader() {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<{ href: string; pinned: boolean } | null>(null);

  function closeNavigation() {
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 6);

    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeNavigation();
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || (!menu && !mobileOpen)) return;
      if (mobileOpen) mobileToggle.current?.focus();
      else if (menu?.pinned) triggers.current[menu.href]?.focus();
      closeNavigation();
    }

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menu, mobileOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled} ref={header} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation();
    }}>
      <div className="header-utility">
        <div className="wrap header-utility-inner">
          <Link href="/company#office" onNavigate={closeNavigation}><MapPin size={15} aria-hidden="true" /> Chitrakoot, Jaipur</Link>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}><Phone size={14} aria-hidden="true" /> {siteConfig.phone}</a>
        </div>
      </div>
      <div className="wrap header-inner">
        <Brand onNavigate={closeNavigation} />
        <button type="button" className="mobile-toggle" ref={mobileToggle} aria-controls="primary-navigation" aria-expanded={mobileOpen}
          onClick={() => { setMenu(null); setMobileOpen(!mobileOpen); }}>
          {mobileOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />} Menu
        </button>
        <nav id="primary-navigation" className="primary-nav" data-mobile-open={mobileOpen} aria-label="Main navigation"
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
              setMenu((previous) => previous?.pinned ? previous : null);
            }
          }}>
          {navigation.map(({ label, href, links }) => {
            const expanded = menu?.href === href;
            const current = path === href || path.startsWith(`${href}/`);
            const panelId = `nav-${href.slice(1)}`;

            if (!links) return <Link className="nav-trigger" key={href} href={href} aria-current={current ? "page" : undefined} onNavigate={closeNavigation}
              onPointerEnter={(event) => { if (event.pointerType === "mouse" && !mobileOpen) setMenu(null); }}>{label}</Link>;

            return (
              <div className="nav-group" key={href}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && !mobileOpen) {
                    setMenu((previous) => previous?.href === href ? previous : { href, pinned: false });
                  }
                }}>
                <button className="nav-trigger" type="button" data-current={current}
                  ref={(element) => { triggers.current[href] = element; }}
                  aria-expanded={expanded} aria-controls={panelId}
                  onClick={() => setMenu(expanded && menu.pinned ? null : { href, pinned: true })}>
                  {label} <ChevronDown size={15} aria-hidden="true" />
                </button>
                <div className="nav-popover" id={panelId} hidden={!expanded}>
                  <div className="nav-panel">
                    <Link className="nav-menu-link nav-overview" href={href} onNavigate={closeNavigation} aria-current={path === href ? "page" : undefined}>
                      <LayoutGrid size={18} aria-hidden="true" />
                      <strong>{label} overview</strong>
                    </Link>
                    {links.map(({ icon: Icon, href: linkHref, label: linkLabel, description }) => (
                      <Link className="nav-menu-link" href={linkHref} key={linkHref} onNavigate={closeNavigation} aria-current={path === linkHref ? "page" : undefined}>
                        <Icon size={18} aria-hidden="true" />
                        <div><strong>{linkLabel}</strong><span>{description}</span></div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <Link className="button button-primary mobile-project" href="/contact#start-project" onNavigate={closeNavigation}>Start a project</Link>
        </nav>
        <Link className="button button-primary button-small desktop-project" href="/contact#start-project" onNavigate={closeNavigation}>Start a project</Link>
      </div>
    </header>
  );
}
