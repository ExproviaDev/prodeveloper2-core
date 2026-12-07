"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import branding from "../data/branding.json";
import { NavigationIcon } from "./navigation-icons";
import Image from "next/image";

type MenuGroup = { title: string; items: string[]; icon?: string };

const servicesMenu: MenuGroup[] = [
  { title: "AI Agents & Automation", icon: "AI", items: ["AI Chatbots", "Custom AI Agents", "AI Voice Agents", "Workflow Automation", "Customer Support Automation"] },
  { title: "AI Web & Product", icon: "WEB", items: ["AI-Powered Websites", "WordPress & WooCommerce", "Shopify Development", "Custom Web Apps", "SaaS & MVP"] },
  { title: "AI Commerce", icon: "SHOP", items: ["Shopping Assistant", "Agentic Commerce", "Smart Product Search", "Upsell & Cross-sell", "Store Ops Automation"] },
  { title: "AI Integration & Data", icon: "DATA", items: ["LLM API Integration", "MCP Servers & Tools", "CRM & ERP Automation", "Document Processing (OCR)", "Analytics & BI"] },
  { title: "AI Growth & Search", icon: "GROW", items: ["SEO, AEO & GEO", "CRO & Content", "Lead Scoring", "Sentiment Analysis", "Retention Systems"] },
  { title: "AI Strategy & Ops", icon: "OPS", items: ["AI Strategy & Discovery", "Security & Guardrails", "LLMOps & Monitoring", "Cloud for AI", "Managed AI Support"] },
];

const solutionsMenu: MenuGroup[] = [
  { title: "By industry", icon: "IND", items: ["E-commerce & Retail", "Real Estate & Hospitality", "Education & EdTech", "Professional Services", "Home & Field Services", "Finance & Fintech", "SaaS & Startups"] },
  { title: "By business goal", icon: "GOAL", items: ["Generate & qualify more leads", "Automate customer support", "Cut manual work & admin", "Grow online sales", "Launch an AI product or MVP", "Modernize legacy systems"] },
  { title: "Popular", icon: "★", items: ["AI lead qualification", "24/7 support agent", "Invoice & document AI", "AI for WooCommerce", "AI search visibility"] },
];

const simpleLinks = [
  ["Work", "/project-showcase/"],
  ["Case Study", "/project-showcase/"],
  ["Insights", "/blog/"],
  ["Company", "/about-us/"],
] as const;

function MenuGroupList({ groups, href, onNavigate }: { groups: MenuGroup[]; href: string; onNavigate?: () => void }) {
  return groups.map((group) => (
    <section key={group.title} className="pd-mega-group" aria-label={group.title}>
      <div className="pd-mega-heading">
        <span className="pd-mega-icon" aria-hidden="true">{group.icon ?? "AI"}</span>
        <h3>{group.title}</h3>
      </div>
      <ul>
        {group.items.map((item) => (
          <li key={item}>
            <Link href={href} onClick={onNavigate}>{item}</Link>
          </li>
        ))}
      </ul>
      <Link className="pd-mega-view-all" href={href} onClick={onNavigate}>View all <span aria-hidden="true">→</span></Link>
    </section>
  ));
}

function ChevronIcon({ expanded = false }: { expanded?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`pd-nav-chevron${expanded ? " is-expanded" : ""}`}
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MegaPromo({ kind, onNavigate }: { kind: "services" | "solutions"; onNavigate?: () => void }) {
  return (
    <>
      <Link href={kind === "services" ? "/services/" : "/project-showcase/"} onClick={onNavigate} className="pd-mega-promo">
        <span className="pd-mega-promo-badge">{kind === "services" ? "Start small" : "Built for your goals"}</span>
        <span className="pd-mega-promo-title">{kind === "services" ? "AI Discovery Sprint" : "AI solutions for growth"}</span>
        <span className="pd-mega-promo-copy">{kind === "services" ? "Use-case map, prototype and scoped roadmap in 10 days." : "Find a practical way to improve service, sales and operations."}</span>
        <span className="pd-mega-promo-link">Learn more <span aria-hidden="true">→</span></span>
      </Link>
      <div className="pd-mega-footer">
        <span>{kind === "services" ? "Not sure which service fits? Our AI agent can point you in the right direction." : "Need help choosing a path? Let’s find the right solution for your business."}</span>
        <Link href="/services/" onClick={onNavigate}>Talk to our AI <span aria-hidden="true">→</span></Link>
      </div>
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [headerState, setHeaderState] = useState("is-top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "solutions" | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<"services" | "solutions" | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLElement>(null);
  const closeMenuTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const close = () => setMenuOpen(false);
  const keepMegaMenuOpen = () => {
    if (closeMenuTimer.current) clearTimeout(closeMenuTimer.current);
    closeMenuTimer.current = null;
  };
  const scheduleMegaMenuClose = () => {
    if (closeMenuTimer.current) clearTimeout(closeMenuTimer.current);
    closeMenuTimer.current = setTimeout(() => setActiveMenu(null), 280);
  };

  useEffect(() => {
    const update = () =>
      setHeaderState(
        window.innerWidth >= 1024
          ? window.scrollY > 50
            ? "pd_sticky"
            : "is-top"
          : "",
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const viewport = window.visualViewport;
    const positionDock = () => {
      if (viewport && dock.current)
        dock.current.style.transform = `translateY(${-Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px)`;
    };
    viewport?.addEventListener("resize", positionDock);
    viewport?.addEventListener("scroll", positionDock);
    positionDock();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      viewport?.removeEventListener("resize", positionDock);
      viewport?.removeEventListener("scroll", positionDock);
      if (closeMenuTimer.current) clearTimeout(closeMenuTimer.current);
    };
  }, []);

  useEffect(() => {
    document.dispatchEvent(new CustomEvent("site-menu", { detail: menuOpen }));
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const before = document.activeElement as HTMLElement | null;
    panel.current
      ?.querySelector<HTMLButtonElement>("button")
      ?.focus({ preventScroll: true });
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled])",
      );
      if (!focusable?.length) return;
      const first = focusable[0],
        last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keyboard);
      before?.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent("site-menu", { detail: false }));
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100002 focus:bg-white focus:p-4 focus:text-brand-dark"
      >
        Skip to content
      </a>
      <div className="pd_wrapper">
        <header
          id="pd_header"
          className={`pd_header ${headerState}`}
          onMouseEnter={keepMegaMenuOpen}
          onMouseLeave={scheduleMegaMenuClose}
        >
          <div className="pd_container">
            <div className="pd_logo">
              <Link href="/" aria-label="Prodeveloper2 home" onMouseEnter={() => setActiveMenu(null)}>
                <Image
                  src={branding.logo}
                  width="1087"
                  height="356"
                  alt="Prodeveloper2"
                />
              </Link>
            </div>
            <nav
              className="pd_nav_desktop"
              aria-label="Main navigation"
              onKeyDown={(event) => {
                if (event.key === "Escape") setActiveMenu(null);
              }}
            >
              <ul id="menu-menu-1" className="pd_primary_nav">
                {([
                  ["services", "Services", servicesMenu],
                  ["solutions", "Solutions", solutionsMenu],
                ] as const).map(([key, label]) => (
                  <li key={key} className={activeMenu === key ? "is-open" : ""} onMouseEnter={() => { keepMegaMenuOpen(); setActiveMenu(key); }}>
                    <button
                      type="button"
                      className="pd-nav-trigger"
                      aria-expanded={activeMenu === key}
                      aria-controls={`${key}-mega-menu`}
                      onClick={() => setActiveMenu(activeMenu === key ? null : key)}
                      onFocus={() => setActiveMenu(key)}
                    >
                      {label}<ChevronIcon expanded={activeMenu === key} />
                    </button>
                  </li>
                ))}
                {simpleLinks.map(([label, href]) => (
                  <li key={href + label} onMouseEnter={() => { keepMegaMenuOpen(); setActiveMenu(null); }}>
                    <Link href={href} aria-current={pathname.replace(/\/$/, "") === href.replace(/\/$/, "") ? "page" : undefined}>{label}</Link>
                  </li>
                ))}
              </ul>
              {activeMenu && (
                <div
                  id={`${activeMenu}-mega-menu`}
                  className={`pd-mega-menu pd-mega-menu-${activeMenu}`}
                  onMouseEnter={keepMegaMenuOpen}
                  onMouseLeave={scheduleMegaMenuClose}
                >
                  <div className="pd-mega-content">
                    <div className="pd-mega-groups">
                    <MenuGroupList
                      groups={activeMenu === "services" ? servicesMenu : solutionsMenu}
                      href={activeMenu === "services" ? "/services/" : "/project-showcase/"}
                    />
                    </div>
                    <MegaPromo kind={activeMenu} />
                  </div>
                </div>
              )}
            </nav>
            <div className="pd_right" onMouseEnter={() => setActiveMenu(null)}>
              <Link href="/services/" className="pd_btn_cta pd_btn_ai">
                Talk to our AI
              </Link>
              <Link href="/about-us/" className="pd_btn_cta pd_btn_book">
                Book a call
              </Link>
              <button
                ref={trigger}
                type="button"
                id="pd_hamburger_icon"
                className="pd_mobile_toggle"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen(true)}
              >
                <span className="pd_bar pd_t" />
                <span className="pd_bar pd_m" />
                <span className="pd_bar pd_b" />
              </button>
            </div>
          </div>
        </header>
        <div
          ref={panel}
          id="mobile-menu"
          className={`pd_side_panel ${menuOpen ? "pd_open" : ""}`}
          role="dialog"
          aria-label="Navigation menu"
          aria-modal={menuOpen || undefined}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          data-lenis-prevent
        >
          <div className="pd_side_inner">
            <div className="pd_side_top">
              <div className="pd_logo">
                <Link href="/" onClick={close}>
                  <Image
                    src={branding.logo}
                    alt="Prodeveloper2 home"
                    width="1087"
                    height="356"
                  />
                </Link>
              </div>
              <button
                type="button"
                className="pd_side_close"
                aria-label="Close menu"
                onClick={close}
              >
                ×
              </button>
            </div>
            <nav className="pd_side_nav" aria-label="Mobile navigation">
              <ul className="pd-mobile-menu-list">
                {([
                  ["services", "Services", servicesMenu, "/services/"],
                  ["solutions", "Solutions", solutionsMenu, "/project-showcase/"],
                ] as const).map(([key, label, groups, href]) => (
                  <li key={key}>
                    <button
                      type="button"
                      className="pd-mobile-menu-trigger"
                      aria-expanded={expandedMobileMenu === key}
                      aria-controls={`mobile-${key}-groups`}
                      onClick={() => setExpandedMobileMenu(expandedMobileMenu === key ? null : key)}
                    >
                      {label}<ChevronIcon expanded={expandedMobileMenu === key} />
                    </button>
                    {expandedMobileMenu === key && (
                      <div id={`mobile-${key}-groups`} className="pd-mobile-menu-groups">
                        <MenuGroupList groups={groups} href={href} onNavigate={close} />
                      </div>
                    )}
                  </li>
                ))}
                {simpleLinks.map(([label, href]) => (
                  <li key={href + label}>
                    <Link href={href} onClick={close} aria-current={pathname.replace(/\/$/, "") === href.replace(/\/$/, "") ? "page" : undefined}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="pd-mobile-ctas">
              <Link
                href="/services/"
                onClick={close}
                className="pd-mobile-cta pd-mobile-cta-secondary"
              >
                Talk to our AI
              </Link>
              <Link href="/about-us/" onClick={close} className="pd-mobile-cta pd-mobile-cta-primary">
                Book a call
              </Link>
            </div>
          </div>
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation overlay"
          className={`pd_overlay ${menuOpen ? "open" : ""}`}
          onClick={close}
        />
      </div>
      <nav
        ref={dock}
        id="bottom-mobile-menu"
        aria-label="Quick navigation"
        className="fixed bottom-0 left-0 w-full bg-brand-dark border-t border-white/5 lg:hidden z-9999 will-change-transform"
      >
        <div className="relative z-10 flex items-center justify-between py-5 px-4">
          {[
            ["Home", "/", "home"],
            ["Projects", "/project-showcase/", "grid"],
            ["Feedback", "/client-feedback/", "message-square"],
          ].map(([label, href, icon]) => (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center gap-1.5 text-white/60 hover:text-brand-green transition-all"
            >
              <NavigationIcon name={icon} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {label}
              </span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex-1 flex flex-col items-center gap-1.5 text-white/60 hover:text-brand-green transition-all outline-none"
          >
            <NavigationIcon name="bars" />
            <span className="text-[10px] font-black uppercase tracking-widest">
              Menu
            </span>
          </button>
        </div>
        <div className="ios-mask-layer" />
      </nav>
    </>
  );
}
