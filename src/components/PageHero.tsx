import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  body?: string;
  breadcrumbs?: ({ label: string; href?: string })[];
  cta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  size?: "lg" | "md" | "sm";
}

export default function PageHero({ eyebrow, title, subtitle, body, breadcrumbs, cta, secondaryCta, size = "md" }: PageHeroProps) {
  const titleSize =
    size === "lg"
      ? "text-5xl sm:text-6xl lg:text-[5rem]"
      : size === "md"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : "text-3xl sm:text-4xl lg:text-5xl";

  return (
    <section className="border-b border-white/10 bg-[#09090b] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="max-w-[1440px] mx-auto max-w-4xl">
        {breadcrumbs && (
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#b78327] font-medium tracking-wide">
            {breadcrumbs.map((bc, idx) => (
              <div key={idx} className="flex items-center gap-2">
                {idx > 0 && <span className="text-white/40">/</span>}
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-white transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-white/60">{bc.label}</span>
                )}
              </div>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b78327]">
            <span className="h-2 w-2 rounded-full bg-[#b78327]" />
            {eyebrow}
          </p>
        )}
        <h1 className={`font-semibold leading-[0.97] tracking-[-0.04em] text-white ${titleSize}`}>
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-xl leading-8 text-white/80">
            {subtitle}
          </p>
        )}
        {body && (
          <p className="mt-8 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">
            {body}
          </p>
        )}
        {(cta || secondaryCta) && (
          <div className="mt-10 flex flex-wrap gap-3">
            {cta && (
              <Link
                href={cta.href}
                className="inline-flex items-center gap-2 bg-[#b78327] px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-[#09090b] hover:bg-[#e2b65d] transition-colors"
              >
                {cta.label} <ArrowUpRight size={15} />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-sm font-semibold text-white/70 hover:border-white/50 hover:text-white transition-colors"
              >
                {secondaryCta.label} <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// Shared interior page layout wrapper
export function InteriorPage({ children }: { children: React.ReactNode }) {
  return (
    <MainLayout>
      <div className="bg-[#09090b] text-[#fafafa] min-h-screen">{children}</div>
    </MainLayout>
  );
}
