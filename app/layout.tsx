import type { Metadata, Viewport } from "next";
import { Anek_Malayalam } from "next/font/google";
import Script from "next/script";
import { QuickContact } from "../components/QuickContact";
import { site } from "../lib/seo";
import "./globals.css";

const anek = Anek_Malayalam({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
});

export const metadata: Metadata = {
  metadataBase: new URL(site),
  authors: [{ name: "Sinan K", url: site }],
  // Lets search results show full-size images and longer quotes.
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
};

export const viewport: Viewport = { themeColor: "#2fbf7b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anek.variable} data-scroll-behavior="smooth">
      <body>
        {/* Colours the browser bars on iPhone. See .bar-tint. */}
        <i className="bar-tint" data-edge="top" aria-hidden="true" />
        <i className="bar-tint" data-edge="bottom" aria-hidden="true" />
        {children}
        <QuickContact />
        {/* Visitor stats. Only counts the real site, not localhost or previews. */}
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="b12563b2-8674-40e7-abb2-a15d1412a7d8"
          data-domains="www.sinank.in,sinank.in,sinank.vercel.app"
        />
      </body>
    </html>
  );
}
