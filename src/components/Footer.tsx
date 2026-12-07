import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const footerColumns = [
  {
    title: "Our Services",
    links: [
      { label: "WordPress Website Development", href: "/services/wordpress-website-development/" },
      { label: "Shopify Website Development", href: "/services/shopify-website-development/" },
      { label: "Webflow Website Development", href: "/services/webflow-website-development/" },
      { label: "Wix Website Development", href: "/services/wix-website-development/" },
      { label: "Full Stack Web Application Development (Next.js)", href: "/services/full-stack-web-application-development-next-js/" },
    ],
  },
  {
    title: "Project Showcase",
    links: [
      { label: "Ecommerce", href: "/project-showcase/?filters=industry-type:ecommerce" },
      { label: "Agency & Business", href: "/project-showcase/?filters=industry-type:agency" },
      { label: "Real Estate", href: "/project-showcase/?filters=industry-type:real-state" },
      { label: "Hotel & Restaurant", href: "/project-showcase/?filters=industry-type:hotel-%26-restaurant" },
      { label: "Speed Optimization", href: "/project-showcase/?filters=functionality:speed-optimization" },
    ],
  },
  {
    title: "Demo Showcase",
    links: [
      { label: "Ecommerce", href: "/demo-showcase/?filters=industry-type:ecommerce" },
      { label: "Business", href: "/demo-showcase/?filters=industry-type:business,agency" },
      { label: "Real Estate", href: "/demo-showcase/?filters=industry-type:real-state" },
      { label: "Rental", href: "/demo-showcase/?filters=industry-type:rental" },
      { label: "Speed Optimization", href: "/demo-showcase/?filters=functionality:speed-optimization" },
    ],
  },
];

export default async function SiteFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="relative isolate overflow-hidden bg-brand-dark text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-green/15 blur-[130px]" />
        <div className="absolute -bottom-40 right-0 h-[36rem] w-[36rem] rounded-full bg-black/30 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={
            {
              backgroundImage:
                "linear-gradient(rgb(var(--rgb-white) / 0.4) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--rgb-white) / 0.4) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            } as CSSProperties
          }
        />
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-24">
        <section className="relative mb-16 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-brand-green/20 via-brand-dark to-brand-green/10 p-7 shadow-2xl shadow-black/15 sm:p-10 lg:mb-24 lg:rounded-[2.5rem] lg:px-14 lg:py-12">
          <div className="pointer-events-none absolute -right-12 -top-28 h-72 w-72 rounded-full bg-brand-green/20 blur-[90px]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden select-none whitespace-nowrap text-center text-[clamp(2.25rem,12vw,11rem)] font-black uppercase leading-none tracking-[-0.075em] text-white/[0.045]">
            Pro Developer
          </span>
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-2 text-xs font-bold text-white">
                <span className="h-2 w-2 rounded-full bg-brand-green shadow-[0_0_12px_var(--brand-green)]" />
                Project Inquiries
              </span>
              <h2 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let&apos;s Build <span className="text-brand-green">Excellence.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Ready to scale your digital presence? Choose your preferred way to start our professional partnership.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:justify-end">
              <Link
                href="/project-showcase/"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand-green px-7 py-4 text-sm font-bold text-brand-dark shadow-lg shadow-brand-green/20 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Project Showcase
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link
                href="/client-feedback"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:border-brand-green/60 hover:bg-white/10"
              >
                Client Feedback
              </Link>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-0">
          <div className="pb-2 lg:pr-12">
            <Link href="/" className="inline-block transition-transform hover:scale-[1.03]">
              <Image
                width={1087}
                height={356}
                src="/assets/home/ProDeveloper-Photoroom-Photoroom-c922420e.png"
                alt="Pro Developer"
                className="footer-white-logo h-10 w-auto object-contain"
                loading="lazy"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              A full-stack developer crafting fast, secure, and scalable digital experiences for modern businesses.
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-white/10 lg:px-7"
            >
              <h3 className="mb-6 flex items-center gap-2.5 text-xs font-black uppercase tracking-[0.16em] text-white">
                <span className="h-2 w-2 rounded-full bg-brand-green shadow-[0_0_10px_var(--brand-green)]" />
                {column.title}
              </h3>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-brand-green"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/45">
            © {currentYear} Nizam Uddin · Crafted with Passion · All Rights Reserved
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/55">
            <Link href="/privacy-policy" className="transition hover:text-brand-green">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="transition hover:text-brand-green">Terms &amp; Conditions</Link>
            <a
              href="#top"
              className="inline-flex items-center gap-2 transition hover:text-brand-green"
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
