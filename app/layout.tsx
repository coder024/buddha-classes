import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Buddha Classes, Harnaut | Sainik School, Simultala & Navodaya Coaching",
  description:
    "Buddha Classes, Harnaut (Nalanda, Bihar): coaching for Class 1–8 students for Sainik School (AISSEE), Simultala Awasiya Vidyalaya, Navodaya (JNVST) and RMS entrance exams. Morning & Evening batches. Book a free demo class.",
  keywords: [
    "Sainik School coaching Harnaut",
    "Simultala coaching Nalanda",
    "Navodaya coaching Bihar",
    "AISSEE coaching",
    "RMS entrance coaching",
    "Buddha Classes",
  ],
  openGraph: {
    title: "Buddha Classes — Shaping Future Cadets & Scholars of Bihar",
    description: "Sainik School, Simultala, Navodaya & RMS entrance coaching for Class 1–8 in Harnaut, Nalanda.",
    url: SITE.url,
    siteName: SITE.shortName,
    locale: "en_IN",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#FF7722", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE.shortName,
  url: SITE.url,
  telephone: SITE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: "Harnaut",
    addressRegion: "Bihar",
    postalCode: "803110",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
