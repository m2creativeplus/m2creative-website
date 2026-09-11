import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Creative & Brand | M2 Creative & Consulting",
};

const capabilities = [
  "Brand strategy", "Visual identity", "Digital design", "UX/UI",
  "Communication systems", "Presentation design", "Information visualization",
  "Creative direction", "Digital experiences",
];

export default function CreativeBrandPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Creative & Brand"
        title="Make complex ideas clear, credible and memorable."
        body="Creative work is most effective when it serves a purpose. M2 combines strategy and creative thinking to develop identities, communication systems, digital experiences and visual solutions that help organizations communicate clearly."
        cta={{ label: "Discuss a creative project", href: "/contact" }}
      />
      <div className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28 grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Capabilities</h2>
          <ul className="space-y-3">
            {capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b78327]" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-white/10 p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Strategy first. Design with purpose.</h2>
          <p className="text-sm leading-7 text-white/55">
            We begin with the message, audience and objective before deciding how something should look. Creative decisions follow strategic clarity.
          </p>
        </div>
      </div>
    </InteriorPage>
  );
}
