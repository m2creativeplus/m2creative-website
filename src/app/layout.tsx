import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://m2creative.agency"),
  title: "M2 Creative & Consulting | Sovereign Institutional Architecture",
  description:
    "We design, build, and deploy AI Workforce Systems, Sovereign Data Lakes, and Governance Technology for institutions across Somaliland and global markets.",
  keywords: "M2 Creative, digital sovereignty, Somaliland, GovTech, AI, institutional architecture, Guurti, data lakes",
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
    description: "Architecting the Digital Sovereignty of Institutions",
    type: "website",
    locale: "en_US",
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
    description: "Architecting the Digital Sovereignty of Institutions",
    images: ["/assets/brand/m2_twitter_gold_premium_1768685555828.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "M2 Creative & Consulting",
  "url": "https://m2creative.com",
  "logo": "https://m2creative.com/assets/brand/m2_linkedin_gold_premium_1768684564552.png",
  "founder": {
    "@type": "Person",
    "name": "Mahmoud Awaleh"
  },
  "description": "Premium AI Consulting, Branding, Software Development, and Strategic Communications for the Republic of Somaliland and global markets.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Hargeisa",
    "addressCountry": "Somaliland"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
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
