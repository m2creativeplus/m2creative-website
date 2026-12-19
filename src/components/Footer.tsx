import Link from "next/link";
import M2Logo from "@/components/M2Logo";
import { companyInfo } from "@/lib/company";

const exploreLinks = [
  { label: "What We Do", href: "/what-we-do" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const infoLinks = [
  { label: "Search", href: "/search" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <M2Logo width={100} className="brightness-0 invert mb-6" />
            <p className="text-sm leading-7 text-white/55 max-w-sm">
              Strategy, technology, intelligence and creative solutions for organizations building what comes next.
            </p>
            <a
              href={`mailto:${companyInfo.email}`}
              className="mt-6 inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A84C] hover:text-white transition-colors"
            >
              {companyInfo.email}
            </a>
            <p className="mt-3 text-[11px] font-mono text-white/35">
              {companyInfo.location} · {companyInfo.orgId} · {companyInfo.projectId}
            </p>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35 mb-6">Explore</p>
            <div className="flex flex-col gap-3">
              {exploreLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Information */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/35 mb-6">Information</p>
            <div className="flex flex-col gap-3">
              {infoLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar — M2-UDIS Attribution */}
        <div className="mt-16 pt-8 border-t border-white/8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <p className="text-[11px] font-mono text-white/45">
              {companyInfo.attribution}
            </p>
            <p className="text-[10px] font-mono text-white/30">
              © {year} {companyInfo.name}. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono text-white/35">
            <span>{companyInfo.creatorInitials} · {companyInfo.namespace}</span>
            <a
              href={companyInfo.url}
              className="hover:text-[#C9A84C] transition-colors"
            >
              {companyInfo.domain}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
