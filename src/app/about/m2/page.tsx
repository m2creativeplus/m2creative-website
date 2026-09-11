import PageHero from "@/components/PageHero";
import Image from "next/image";
import { ArrowRight, Users, Palette, Building, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function AboutM2Page() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="About M2"
        subtitle="Bridging the gap between high-level institutional strategy and practical, creative execution."
        breadcrumbs={[{ label: "About M2" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-neutral-900">
                The Origin of M2
              </h2>
              <p className="text-neutral-600 leading-relaxed text-lg">
                M2 Creative & Consulting was established to solve a specific problem in the institutional and government landscape: the disconnect between strategic intent and public execution. 
              </p>
              <p className="text-neutral-600 leading-relaxed text-lg">
                Often, organizations have clear mandates but struggle to communicate them effectively, build the necessary digital infrastructure, or establish a brand identity that commands respect and trust.
              </p>
              <p className="text-neutral-600 leading-relaxed text-lg">
                Our foundation is built on challenging the status quo of weak public services and ineffective communication. We don't just provide consulting; we build the tools, design the systems, and execute the strategies that allow institutions to serve their purpose effectively.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-100">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-neutral-100">
                  <Building className="w-6 h-6 text-[#b78327]" />
                </div>
                <div className="font-bold text-neutral-900 mb-1">Institutional Strategy</div>
                <div className="text-sm text-neutral-500">Aligning operations with core mandates.</div>
              </div>

              <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-100">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-neutral-100">
                  <Palette className="w-6 h-6 text-[#b78327]" />
                </div>
                <div className="font-bold text-neutral-900 mb-1">Creative Execution</div>
                <div className="text-sm text-neutral-500">Translating strategy into visual authority.</div>
              </div>
            </div>
            
            <div className="pt-6">
              <Link 
                href="/about/leadership"
                className="inline-flex items-center text-[#b78327] font-semibold hover:text-[#9e7122] transition-colors"
              >
                Meet our Leadership
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/m2_office_professionals.jpg"
                      alt="M2 Team in strategic session"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/mahmoud-working.jpg"
                      alt="Strategic planning"
                      fill
                      className="object-cover"
                    />
                  </div>
               </div>
               <div className="space-y-4 pt-12">
                  <div className="relative aspect-square rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/m2_saip_mockup.jpg"
                      alt="Digital transformation mockups"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-lg bg-neutral-900 p-8 flex flex-col justify-center">
                    <ShieldCheck className="w-12 h-12 text-[#b78327] mb-6" />
                    <h3 className="text-xl font-bold text-white mb-2">Our Commitment</h3>
                    <p className="text-neutral-400 text-sm">
                        Evidence-led. Clear language. Useful information. No fabricated claims. We build what comes next.
                    </p>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
