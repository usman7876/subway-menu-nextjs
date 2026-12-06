import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Subway Menu with Prices & Calories (USA) 2026 | Subway Menu", template: "%s | Subway Menu" },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: "Subway Menu with Prices & Calories (USA) 2026",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: "Subway Menu with Prices & Calories (USA) 2026",
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "en-US",
    },
    {
      "@type": "Restaurant",
      name: "Subway",
      servesCuisine: "Sandwiches",
      url: "https://www.subway.com",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-body text-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <div className="flex flex-1 flex-col">
          <Header />
          <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
