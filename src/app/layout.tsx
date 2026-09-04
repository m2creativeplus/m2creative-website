import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { companyInfo } from "@/lib/company";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-heading" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(companyInfo.url),
  title: "M2 Creative & Consulting | Strategy, Research & Project Development",
  description: companyInfo.description,
  keywords: "M2 Creative & Consulting, Somaliland, strategy, project development, research, GovTech, institutional architecture",
  icons: {
    icon: [
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "M2 Creative & Consulting",
    description: companyInfo.tagline,
    type: "website",
    locale: "en_US",
    url: companyInfo.url,
    siteName: companyInfo.name,
    images: [
      {
        url: "/assets/brand/m2_linkedin_gold_premium_1768684564552.png",
        width: 1200,
        height: 630,
        alt: "M2 Creative Premium Banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M2 Creative & Consulting",
    description: companyInfo.tagline,
    images: ["/assets/brand/m2_twitter_gold_premium_1768685555828.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${companyInfo.url}/#organization`,
      "name": companyInfo.name,
      "url": companyInfo.url,
      "logo": `${companyInfo.url}/assets/brand/m2_linkedin_gold_premium_1768684564552.png`,
      "sameAs": Object.values(companyInfo.social),
      "email": companyInfo.email,
      "foundingDate": companyInfo.founded.toString(),
      "areaServed": "Somaliland",
      "knowsAbout": ["Strategic Consulting", "GovTech", "Institutional Branding", "Project Development", "Research"],
      "founder": {
        "@type": "Person",
        "name": "Eng. Mahmoud Mohamed Awaleh"
      },
      "description": companyInfo.description,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Hargeisa",
        "addressCountry": "Republic of Somaliland"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${companyInfo.url}/#website`,
      "url": companyInfo.url,
      "name": companyInfo.name,
      "publisher": {
        "@id": `${companyInfo.url}/#organization`
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
