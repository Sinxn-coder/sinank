import type { Metadata, Viewport } from "next";
import { Anek_Malayalam } from "next/font/google";
import "./globals.css";

const anek = Anek_Malayalam({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
});

const title = "Sinan K, full-stack web and app developer in Kozhikode";
const description =
  "I build websites, apps and AI tools for any business. Portfolio of Sinan K, founder of Etriq.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sinank.in"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Sinan K", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#f5f3f8" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anek.variable}>
      <body>{children}</body>
    </html>
  );
}
