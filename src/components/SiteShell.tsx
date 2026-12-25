import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { BrandLockup } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useCompare } from "@/lib/store";
import type { Solution } from "@/lib/solutions";
import { pressScale, springSnappy } from "@/lib/motion";
import { SITE_CONTACT_EMAIL, SITE_X_HANDLE, SITE_X_URL } from "@/lib/seo";

export function SiteShell({
  children,
  flush = false,
}: {
  children: ReactNode;
  flush?: boolean;
}) {
  const { list } = useCompare();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [elevated, setElevated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setElevated(y > 8);
  });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const nav = [
    { to: "/", label: "Discover", exact: true },
    { to: "/explore", label: "Explore", exact: false },
    { to: "/latest", label: "Latest", exact: false },
    { to: "/learn", label: "Learn", exact: false },
    { to: "/news", label: "News", exact: false },
    { to: "/deals", label: "Deals", exact: false },
    {
      to: "/compare",
      label: list.length ? `Compare (${list.length})` : "Compare",
      exact: false,
    },
    { to: "/library", label: "Library", exact: false },
  ] as const;

  return (
    <div className="min-h-screen atmosphere text-foreground">
      <header className="sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
        <div
          className={`mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-apple md:px-5 ${
            elevated || menuOpen ? "glass-nav" : "bg-transparent"
          }`}
        >
          <Link
            to="/"
            className="transition-apple hover:opacity-70"
            onClick={() => setMenuOpen(false)}
            aria-label="AI Discov home"
          >
            <BrandLockup />
          </Link>

          <nav className="hidden items-center justify-end gap-x-5 text-[0.8125rem] text-muted-foreground md:flex">
            {nav.map((n) => {
              const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`relative py-1 transition-apple hover:text-foreground ${
                    active ? "font-medium text-foreground" : ""
                  }`}
                >
                  {n.label}
                  {active && !reduce && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-signal"
                      transition={springSnappy}
                    />
                  )}
                  {active && reduce && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px bg-signal" />
                  )}
                </Link>
              );
            })}
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-apple hover:bg-fill"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-nav"
              key="mobile-nav"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={springSnappy}
              className="glass-nav mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl px-2 py-2 md:hidden"
            >
              <nav className="flex flex-col">
                {nav.map((n) => {
                  const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
                  return (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-2xl px-4 py-3 text-[0.9375rem] transition-apple ${
                        active
                          ? "bg-fill font-medium text-foreground"
                          : "text-muted-foreground hover:bg-fill/60 hover:text-foreground"
                      }`}
                    >
                      {n.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main className={flush ? "" : "mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14"}>
        {children}
      </main>

      <footer className="mt-4 border-t hairline">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-[0.75rem] leading-relaxed text-muted-foreground md:flex-row md:items-start md:justify-between md:px-8">
          <p className="max-w-md">
            Clarity over noise. Unverified information is marked “To verify”. Sponsored content is
            never mixed into recommendations.
          </p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Contact and legal">
            <a
              href={`mailto:${SITE_CONTACT_EMAIL}`}
              className="transition-apple hover:text-foreground"
            >
              {SITE_CONTACT_EMAIL}
            </a>
            <a
              href={SITE_X_URL}
              target="_blank"
              rel="noopener noreferrer me"
              className="inline-flex items-center gap-1.5 transition-apple hover:text-foreground"
              aria-label={`X ${SITE_X_HANDLE}`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-3.5 shrink-0 fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              {SITE_X_HANDLE}
            </a>
            <Link to="/learn" className="transition-apple hover:text-foreground">
              Learning Hub
            </Link>
            <Link to="/legal" className="transition-apple hover:text-foreground">
              Legal
            </Link>
            <Link
              to="/legal/$slug"
              params={{ slug: "terms" }}
              className="transition-apple hover:text-foreground"
            >
              Terms
            </Link>
            <Link
              to="/legal/$slug"
              params={{ slug: "privacy" }}
              className="transition-apple hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              to="/legal/$slug"
              params={{ slug: "cookies" }}
              className="transition-apple hover:text-foreground"
            >
              Cookies
            </Link>
            <Link
              to="/legal/$slug"
              params={{ slug: "acceptable-use" }}
              className="transition-apple hover:text-foreground"
            >
              Acceptable use
            </Link>
            <Link
              to="/legal/$slug"
              params={{ slug: "disclaimer" }}
              className="transition-apple hover:text-foreground"
            >
              Disclaimer
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export function SolutionCard({
  s,
  children,
  lite = false,
}: {
  s: Solution;
  children?: ReactNode;
  /** Skip hover motion (safer for long lists / mobile). */
  lite?: boolean;
}) {
  const { has, toggle } = useCompare();
  const reduce = useReducedMotion();
  const motionProps = lite || reduce ? {} : pressScale;

  return (
    <motion.article
      {...motionProps}
      className="glass flex h-full flex-col rounded-3xl p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {s.logoUrl ? (
            <img
              src={s.logoUrl}
              alt={`${s.name} logo`}
              className="mt-0.5 h-9 w-9 shrink-0 rounded-xl object-cover"
              loading="lazy"
            />
          ) : null}
          <div className="min-w-0">
            <Link
              to="/tools/$slug"
              params={{ slug: s.slug }}
              className="type-title text-[1.25rem] text-foreground transition-apple hover:text-primary"
            >
              {s.name}
            </Link>
            <p className="mt-1 text-[0.8125rem] text-muted-foreground">
              {s.publisher} · {s.type}
            </p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-fill px-2.5 py-1 text-[0.7rem] text-muted-foreground">
          {s.pricingModel}
        </span>
      </div>

      <p className="type-body mt-4 text-[0.9375rem] text-foreground/85">{s.summary}</p>
      {children}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {s.sources.length === 0 ? (
          <span className="rounded-full bg-fill px-2 py-0.5 text-[0.65rem] text-muted-foreground">
            Sources: To verify
          </span>
        ) : (
          [...new Set(s.sources.map((src) => src.reliabilityLevel))]
            .sort()
            .map((level) => (
              <span
                key={level}
                className="rounded-full bg-fill px-2 py-0.5 text-[0.65rem] text-muted-foreground"
                title="Source reliability"
              >
                Evidence {level}
              </span>
            ))
        )}
        {s.apiAvailable === null ? (
          <span className="rounded-full bg-fill px-2 py-0.5 text-[0.65rem] text-muted-foreground">
            API: Not disclosed
          </span>
        ) : null}
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t hairline pt-5 text-[0.75rem] text-muted-foreground">
        <span>
          <span className={s.status === "Verified" ? "text-primary" : undefined}>
            {s.status === "Verified" ? "Verified" : "To verify"}
          </span>{" "}
          · {s.verifiedAt}
        </span>
        <button
          type="button"
          onClick={() => toggle(s.slug)}
          className="text-primary transition-apple hover:opacity-70"
        >
          {has(s.slug) ? "Remove" : "Compare"}
        </button>
      </div>
    </motion.article>
  );
}
