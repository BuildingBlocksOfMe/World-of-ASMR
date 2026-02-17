import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
  title: "World of ASMR — Discover the Best ASMR Artists Worldwide",
  description:
    "Explore 50 of the world's most popular ASMR artists. From soothing whispers to satisfying triggers, find your perfect ASMR experience.",
  keywords: [
    "ASMR",
    "ASMR artists",
    "ASMR YouTubers",
    "relaxation",
    "tingles",
    "sleep",
    "whisper",
    "roleplay",
    "mukbang",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
