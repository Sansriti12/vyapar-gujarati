import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/lib/context/AppProviders";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSiteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "વ્યાપાર ગુજરાતી — તાજા વેપાર, શેર બજાર, ઉદ્યોગ, કોમોડિટી અને ટેક્સટાઇલ સમાચાર",
    template: "%s | વ્યાપાર ગુજરાતી",
  },
  description:
    "વ્યાપાર ગુજરાતી (જન્મભૂમિ સમૂહ) પર વાંચો તાજા વેપાર સમાચાર, શેર બજાર, ટેક્સટાઇલ અને મંડી ભાવ, કોર્પોરેટ ખબરો, બજેટ અને દ્વિ-સાપ્તાહિક ઈ-પેપર.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "gu_IN",
    siteName: "વ્યાપાર ગુજરાતી (Vyapar Gujarati)",
    title: "વ્યાપાર ગુજરાતી — તાજા વેપાર, શેર બજાર, ઉદ્યોગ, કોમોડિટી અને ટેક્સટાઇલ સમાચાર",
    description:
      "ઉદ્યોગ, ટેક્સટાઇલ, કોમોડિટી મંડી ભાવ, કોર્પોરેટ ફાઇનાન્સ અને વ્યાપાર ઈ-પેપરનું વિશ્વસનીય ગુજરાતી મંચ.",
    images: [
      {
        url: "/images/articles/trade-shipping.jpg",
        width: 800,
        height: 450,
        alt: "વ્યાપાર ગુજરાતી — જન્મભૂમિ સમૂહ",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="gu" translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Gujarati:wght@400;500;600;700;800&family=Noto+Serif+Gujarati:wght@500;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-[#FAF8F3] text-[#1F2937]">
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-[#0F2942] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
          >
            મુખ્ય સમાચાર પર જાઓ
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
