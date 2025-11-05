import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dirt Free Carpet - Houston's Trusted Carpet Cleaning Since 1989",
  description: "Professional carpet cleaning in Houston with truck-powered technology. 30-minute dry time, chemical-free cleaning. Serving Houston, Katy, Sugar Land & more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-slate-50`}
      >
        <Suspense fallback={null}>
          <AnalyticsProvider>
            <Navigation />
            <main className="pt-16">{children}</main>
            <Footer />
          </AnalyticsProvider>
        </Suspense>
      </body>
    </html>
  );
}
