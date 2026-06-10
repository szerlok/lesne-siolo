import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import { PHONE_HREF, EMAIL } from "@/data/contact";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const script = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://lesnesiolo.pl";
const OG_DESCRIPTION =
  "10 nowoczesnych domów jednorodzinnych otoczonych zielenią, 45 min od Wrocławia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Leśne Sioło — kameralne osiedle domów w Czeszowie",
    template: "%s · Leśne Sioło",
  },
  description:
    "Leśne Sioło to kameralne osiedle 10 domów jednorodzinnych w Czeszowie (gm. Zawonia) pod Wrocławiem. Spokojna lokalizacja, otoczenie lasów i wygodny dojazd do miasta.",
  applicationName: "Leśne Sioło",
  authors: [{ name: "Leśne Sioło" }],
  creator: "Leśne Sioło",
  publisher: "Leśne Sioło",
  category: "real estate",
  keywords: [
    "Leśne Sioło",
    "Czeszów",
    "osiedle Czeszów",
    "domy Czeszów",
    "domy jednorodzinne Czeszów",
    "domy pod Wrocławiem",
    "nowe domy Wrocław okolice",
    "Zawonia",
    "nowe osiedle",
    "dom z ogrodem",
  ],
  formatDetection: { telephone: true, email: true, address: true },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Leśne Sioło — kameralne osiedle domów w Czeszowie",
    description: OG_DESCRIPTION,
    url: SITE_URL,
    siteName: "Leśne Sioło",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/tlo.jpg",
        width: 1200,
        height: 675,
        alt: "Leśne Sioło — kameralne osiedle domów w Czeszowie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leśne Sioło — kameralne osiedle w Czeszowie",
    description: OG_DESCRIPTION,
    images: ["/tlo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Leśne Sioło",
      description:
        "Kameralne osiedle 10 domów jednorodzinnych w Czeszowie (gm. Zawonia) pod Wrocławiem.",
      inLanguage: "pl-PL",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#organization`,
      name: "Leśne Sioło",
      url: SITE_URL,
      image: `${SITE_URL}/tlo.jpg`,
      logo: `${SITE_URL}/logo.png`,
      telephone: PHONE_HREF.replace("tel:", ""),
      email: EMAIL,
      priceRange: "$$",
      areaServed: "Wrocław i okolice",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Czeszów",
        addressRegion: "dolnośląskie",
        postalCode: "55-106",
        addressCountry: "PL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 51.380337,
        longitude: 17.241135,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${display.variable} ${body.variable} ${script.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[color:var(--color-cream)] text-[color:var(--color-ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
