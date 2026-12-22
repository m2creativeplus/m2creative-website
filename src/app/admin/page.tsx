import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import { authOptions } from "@/lib/auth";
import { companyInfo } from "@/lib/company";
import { coreStaticRoutes, routeGroups, specialPages } from "@/lib/routes";
import { editorialArticles } from "@/lib/editorial";
import { isSanityConfigured } from "@/sanity/env";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }

  const groupRouteCount = Object.values(routeGroups).reduce(
    (sum, g) => sum + 1 + g.children.length,
    0
  );

  return (
    <MainLayout>
      <div className="min-h-screen bg-[#09090b] text-white px-6 py-16 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="border-b border-white/10 pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#C9A84C] mb-2">
                {companyInfo.orgId} {"//"} {companyInfo.standard}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                M2 Web Platform Operations Console
              </h1>
            </div>
            <Link
              href="/api/health"
              className="inline-flex items-center px-4 py-2 border border-[#C9A84C]/40 bg-[#C9A84C]/10 text-xs font-mono uppercase tracking-[0.16em] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#09090b] transition-colors"
            >
              Inspect /api/health JSON
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            <div className="bg-[#141417] border border-white/10 p-6">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">
                Core Static Routes
              </p>
              <p className="text-3xl font-bold text-[#C9A84C]">{coreStaticRoutes.length}</p>
            </div>
            <div className="bg-[#141417] border border-white/10 p-6">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">
                Sector & Practice Routes
              </p>
              <p className="text-3xl font-bold text-white">{groupRouteCount}</p>
            </div>
            <div className="bg-[#141417] border border-white/10 p-6">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">
                Governance & Articles
              </p>
              <p className="text-3xl font-bold text-white">
                {Object.keys(specialPages).length + editorialArticles.length}
              </p>
            </div>
            <div className="bg-[#141417] border border-white/10 p-6">
              <p className="text-[10px] font-mono uppercase tracking-widest text-white/45 mb-2">
                Sanity Headless CMS
              </p>
              <p className={`text-lg font-mono font-bold ${isSanityConfigured ? "text-emerald-400" : "text-amber-400"}`}>
                {isSanityConfigured ? "Configured" : "Not Configured"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141417] p-7 border border-white/10 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">Directory & Search</h2>
                <p className="text-sm text-white/60 mb-6 leading-relaxed">
                  Browse all indexed services, institutional dossiers, products, and articles with live pagination.
                </p>
              </div>
              <Link
                href="/search"
                className="inline-flex justify-center bg-[#C9A84C] text-[#09090b] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-[0.16em] hover:bg-[#e2b65d] transition-colors"
              >
                Open Search Directory
              </Link>
            </div>

            <div className="bg-[#141417] p-7 border border-white/10 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">Editorial & Case Studies</h2>
                <p className="text-sm text-white/60 mb-6 leading-relaxed">
                  Inspect published M2 research briefings, institutional transformations, and portfolio artifacts.
                </p>
              </div>
              <Link
                href="/insights/articles"
                className="inline-flex justify-center border border-white/20 text-white px-4 py-2.5 text-xs font-mono uppercase tracking-[0.16em] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
              >
                Open Articles Index
              </Link>
            </div>

            <div className="bg-[#141417] p-7 border border-white/10 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">Sanity Studio & Sitemap</h2>
                <p className="text-sm text-white/60 mb-6 leading-relaxed">
                  Verify the XML sitemap output or launch Sanity Studio when project credentials are active.
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/sitemap.xml"
                  className="flex-1 inline-flex justify-center border border-white/20 text-white px-3 py-2.5 text-xs font-mono uppercase tracking-[0.12em] hover:border-[#C9A84C] transition-colors"
                >
                  Sitemap XML
                </Link>
                <Link
                  href="/cms"
                  className="flex-1 inline-flex justify-center border border-white/20 text-white/75 px-3 py-2.5 text-xs font-mono uppercase tracking-[0.12em] hover:border-[#C9A84C] transition-colors"
                >
                  CMS Studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
