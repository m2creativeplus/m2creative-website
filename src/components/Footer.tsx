import Link from "next/link";
import M2Logo from "@/components/M2Logo";

const exploreLinks = [
  { label: "What We Do", href: "/what-we-do" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const infoLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <M2Logo width={100} className="brightness-0 invert mb-6" />
            <p className="text-sm leading-7 text-white/45 max-w-sm">
              Strategy, technology, intelligence and creative solutions for organizations building what comes next.
            </p>
            <a
              href="mailto:consulting@m2creativeconsultancy.com"
              className="mt-6 inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#b78327] hover:text-white transition-colors"
            >
              consulting@m2creativeconsultancy.com
            </a>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/30 mb-6">Explore</p>
            <div className="flex flex-col gap-3">
              {exploreLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Information */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/30 mb-6">Information</p>
            <div className="flex flex-col gap-3">
              {infoLinks.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-[10px] font-mono text-white/25">
            © {new Date().getFullYear()} M2 Creative & Consulting. All rights reserved.
          </p>
          <p className="text-[10px] font-mono text-white/25">
            m2creativeconsultancy.com
          </p>
        </div>
      </div>
    </footer>
  );
}
