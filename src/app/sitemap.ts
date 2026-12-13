import { MetadataRoute } from "next";
import { companyInfo } from "@/lib/company";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = companyInfo.url;
  const lastModified = new Date("2026-12-14T00:00:00Z");

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/what-we-do`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/industries`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/portfolio/moad-audit`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/products`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/insights/articles`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/insights/case-studies`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/studio`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
