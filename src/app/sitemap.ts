import { MetadataRoute } from "next";
import { companyInfo } from "@/lib/company";
import { editorialArticles } from "@/lib/editorial";
import { coreStaticRoutes, routeGroups, specialPages } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyInfo.url;
  const lastModified = new Date("2026-12-20T00:00:00Z");

  const entries = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const route of coreStaticRoutes) {
    const url = `${baseUrl}${route.path}`;
    entries.set(url, {
      url,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const [group, config] of Object.entries(routeGroups)) {
    const groupUrl = `${baseUrl}/${group}`;
    if (!entries.has(groupUrl)) {
      entries.set(groupUrl, {
        url: groupUrl,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
    for (const child of config.children) {
      const childUrl = `${baseUrl}/${group}/${child}`;
      if (!entries.has(childUrl)) {
        entries.set(childUrl, {
          url: childUrl,
          lastModified,
          changeFrequency: "monthly",
          priority: 0.65,
        });
      }
    }
  }

  for (const slug of Object.keys(specialPages)) {
    const specialUrl = `${baseUrl}/${slug}`;
    entries.set(specialUrl, {
      url: specialUrl,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  for (const article of editorialArticles) {
    const articleUrl = `${baseUrl}/insights/articles/${article.slug}`;
    entries.set(articleUrl, {
      url: articleUrl,
      lastModified: new Date(article.date),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return Array.from(entries.values());
}
