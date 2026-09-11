import PageHero from "@/components/PageHero";
import Image from "next/image";
import { ArrowRight, Award, Briefcase, Globe } from "lucide-react";
import Link from "next/link";

export default function LeadershipPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Leadership"
        subtitle="The experience and vision behind M2 Creative & Consulting."
        breadcrumbs={[{ label: "About M2", href: "/about/m2" }, { label: "Leadership" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/images/mahmoud-formal.jpg"
                alt="Mahmoud Mohamed Awaleh - Founder & Principal Consultant"
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Stats Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-neutral-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-neutral-900 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-[#b78327]" />
                </div>
                <div>
                  <div className="font-bold text-neutral-900 text-xl">15+ Years</div>
                  <div className="text-sm text-neutral-500 font-medium tracking-wide uppercase">Experience</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
                Mahmoud Awaleh
              </h2>
              <p className="text-[#b78327] font-semibold tracking-wide uppercase text-sm">
                Founder & Principal Consultant
              </p>
              
              <div className="space-y-6 text-neutral-600 leading-relaxed text-lg pt-4">
                <p>
                  As a seasoned communication and creative professional with over 15 years of experience in strategic design, marketing, and institutional public relations, Mahmoud established M2 Creative & Consulting to bridge the gap between high-level strategy and practical, creative execution.
                </p>
                <p>
                  Before founding M2, Mahmoud built a successful career spanning both the private and public sectors. Notably serving as PR & Communications Director at the Somaliland Civil Service Commission, he led transformative digital and branding initiatives for critical government infrastructure.
                </p>
                <p>
                  Having delivered over 200 successful projects for institutions ranging from Electoral Commissions to international trade organizations, Mahmoud brings a rare combination of creative vision, strategic management, and deep institutional understanding to every M2 engagement.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-neutral-100">
              <div className="flex flex-col space-y-3">
                <Briefcase className="w-6 h-6 text-[#b78327]" />
                <div className="font-bold text-neutral-900">200+</div>
                <div className="text-sm text-neutral-500">Major Projects Delivered</div>
              </div>
              <div className="flex flex-col space-y-3">
                <Globe className="w-6 h-6 text-[#b78327]" />
                <div className="font-bold text-neutral-900">98%</div>
                <div className="text-sm text-neutral-500">Client Satisfaction</div>
              </div>
            </div>

            <div className="pt-6 flex gap-4">
               <Link 
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-sm text-white bg-neutral-900 hover:bg-neutral-800 transition-colors"
              >
                Talk to Mahmoud
              </Link>
              <Link 
                href="/insights/case-studies"
                className="inline-flex items-center justify-center px-6 py-3 border border-neutral-300 text-base font-medium rounded-sm text-neutral-900 bg-white hover:bg-neutral-50 transition-colors"
              >
                View Case Studies
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
