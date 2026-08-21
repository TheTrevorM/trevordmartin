"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";
import { DownloadIcon, MenuIcon, CloseIcon } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-bg/85 backdrop-blur border-b border-border" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="font-mono text-sm text-text hover:text-accent transition-colors flex items-center gap-2"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-strong text-[11px]">
            {siteConfig.initials}
          </span>
          <span className="hidden sm:inline text-text-muted">/{siteConfig.role.toLowerCase().replace(/\s+/g, "-")}</span>
        </a>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7 font-mono text-[13px] text-text-muted shrink-0">
          {siteConfig.nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-text transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          {siteConfig.openToOpportunities ? (
            <span className="hidden lg:flex font-mono text-[11px] tracking-wide text-ok items-center gap-2 whitespace-nowrap">
              <span className="status-dot shrink-0" />
              OPEN TO OPPORTUNITIES
            </span>
          ) : null}
          <a
            href={siteConfig.resumeFile}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-[13px] font-mono text-text hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            Résumé
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-text p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <div className="md:hidden border-t border-border bg-bg">
          <nav className="mx-auto max-w-5xl px-6 py-4 flex flex-col gap-4 font-mono text-sm">
            {siteConfig.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-text-muted hover:text-text transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.resumeFile}
              className="text-accent inline-flex items-center gap-1.5"
              onClick={() => setOpen(false)}
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              Download résumé
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
