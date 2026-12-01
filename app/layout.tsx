import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Icons come from Next.js file conventions in app/: favicon.ico, icon.png, apple-touch-icon.png.
export const metadata: Metadata = {
  title: "Richard H — Portfolio",
  description:
    "Loosely designed in Figma and coded in Visual Studio Code by yours truly. Built with Next.js and Tailwind CSS, deployed with Vercel. All text is set in the Inter typeface.",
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
