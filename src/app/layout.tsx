import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://lesnesiolo.pl"),
  title: {
    default: "Leśne Sioło — kameralne osiedle domów w Czeszowie",
    template: "%s · Leśne Sioło",
  },
  description:
    "Leśne Sioło to kameralne osiedle 10 domów jednorodzinnych w Czeszowie pod Wrocławiem. Spokojna lokalizacja, otoczenie lasów i wygodny dojazd do miasta.",
  keywords: [
    "Leśne Sioło",
    "Czeszów",
    "osiedle Czeszów",
    "domy Czeszów",
    "domy pod Wrocławiem",
    "Zawonia",
    "nowe osiedle",
  ],
  openGraph: {
    title: "Leśne Sioło — kameralne osiedle domów w Czeszowie",
    description:
      "10 nowoczesnych domów jednorodzinnych otoczonych zielenią, 20 min od Wrocławia.",
    url: "https://lesnesiolo.pl",
    siteName: "Leśne Sioło",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Leśne Sioło — kameralne osiedle w Czeszowie",
    description:
      "10 nowoczesnych domów jednorodzinnych otoczonych zielenią, 20 min od Wrocławia.",
  },
  alternates: {
    canonical: "https://lesnesiolo.pl",
  },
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
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
