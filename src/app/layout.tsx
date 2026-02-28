import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coastalagri.com"),
  title: {
    default: "Coastal Agri Developers — Agricultural Estates in Visakhapatnam & North Andhra",
    template: "%s | Coastal Agri Developers",
  },
  description:
    "Invest in developed agricultural estates in Visakhapatnam & North Andhra. Palm Oil & Coconut plantations with 100% buy-back guarantee. NRI friendly. ₹8–40 Lakhs per acre. Call: +91 99884 26789.",
  keywords: [
    "agricultural land Visakhapatnam",
    "agricultural estates North Andhra",
    "Palm Oil plantation investment Andhra Pradesh",
    "Coconut estate investment AP",
    "NRI land investment Andhra Pradesh",
    "D-Patta land Vizianagaram",
    "buy agricultural land Andhra Pradesh",
    "Bhogapuram airport land investment",
    "Coastal Agri Developers",
    "Vijay Chowdary Tripuraneni",
    "100% buy back guarantee land",
    "farm estate investment India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://coastalagri.com",
    siteName: "Coastal Agri Developers",
    title: "Coastal Agri Developers — Agricultural Estates in Visakhapatnam",
    description:
      "Developed Palm Oil & Coconut estates with 100% buy-back guarantee. NRI investment specialists. Call +91 99884 26789.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Coastal Agri Developers — Agricultural Estates" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coastal Agri Developers — Agricultural Estates",
    description: "Palm Oil & Coconut estates. 100% Buy Back Guarantee. NRI friendly. +91 99884 26789.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://coastalagri.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Coastal Agri Developers",
  url: "https://coastalagri.com",
  description:
    "Developed agricultural estates in Visakhapatnam & North Andhra. Palm Oil & Coconut plantations with 100% buy-back guarantee for NRI investors.",
  founder: {
    "@type": "Person",
    name: "Vijay Chowdary Tripuraneni",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "House No: 5-59, Jakaramma Temple Road, Tripuraneni Nagar, Kottakki, Ramabhadrapuram",
    addressLocality: "Vizianagaram",
    addressRegion: "Andhra Pradesh",
    postalCode: "535579",
    addressCountry: "IN",
  },
  telephone: "+919988426789",
  email: "Vijay@coastalagri.com",
  areaServed: { "@type": "State", name: "Andhra Pradesh" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Agricultural Land Estates",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "LandForm", name: "Regular Register Agricultural Land" } },
      { "@type": "Offer", itemOffered: { "@type": "LandForm", name: "D-Patta 20 Year Completed Land" } },
      { "@type": "Offer", itemOffered: { "@type": "LandForm", name: "D-Patta 99 Year Lease Land" } },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable} font-body antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
