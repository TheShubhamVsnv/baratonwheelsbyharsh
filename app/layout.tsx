import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import { seoTitle, site } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description = `${site.brandName}: LED baraat trucks, double decker DJ trucks, DJ on wheels, live dhol and cold pyros for a grand baraat entry in ${site.city}, ${site.serviceCities.filter((c) => c !== site.city).join(", ")} and across Rajasthan. Book on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: seoTitle("Home"), template: `%s | ${site.brandName} — Baraat Truck & DJ on Wheels in ${site.city}` },
  description,
  keywords: ["baraat truck", "LED baraat truck", "DJ on wheels", "double decker DJ truck", "baraat entry", `baraat truck ${site.city}`, ...site.serviceCities.map((c) => `baraat DJ ${c}`)],
  openGraph: { type: "website", siteName: site.brandName, locale: "en_IN", description },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0508" },
  ],
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.brandName,
  description,
  url: site.url,
  telephone: `+${site.whatsappNumber}`,
  image: `${site.url}/opengraph-image`,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressRegion: "Rajasthan", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: [...site.serviceCities.map((c) => ({ "@type": "City", name: c })), { "@type": "State", name: "Rajasthan" }],
  logo: `${site.url}${site.logoFull}`,
  sameAs: [site.instagramUrl],
  founder: { "@type": "Person", name: site.ownerFullName },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={localBusiness} />
        <Providers>
          <div className="ambient-glow" aria-hidden="true" />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-bg focus:px-4 focus:py-2 focus:text-ink">
            Skip to content
          </a>
          <Header />
          <main id="main" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
