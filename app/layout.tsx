import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { HERO_IMAGE, unsplash } from "@/lib/images";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const title = "VenueVista | Find the place where it happens";
const description =
  "Discover, compare and enquire about venues for weddings, corporate events and private celebrations across India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | VenueVista" },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "VenueVista",
    images: [{ url: unsplash(HERO_IMAGE, 1200) }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [unsplash(HERO_IMAGE, 1200)],
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F3EC",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable + " " + manrope.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
