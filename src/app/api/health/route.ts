import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { companyInfo } from "@/lib/company";
import { coreStaticRoutes, routeGroups, specialPages } from "@/lib/routes";
import { editorialArticles } from "@/lib/editorial";
import { isSanityConfigured } from "@/sanity/env";

export async function GET() {
  const session = await getServerSession(authOptions);

  // Public health endpoint exposes only liveness status.
  if (!session) {
    return NextResponse.json(
      {
        ok: true,
        service: companyInfo.name,
        status: "healthy",
        timestamp: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const groupRoutes = Object.values(routeGroups).reduce(
    (sum, g) => sum + 1 + g.children.length,
    0
  );

  return NextResponse.json(
    {
      ok: true,
      service: companyInfo.name,
      orgId: companyInfo.orgId,
      projectId: companyInfo.projectId,
      standard: companyInfo.standard,
      timestamp: new Date().toISOString(),
      runtime: {
        node: process.version,
        uptimeSeconds: Math.round(process.uptime()),
      },
      routes: {
        staticRoutes: coreStaticRoutes.length,
        dynamicGroupRoutes: groupRoutes,
        specialRoutes: Object.keys(specialPages).length,
        articleRoutes: editorialArticles.length,
      },
      integrations: {
        sanityConfigured: isSanityConfigured,
        n8nWebhookConfigured: Boolean(process.env.N8N_CONTACT_WEBHOOK_URL),
        wpFormConfigured: Boolean(process.env.NEXT_PUBLIC_WP_CF7_FORM_ID),
        nextAuthConfigured: Boolean(process.env.NEXTAUTH_SECRET && process.env.ADMIN_PASSWORD),
      },
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
