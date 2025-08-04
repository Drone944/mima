import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import React from "react";
import Link from "next/link";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MIMA - Modular Interior Manufactures Association",
  description: "MIMA is an All-Kerala association of modular interior manufacturers, dedicated to promoting innovation and excellence in the modular interiors industry.",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return(
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="p-4 bg-white-800 text-black flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <main>
          {children}
        </main>
      </body>
    </html>
  )
}
