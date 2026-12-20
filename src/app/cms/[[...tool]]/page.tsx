"use client";

import Link from "next/link";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white flex items-center justify-center px-6">
        <div className="max-w-lg border border-white/15 bg-[#141417] p-8 sm:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] mb-2">
            M2 CMS // CONFIGURATION REQUIRED
          </p>
          <h1 className="text-2xl font-bold mb-4">Sanity Studio is Not Configured</h1>
          <p className="text-sm text-white/65 leading-relaxed mb-6">
            Set a valid <code className="font-mono text-[#C9A84C]">NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code className="font-mono text-[#C9A84C]">NEXT_PUBLIC_SANITY_DATASET</code> in your environment to activate embedded CMS editing. Static editorial data and local operations remain active.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin"
              className="px-5 py-2.5 bg-[#C9A84C] text-[#09090b] text-xs font-mono font-bold uppercase tracking-[0.16em]"
            >
              Return to Admin Console
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 border border-white/20 text-white text-xs font-mono uppercase tracking-[0.16em]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
