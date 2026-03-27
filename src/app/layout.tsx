import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { MouseSpotlight } from "@/components/MouseSpotlight";
import { GridClickEffect } from "@/components/GridClickEffect";
import { resumeData } from "@/data/resume";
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
  title: "Druzhaev.com",
  description: "druzhaev.com - Personal website",
};

const transitionClasses = {
  "nav-forward": "slide-forward",
  "nav-back": "slide-back",
  default: "slide-forward",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
      >
        <MouseSpotlight />
        <GridClickEffect />

        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <Header name={resumeData.name} titleLine={resumeData.titleLine} />
          <ViewTransition enter={transitionClasses} exit={transitionClasses}>
            <main>{children}</main>
          </ViewTransition>
        </div>
      </body>
    </html>
  );
}
