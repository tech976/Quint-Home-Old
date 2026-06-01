import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import AnnouncementBar from "@/components/layout/announcement-bar";
import { CartProvider } from "@/lib/cart/use-cart";
import "./globals.css";

// Noto Serif is the brand primary typeface per the Website Brief — refined,
// legible, recognisable. Used for headings, display, product names, editorial.
// Weights per spec: Regular (400), Light Italic (300 italic), Semi Bold (600),
// Bold Italic (700 italic).
const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
});

// Inter is the brand secondary typeface (per Brand Guidelines V2) — body,
// UI, navigation, captions. Weights match the specimen: Regular (400),
// Light Italic (300 italic), Semi Bold (600), Bold Italic (700 italic).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quinthome.com"),
  title: {
    default: "Quint Home — Air, Elevated",
    template: "%s · Quint Home",
  },
  description:
    "Hotel-grade home fragrance from Mumbai. Waterless cold-air diffusers and IFRA-compliant fragrance oils — app-controlled, smart-home integrated, designed to be displayed.",
  openGraph: {
    title: "Quint Home — Air, Elevated",
    description:
      "Hotel-grade home fragrance for the considered Indian home. Waterless diffusers, IFRA-compliant oils, app-controlled.",
    url: "/",
    siteName: "Quint Home",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${notoSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal">
        <CartProvider>
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
