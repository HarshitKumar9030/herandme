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

import { SmoothScrolling } from "./components/SmoothScrolling";

export const metadata: Metadata = {
  title: "Harshit & Shriju",
  description: "A lovely journey",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fdfbf7] text-[#4a4a4a] overflow-x-hidden font-sans">
        <SmoothScrolling>{children}</SmoothScrolling>
      </body>
    </html>
  );
}
