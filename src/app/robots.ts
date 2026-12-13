import { MetadataRoute } from "next";
import { companyInfo } from "@/lib/company";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/cms/", "/login/", "/_next/"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/cms/", "/login/"],
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/cms/", "/login/"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/cms/", "/login/"],
      },
    ],
    sitemap: `${companyInfo.url}/sitemap.xml`,
    host: companyInfo.url,
  };
}
