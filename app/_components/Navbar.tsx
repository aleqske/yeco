"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/stories", label: "Stories" },
  { href: "/events", label: "Events" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const onHome = pathname === "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !onHome
          ? "bg-cream-50/85 dark:bg-ink-900/85 backdrop-blur-lg shadow-[0_1px_0_0_rgba(11,26,19,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="YECO Foundation home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-200"
                      : "text-ink-700 dark:text-cream-50/70 hover:bg-brand-100/70 hover:text-brand-800 dark:hover:text-brand-200"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/volunteer"
            className="rounded-full border border-brand-700/15 dark:border-brand-300/25 px-5 py-2.5 text-sm font-semibold text-brand-800 dark:text-brand-200 transition-colors hover:bg-brand-50 dark:hover:bg-brand-900/30"
          >
            Volunteer
          </Link>
          <Link
            href="/donate"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-[0_10px_25px_-10px_rgba(15,107,52,0.7)] transition-all hover:bg-brand-800 hover:shadow-[0_15px_35px_-10px_rgba(15,107,52,0.8)]"
          >
            Donate
            <svg
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 6h6m0 0L6.5 3.5M9 6L6.5 8.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink-900/10 dark:border-cream-50/10 bg-cream-50 dark:bg-ink-900 lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-ink-900/5 dark:border-cream-50/5 bg-cream-50 dark:bg-ink-900 transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-5">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                    active
                      ? "bg-brand-100 dark:bg-brand-900/50 text-brand-800 dark:text-brand-200"
                      : "text-ink-800 dark:text-cream-50/90 hover:bg-brand-50 dark:hover:bg-brand-900/30"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-3 grid grid-cols-2 gap-3">
            <Link
              href="/volunteer"
              className="rounded-full border border-brand-700/20 dark:border-brand-300/30 px-4 py-3 text-center text-sm font-semibold text-brand-800 dark:text-brand-200"
            >
              Volunteer
            </Link>
            <Link
              href="/donate"
              className="rounded-full bg-brand-700 px-4 py-3 text-center text-sm font-semibold text-cream-50"
            >
              Donate
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
