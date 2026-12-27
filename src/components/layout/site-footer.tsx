
import Link from "next/link";
import { Activity, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Diagnostic services" },
  { href: "/tests", label: "Test directory" },
  { href: "/packages", label: "Health packages" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/team", label: "Our team" },
  { href: "/resources", label: "Health resources" },
  { href: "/patient-information", label: "Patient information" },
  { href: "/contact", label: "Contact" }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-[1.2fr_.8fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00b8a9] text-[#062333]">
              <Activity size={23} />
            </span>

            <span>
              <strong className="block text-lg text-[var(--foreground)]">NexaLab</strong>
              <small className="text-[9px] font-bold tracking-[.22em] text-[var(--muted)]">DIAGNOSTICS</small>
            </span>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--muted)]">
            Precision in every test. Clarity behind every result.
            A connected diagnostic experience designed around patient confidence.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[var(--foreground)]">Explore</h3>

          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  className="text-xs leading-5 text-[var(--muted)] transition hover:text-[var(--aqua)]"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-[var(--foreground)]">Contact information</h3>

          <div className="mt-5 space-y-4 text-sm text-[var(--muted)]">
            <p className="flex items-center gap-3">
              <MapPin size={17} className="shrink-0 text-[var(--aqua)]" />
              Official address to be configured
            </p>

            <p className="flex items-center gap-3">
              <Phone size={17} className="shrink-0 text-[var(--aqua)]" />
              Official phone to be configured
            </p>

            <p className="flex items-center gap-3">
              <Mail size={17} className="shrink-0 text-[var(--aqua)]" />
              Official email to be configured
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[var(--aqua)]"
          >
            Contact our team <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--border)]">
        <div className="container-wide flex flex-col justify-between gap-3 py-5 text-xs text-[var(--muted)] sm:flex-row">
          <span>© {new Date().getFullYear()} NexaLab Diagnostics.</span>
          <span>Precision · Science · Patient confidence</span>
        </div>
      </div>
    </footer>
  );
}
