import Link from "next/link";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

const COLUMNS = [
  {
    title: "What we do",
    links: [
      { label: "Education & mentorship", href: "/programs" },
      { label: "Mental wellness", href: "/programs" },
      { label: "Volunteering", href: "/programs" },
      { label: "Environment", href: "/programs" },
      { label: "Equity & GBV prevention", href: "/programs" },
      { label: "Disability inclusion", href: "/programs" },
    ],
  },
  {
    title: "Get involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Events", href: "/events" },
      { label: "Email us", href: "mailto:hello@yeco.or.ke" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our story", href: "/about" },
      { label: "Impact", href: "/impact" },
      { label: "Stories", href: "/stories" },
      { label: "Contact", href: "mailto:hello@yeco.or.ke" },
    ],
  },
];

const SOCIALS: { label: string; href: string; icon: React.ReactNode }[] = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <path
        d="M5 3h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5-1a1 1 0 1 0 0 .001V6z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <path
        d="M3 3l6.5 8.5L3 17h2.5l5-5.5L14.5 17H17l-7-9 6.5-5h-2.5L9.5 7.5 5.5 3z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <path
        d="M4 4h3v3H4V4zm0 5h3v9H4V9zm5 0h3v1.5c.5-1 1.5-1.7 3-1.7 2.5 0 3 1.7 3 4V18h-3v-4.5c0-1 0-2-1.5-2s-1.5 1-1.5 2V18H9V9z"
        fill="currentColor"
      />
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <path
        d="M3 6.5C3 5 4 4 5.5 4h9C16 4 17 5 17 6.5v7c0 1.5-1 2.5-2.5 2.5h-9C4 16 3 15 3 13.5v-7zM8.5 7v6l5-3-5-3z"
        fill="currentColor"
      />
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-ink-900 text-cream-50">
      <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_2fr] lg:gap-20">
          <div>
            <Logo className="[&_span:first-child]:text-cream-50 [&_span:last-child]:text-cream-50/60" />
            <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent-400">
              Educate <span className="text-cream-50/40">·</span> Empower{" "}
              <span className="text-cream-50/40">·</span> Elevate
            </p>
            <p className="mt-6 max-w-md text-base leading-7 text-cream-50/75">
              Youth Empowerment in Community Organisation. A Nairobi-based
              Public Benefit Organisation working in education, mental
              wellness, volunteering, environment, gender equity, and
              disability inclusion. Newly constituted, 2026.
            </p>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-50/60">
                Field notes, monthly
              </p>
              <div className="mt-4 max-w-md">
                <Newsletter />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-cream-50/60">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-cream-50/85 transition-colors hover:text-cream-50"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-cream-50/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-cream-50/60">
            © {new Date().getFullYear()} Youth Empowerment in Community
            Organisation · PBO, Kenya · Nairobi ·
            hello@yeco.or.ke
          </p>
          <ul className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-50/15 text-cream-50/80 transition-colors hover:border-accent-400 hover:text-accent-400"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {s.icon}
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
