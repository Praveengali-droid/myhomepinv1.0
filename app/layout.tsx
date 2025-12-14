import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Myhomepin | Minimalist Utilities for Modern Living",
  description: "Shop curated minimalist organizers, kitchen tools, and home essentials. Designed for clarity, function, and peace of mind.",
  keywords: ["home organization", "minimalist design", "kitchen organizers", "bedroom storage", "myhomepin"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://myhomepin.com",
    title: "Myhomepin | Minimalist Utilities",
    description: "Curated organizers and home essentials.",
    siteName: "Myhomepin",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
