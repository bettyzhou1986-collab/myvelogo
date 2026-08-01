import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

type NavItem = { label: string; to: string };

export const pageLinks: NavItem[] = [
  { label: "Sourcing Agent", to: "/china-sourcing-agent" },
  { label: "Project Management", to: "/manufacturing-project-management" },
  { label: "Factory Inspection", to: "/factory-inspection" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Blog", to: "/blog" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      e.preventDefault();
      navigate({ to: "/", hash: "contact" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 shadow-sm backdrop-blur-sm" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="text-lg font-semibold tracking-tight text-navy">
          MyVeloGo
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            to="/"
            className="text-sm font-medium text-slate transition-colors hover:text-navy"
          >
            Home
          </Link>
          {pageLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-slate transition-colors hover:text-navy"
              activeProps={{ className: "text-sm font-medium text-navy" }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/#contact"
            onClick={goToContact}
            className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-light"
          >
            Get in Touch
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-white px-6 py-4 lg:hidden">
          <nav className="flex flex-col gap-4">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate transition-colors hover:text-navy"
            >
              Home
            </Link>
            {pageLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate transition-colors hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/#contact"
              onClick={goToContact}
              className="rounded-md bg-navy px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-navy-light"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <Link to="/" className="text-lg font-semibold tracking-tight text-navy">
              MyVeloGo
            </Link>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate">
              Independent Mechanical & Project Management Consultant in Zhejiang,
              China.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {pageLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-slate transition-colors hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-8 text-center text-sm text-slate">
          © {new Date().getFullYear()} MyVeloGo. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-off-white pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(var(--color-navy) 1px, transparent 1px), linear-gradient(90deg, var(--color-navy) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate">
              {eyebrow}
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate">
              {intro}
            </p>
          </div>
        </section>
        {children}
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="bg-navy py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Need boots on the ground in Zhejiang this week?
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/70">
            Tell me about your project and your biggest bottleneck. I respond
            within 24 hours with a clear plan for next steps.
          </p>
        </div>
        <Link
          to="/"
          hash="contact"
          className="shrink-0 rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
        >
          Request Free Consultation
        </Link>
      </div>
    </section>
  );
}

export function FeatureList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-lg border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
        >
          <h3 className="text-xl font-semibold tracking-tight text-navy">
            {item.title}
          </h3>
          <p className="mt-3 leading-relaxed text-slate">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function Section({
  title,
  lead,
  children,
  tone = "white",
}: {
  title: string;
  lead?: string;
  children: ReactNode;
  tone?: "white" | "muted";
}) {
  return (
    <section className={tone === "muted" ? "bg-off-white py-20" : "bg-white py-20"}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
          {title}
        </h2>
        {lead && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate">{lead}</p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
