import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Barman Dhaba Kanha | Traditional Highway Restaurant Near Kanha Tiger Reserve",
  description: "Visit Barman Dhaba Kanha for authentic North Indian food near Kanha Tiger Reserve, Khatia Gate. Fresh homestyle meals, family-friendly seating, and convenient highway stop. Call +91 88157 71382.",
  keywords: [
    "Barman Dhaba Kanha",
    "dhaba near Kanha Tiger Reserve",
    "highway restaurant Khatia",
    "North Indian food Kanha",
    "restaurant near Kanha Gate",
    "dhaba Madhya Pradesh",
    "Kanha safari food",
  ],
  openGraph: {
    title: "Barman Dhaba Kanha | Traditional Highway Restaurant",
    description: "Authentic North Indian food near Kanha Tiger Reserve. Fresh meals, family-friendly, convenient highway stop.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
