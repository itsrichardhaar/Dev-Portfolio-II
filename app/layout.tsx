import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import { siteUrl } from "@/lib/site-url";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Icons come from Next.js file conventions in app/: favicon.ico, icon.png, apple-icon.png.
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Richard H — Portfolio",
    template: "%s — Richard Haar",
  },
  description:
    "Loosely designed in Figma and coded in Visual Studio Code by yours truly. Built with Next.js and Tailwind CSS, deployed with Vercel. All text is set in the Inter typeface.",
  openGraph: { type: "website", siteName: "Richard Haar" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans bg-bg text-copy antialiased">
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
