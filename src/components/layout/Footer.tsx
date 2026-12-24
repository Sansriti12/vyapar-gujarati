"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { useApp } from "@/lib/context/AppProviders";
import { PreFooterAppStrip } from "@/components/shared/AppDownloadComponents";

const SISTER_PUBLICATIONS = [
  { nameHi: "જન્મભૂમિ (દૈનિક)", nameEn: "Janmabhoomi (Daily)", url: "https://epaper.janmabhoominewspapers.com" },
  { nameHi: "જન્મભૂમિ પ્રવાસી", nameEn: "Janmabhoomi Pravasi", url: "https://pravasi-epaper.janmabhoominewspapers.com" },
  { nameHi: "વ્યાપાર (હિન્દી)", nameEn: "Vyapar (Hindi)", url: "https://vyaparhindi.com" },
  { nameHi: "કચ્છમિત્ર", nameEn: "Kutchmitra", url: "https://epaper.kutchmitradaily.com" },
  { nameHi: "ફૂલછાબ", nameEn: "Phulchhab", url: "https://epaper.phulchhab.com" },
  { nameHi: "જન્મભૂમિ પંચાંગ", nameEn: "Janmabhoomi Panchang", url: "https://panchang.janmabhoominewspapers.com" },
];

export function Footer() {
  const { lang } = useApp();
  const isEn = lang === "en";

  return (
    <>
      <PreFooterAppStrip />
      <footer className="border-t-4 border-[#0B3558] bg-[#016BB7] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/20 pb-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Address */}
          <div className="space-y-3">
            <Link href="/" className="inline-block rounded-lg bg-white px-2.5 py-1.5 shadow-xs">
              <img
                src="/assets/logos/vyapar-gujarati-logo.svg"
                alt="વ્યાપાર ગુજરાતી — સૌરાષ્ટ્ર ટ્રસ્ટ પબ્લિકેશન્સ"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-xs leading-relaxed text-white/90">
              {isEn
                ? "Saurashtra Trust's trusted Gujarati business newspaper — covering Share Market, Industry, Commodities, Textiles, and Mandi Rates."
                : "સૌરાષ્ટ્ર ટ્રસ્ટ (જન્મભૂમિ સમૂહ)નું વિશ્વસનીય ગુજરાતી આર્થિક દ્વિ-સાપ્તાહિક — શેર બજાર, ઉદ્યોગ, કોમોડિટી, ટેક્સટાઇલ અને મંડી ભાવનું સચોટ વિશ્લેષણ."}
            </p>
            <div className="space-y-1 text-xs text-white/85">
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                {isEn ? "Janmabhoomi Bhavan, Fort, Mumbai - 400001" : "જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ - 400001"}
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                info@janmabhoominewspapers.com
              </p>
            </div>
          </div>

          {/* Column 2: Market Sections */}
          <div>
            <h3 className="border-b border-white/20 pb-2 text-xs font-extrabold tracking-wider text-white uppercase">
              {isEn ? "Market Sections" : "મુખ્ય વિભાગો"}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-white/90">
              <li>
                <Link href="/category/mukhya-samachar" className="hover:text-white hover:underline">
                  {isEn ? "Main News" : "મુખ્ય સમાચાર"}
                </Link>
              </li>
              <li>
                <Link href="/category/udyog" className="hover:text-white hover:underline">
                  {isEn ? "Industry" : "ઉદ્યોગ અને બેંકિંગ"}
                </Link>
              </li>
              <li>
                <Link href="/category/textile" className="hover:text-white hover:underline">
                  {isEn ? "Textiles" : "કાપડ"}
                </Link>
              </li>
              <li>
                <Link href="/category/commodity" className="hover:text-white hover:underline">
                  {isEn ? "Commodities" : "કોમોડિટી"}
                </Link>
              </li>
              <li>
                <Link href="/category/corporate" className="hover:text-white hover:underline">
                  {isEn ? "Corporate" : "કોર્પોરેટ"}
                </Link>
              </li>
              <li>
                <Link href="/category/budget" className="hover:text-white hover:underline">
                  {isEn ? "Budget & Tax" : "બજેટ અને કર"}
                </Link>
              </li>
              <li className="col-span-2">
                <Link href="/mandi-bhav" className="font-bold text-amber-200 hover:text-white hover:underline">
                  {isEn ? "Live Mandi & Bullion Hub →" : "લાઈવ માર્કેટ અને બુલિયન ટર્મિનલ →"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Information & Policies */}
          <div>
            <h3 className="border-b border-white/20 pb-2 text-xs font-extrabold tracking-wider text-white uppercase">
              {isEn ? "About & Policies" : "સંસ્થાઓ અને નિયમો"}
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-white/90">
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  {isEn ? "About Us" : "અમારા વિશે"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:underline">
                  {isEn ? "Contact Us" : "અમારો સંપર્ક કરો"}
                </Link>
              </li>
              <li>
                <Link href="/advertise" className="hover:text-white hover:underline">
                  {isEn ? "Advertise With Us" : "જાહેરાત"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white hover:underline">
                  {isEn ? "Privacy Policy" : "ગોપનીયતા નીતિ"}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white hover:underline">
                  {isEn ? "Terms & Conditions" : "નિયમો અને શરતો"}
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white hover:underline">
                  {isEn ? "Refund Policy" : "રિફંડ નીતિ"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Sister Publications & e-Paper */}
          <div>
            <h3 className="border-b border-white/20 pb-2 text-xs font-extrabold tracking-wider text-white uppercase">
              {isEn ? "Group Publications" : "જન્મભૂમિ ગ્રુપ પબ્લિકેશન્સ"}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-white/90">
              {SISTER_PUBLICATIONS.map((pub) => (
                <li key={pub.nameHi}>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {isEn ? pub.nameEn : pub.nameHi}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/subscribe"
              className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#B83232] px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#992626]"
            >
              {isEn ? "Digital e-Paper ₹100/Year →" : "ડિજિટલ ઈ-પેપર ₹100/વર્ષ →"}
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 text-xs text-white/85 sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            {isEn
              ? "Vyapar Gujarati — Saurashtra Trust (Janmabhoomi Group). All Rights Reserved."
              : "વ્યાપાર ગુજરાતી — સૌરાષ્ટ્ર ટ્રસ્ટ (જન્મભૂમિ સમૂહ). સર્વાધિકાર સુરક્ષિત."}
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <Link href="/latest" className="hover:text-white hover:underline">
              {isEn ? "Latest News" : "તાજા સમાચાર"}
            </Link>
            <span className="text-white/40">•</span>
            <Link href="/saved" className="hover:text-white hover:underline">
              {isEn ? "Saved Articles" : "સેવ કરેલા લેખો"}
            </Link>
            <span className="text-white/40">•</span>
            <Link href="/disclaimer" className="hover:text-white hover:underline">
              {isEn ? "Disclaimer" : "અસ્વીકરણ"}
            </Link>
          </p>
        </div>
      </div>
    </footer>
    </>
  );
}
