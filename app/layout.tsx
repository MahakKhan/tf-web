import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LangProvider } from "@/lib/i18n";
import FloatingButtons from "@/components/FloatingButtons";
import AccountSync from "@/components/AccountSync";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_NAME, DEFAULT_OG, abs, areaServed } from "@/lib/seo";
import { site } from "@/lib/site";
import { social } from "@/lib/social";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Tony Fakiri | Miami Luxury Real Estate Advisor", template: "%s | Tony Fakiri" },
  description:
    "Pre-construction towers, waterfront homes and move-in-ready residences across Miami, Broward and Palm Beach, in English and Spanish.",
  applicationName: SITE_NAME,
  keywords: ["Miami real estate", "Florida real estate agent", "luxury condos Miami", "pre-construction condos Miami", "Broward real estate", "Palm Beach real estate", "bienes raíces Miami"],
  formatDetection: { telephone: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", "@id": abs("/#website"), url: SITE_URL, name: SITE_NAME, inLanguage: ["en", "es"], publisher: { "@id": abs("/#agent") } },
            { "@type": ["RealEstateAgent", "LocalBusiness"], "@id": abs("/#agent"), name: SITE_NAME, url: SITE_URL, telephone: site.phone, email: site.email, image: abs(DEFAULT_OG), logo: abs("/img/tf-brand-horizontal.png"),
              description: "South Florida real estate advisor for luxury homes, condos and pre-construction developments across Miami-Dade, Broward and Palm Beach counties.",
              founder: { "@type": "Person", name: "Tony Fakiri", jobTitle: "Real Estate Advisor" },
              areaServed, knowsLanguage: ["English", "Spanish"], address: { "@type": "PostalAddress", addressRegion: "FL", addressCountry: "US" },
              sameAs: social.map((s) => s.href) },
          ],
        }} />
        <LangProvider>
          <AccountSync />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingButtons />
        </LangProvider>
      </body>
    </html>
  );
}
