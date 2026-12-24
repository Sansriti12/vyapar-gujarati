"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Newspaper,
  CheckCircle2,
  BellRing,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useApp } from "@/lib/context/AppProviders";
import { useLocalizedArticle, useLocalizedArticles } from "@/lib/useTranslatedArticles";
import type {
  ArticleItem,
  EPaperEdition,
  MandiCommodityRate,
} from "@/lib/types";

interface HeroSectionProps {
  leadStory: ArticleItem;
  quickStories: ArticleItem[];
  mandiRates: MandiCommodityRate[];
  latestEdition: EPaperEdition;
}

const CITY_OPTIONS = [
  { id: "all", label: "તમામ બજારો" },
  { id: "Mumbai", label: "મુંબઈ" },
  { id: "Surat", label: "સુરત" },
  { id: "Ahmedabad", label: "અમદાવાદ" },
  { id: "Rajkot", label: "રાજકોટ" },
  { id: "Jaipur", label: "જયપુર" },
  { id: "Indore", label: "ઈન્દોર" },
];

const CITY_MANDI_OVERRIDES: Record<string, MandiCommodityRate[]> = {
  Mumbai: [
    { id: "m-au", commodityHi: "સોનું (999)", marketCenter: "ઝવેરી બજાર, મુંબઈ", unit: "10 ગ્રામ", rate: "₹78,450", change: "+₹320", isUp: true },
    { id: "m-ag", commodityHi: "ચાંદી (999)", marketCenter: "ઝવેરી બજાર, મુંબઈ", unit: "1 કિલો", rate: "₹92,800", change: "+₹650", isUp: true },
    { id: "m-ct", commodityHi: "કપાસ (S-6)", marketCenter: "મુંબઈ કોટન એક્સ.", unit: "કેન્ડી", rate: "₹56,800", change: "-₹150", isUp: false },
    { id: "m-sb", commodityHi: "સોયાબીન તેલ", marketCenter: "વાશી મંડી, મુંબઈ", unit: "10 કિલો", rate: "₹1,245", change: "+₹18", isUp: true },
  ],
  Surat: [
    { id: "s-yn", commodityHi: "પોલિએસ્ટર યાર્ન", marketCenter: "સુરત ટેક્સટાઈલ હબ", unit: "કિલો", rate: "₹118", change: "+₹3", isUp: true },
    { id: "s-au", commodityHi: "સોનું (999)", marketCenter: "સુરત બુલિયન", unit: "10 ગ્રામ", rate: "₹78,490", change: "+₹310", isUp: true },
    { id: "s-ct", commodityHi: "કોટન યાર્ન (40s)", marketCenter: "સુરત મિલ ગેટ", unit: "કિલો", rate: "₹268", change: "+₹4", isUp: true },
    { id: "s-ag", commodityHi: "ચાંદી (999)", marketCenter: "સુરત બુલિયન", unit: "1 કિલો", rate: "₹92,750", change: "+₹610", isUp: true },
  ],
  Ahmedabad: [
    { id: "a-au", commodityHi: "સોનું (999)", marketCenter: "માણેક ચોક, અમદાવાદ", unit: "10 ગ્રામ", rate: "₹78,420", change: "+₹290", isUp: true },
    { id: "a-ct", commodityHi: "કપાસ (શંકર-6)", marketCenter: "લિંક/અમદાવાદ", unit: "કેન્ડી", rate: "₹56,650", change: "-₹120", isUp: false },
    { id: "a-jr", commodityHi: "જીરું", marketCenter: "ઊંઝા/અમદાવાદ", unit: "20 કિલો", rate: "₹4,980", change: "+₹85", isUp: true },
    { id: "a-cn", commodityHi: "મગફળીનું તેલ", marketCenter: "અમદાવાદ મંડી", unit: "15 કિલો", rate: "₹2,410", change: "-₹20", isUp: false },
  ],
  Rajkot: [
    { id: "r-ct", commodityHi: "કપાસ (S-6)", marketCenter: "રાજકોટ મંડી", unit: "કેન્ડી", rate: "₹56,500", change: "-₹180", isUp: false },
    { id: "r-gn", commodityHi: "મગફળી (બોલ્ડ)", marketCenter: "રાજકોટ યાર્ડ", unit: "20 કિલો", rate: "₹1,290", change: "+₹25", isUp: true },
    { id: "r-au", commodityHi: "સોનું (999)", marketCenter: "રાજકોટ બુલિયન", unit: "10 ગ્રામ", rate: "₹78,400", change: "+₹280", isUp: true },
    { id: "r-cm", commodityHi: "જીરું (ગુણવત્તા)", marketCenter: "ગોંડલ/રાજકોટ", unit: "20 કિલો", rate: "₹4,920", change: "+₹65", isUp: true },
  ],
  Jaipur: [
    { id: "j-ms", commodityHi: "સરસવ (42% સ્થિતિ)", marketCenter: "જયપુર મંડી", unit: "ક્વિન્ટલ", rate: "₹6,125", change: "+₹65", isUp: true },
    { id: "j-au", commodityHi: "સોનું (999)", marketCenter: "જોહરી બજાર, જયપુર", unit: "10 ગ્રામ", rate: "₹78,510", change: "+₹340", isUp: true },
    { id: "j-ag", commodityHi: "ચાંદી (999)", marketCenter: "જોહરી બજાર, જયપુર", unit: "1 કિલો", rate: "₹92,850", change: "+₹690", isUp: true },
    { id: "j-gr", commodityHi: "ગુવાર ગમ", marketCenter: "જયપુર/જોધપુર", unit: "ક્વિન્ટલ", rate: "₹10,480", change: "-₹95", isUp: false },
  ],
  Indore: [
    { id: "i-sb", commodityHi: "સોયાબીન (છોડ)", marketCenter: "લક્ષ્મીબાઈ નગર, ઈન્દોર", unit: "ક્વિન્ટલ", rate: "₹4,640", change: "+₹45", isUp: true },
    { id: "i-wh", commodityHi: "ઘઉં (લોકવન)", marketCenter: "ઇન્દોર કેન્ટોનમેન્ટ મંડી", unit: "ક્વિન્ટલ", rate: "₹2,890", change: "+₹30", isUp: true },
    { id: "i-gr", commodityHi: "ગ્રામ (કાંટો)", marketCenter: "ઈન્દોર મંડી", unit: "ક્વિન્ટલ", rate: "₹6,350", change: "-₹50", isUp: false },
    { id: "i-au", commodityHi: "સોનું (999)", marketCenter: "સરાફા બજાર, ઈન્દોર", unit: "10 ગ્રામ", rate: "₹78,460", change: "+₹300", isUp: true },
  ],
};

function Sparkline({ isUp, seed }: { isUp: boolean; seed: number }) {
  const upPoints = [
    "2,13 10,11 18,12 26,8 34,9 42,4 46,3",
    "2,14 10,12 18,10 26,11 34,7 42,5 46,2",
    "2,12 10,13 18,9 26,10 34,6 42,6 46,3",
  ];
  const downPoints = [
    "2,3 10,5 18,4 26,8 34,7 42,12 46,13",
    "2,4 10,4 18,7 26,6 34,10 42,11 46,14",
  ];
  const points = isUp
    ? upPoints[seed % upPoints.length]
    : downPoints[seed % downPoints.length];

  return (
    <svg
      viewBox="0 0 48 16"
      className="h-4 w-12 shrink-0"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={isUp ? "#059669" : "#B83232"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function HeroSection({
  leadStory: rawLeadStory,
  quickStories: rawQuickStories,
  mandiRates,
  latestEdition,
}: HeroSectionProps) {
  const { lang } = useApp();
  const isEn = lang === "en";
  const leadStory = useLocalizedArticle(rawLeadStory);
  const quickStories = useLocalizedArticles(rawQuickStories);
  const [selectedCity, setSelectedCity] = useState("all");
  const [digestContact, setDigestContact] = useState("");
  const [digestSavedMsg, setDigestSavedMsg] = useState<string | null>(null);

  const displayedRates = useMemo(() => {
    if (selectedCity === "all") return mandiRates;
    return CITY_MANDI_OVERRIDES[selectedCity] || mandiRates;
  }, [mandiRates, selectedCity]);

  const keyTakeaways = useMemo(() => {
    const pts = (leadStory.paragraphs || [])
      .map((p) => p.replace(/^[^.]+.\s*/, "").trim())
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => (p.length > 115 ? `${p.slice(0, 112).trim()}...` : p));
    if (pts.length >= 2) return pts;
    return [
      leadStory.summary,
      "સ્થાનિક ઉત્પાદન, કાપડની નિકાસ અને MSME ઓર્ડર બુકમાં સીધી વૃદ્ધિની અપેક્ષા છે.",
    ];
  }, [leadStory]);

  const handleDigestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = digestContact.trim();
    if (!val) return;
    if (val.includes("@")) {
      try {
        await fetch("/api/v1/newsletter/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: val }),
        });
      } catch {
        // Ignore network hiccup if offline
      }
      setDigestSavedMsg("આભાર! દૈનિક બજાર બુલેટિન માટે તમારો ઈમેલ ઉમેરવામાં આવ્યો છે.");
    } else {
      setDigestSavedMsg("આભાર! તમારું WhatsApp સવારે 8 વાગ્યાના માર્કેટ એલર્ટ માટે નંબર રજીસ્ટર કરવામાં આવ્યો છે.");
    }
    setDigestContact("");
  };

  return (
    <section className="mx-auto max-w-7xl px-3 pt-6 pb-10 sm:px-4">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* LEFT COLUMN: Open Hairline Story Stream */}
        <div className="order-2 divide-y divide-[#C5DDF0] border-t border-[#C5DDF0] lg:order-1 lg:col-span-3 lg:border-t-0">
          {quickStories.slice(0, 4).map((story) => (
            <article key={story.id} className="py-4 first:pt-0 last:pb-0">
              <Link href={`/article/${story.slug}`} className="group block">
                <div className="flex items-start gap-3">
                  <img
                    src={story.imageUrl}
                    alt={story.headline}
                    className="h-18 w-24 shrink-0 rounded-lg object-cover ring-1 ring-[#C5DDF0]"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-bold text-[#B83232]">
                      {story.categoryNameHi}
                    </span>
                    <h3 className="mt-0.5 text-[15px] font-bold leading-snug text-[#1F2937] group-hover:text-[#016BB7]">
                      {story.headline}
                    </h3>
                  </div>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                  {story.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>

        {/* CENTER COLUMN: Featured Lead Business Story */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#C5DDF0]">
            <Link href={`/article/${leadStory.slug}`} className="block">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B3558]">
                <img
                  src={leadStory.imageUrl}
                  alt={leadStory.headline}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#B83232] px-3.5 py-1 text-xs font-bold text-white shadow">
                  {isEn ? "Lead Story" : "લીડ સ્ટોરી"} • {leadStory.categoryNameHi}
                </span>
              </div>
              <div className="p-4 sm:p-7">
                <h1 className="text-xl font-extrabold leading-snug text-[#111827] group-hover:text-[#016BB7] sm:text-[28px] lg:text-[31px]">
                  {leadStory.headline}
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#374151] sm:mt-3 sm:text-[17px]">
                  {leadStory.summary}
                </p>

                {/* 2-Bullet Key Takeaways */}
                <div className="mt-4 rounded-xl border border-[#C5DDF0] bg-[#F5F9FC] px-4 py-3">
                  <p className="text-xs font-extrabold tracking-wide text-[#016BB7] uppercase">
                    {isEn ? "Key Takeaways" : "મુખ્ય મુદ્દો"}
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-sm leading-snug text-[#1F2937]">
                    {keyTakeaways.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B83232]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3.5 text-sm text-[#4B5563]">
                  <span className="font-semibold text-[#1F2937]">
                    {leadStory.authorName} • {leadStory.displayDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Clock className="h-4 w-4 text-[#016BB7]" />
                    {leadStory.readTimeMinutes} મિનિટ વાંચન
                  </span>
                </div>
              </div>
            </Link>
          </article>
        </div>

        {/* RIGHT COLUMN: Today's e-Paper Preview + Interactive Mandi Table + Quick Alert */}
        <div className="order-3 space-y-5 lg:col-span-3">
          {/* Today's e-Paper Card */}
          <div className="overflow-hidden rounded-2xl bg-[#0B3558] p-4 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-200">
                <Newspaper className="h-4 w-4" />
                {isEn ? "Today's e-Paper" : "આજનું ઈ-પેપર"}
              </span>
              <span className="rounded bg-white/15 px-2 py-0.5 text-xs font-bold">
                {isEn ? "Page 1 Free" : "પેજ 1 મફત"}
              </span>
            </div>

            <Link
              href="/epaper"
              className="mt-3 block rounded-xl border border-white/15 bg-white p-3 text-[#1F2937] transition hover:border-sky-300"
            >
              <div className="flex items-center justify-between border-b-2 border-[#B83232] pb-2">
                <img
                  src="/assets/logos/vyapar-gujarati-logo.svg"
                  alt="વ્યાપાર ગુજરાતી"
                  className="h-7 w-auto object-contain"
                />
                <span className="text-xs font-semibold text-[#4B5563]">
                  {latestEdition.displayDateHi}
                </span>
              </div>
              <p className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-[#111827]">
                {latestEdition.pages[0]?.leadHeadline}
              </p>
              <p className="mt-1.5 text-xs text-[#4B5563]">
                {isEn ? "Mumbai Edition" : latestEdition.cityHi} • {latestEdition.totalPages}{" "}
                {isEn ? "Pages" : "પૃષ્ઠ"}
              </p>
            </Link>

            <Link
              href="/epaper"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B83232] px-3 py-2.5 text-sm font-bold text-white transition hover:bg-[#992626]"
            >
              <span>{isEn ? "Read e-Paper (Free Preview)" : "ઈ-પેપર વાંચો (મફત ઝલક)"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Interactive Commodity & Mandi Rates Table */}
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#C5DDF0]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-[#111827]">
                {isEn ? "Major Mandi & Bullion Rates" : "મુખ્ય મંડી અને સોના-ચાંદી ભાવ"}
              </h2>
              <select
                aria-label={isEn ? "Select mandi city" : "મંડી શહેર પસંદ કરો"}
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="rounded-lg border border-[#C5DDF0] bg-[#F0F6FA] px-2 py-1 text-xs font-bold text-[#0B3558] focus:border-[#016BB7] focus:outline-none"
              >
                {CITY_OPTIONS.map((city) => (
                  <option key={city.id} value={city.id}>
                    {isEn ? (city.id === "all" ? "All Mandis" : city.id) : city.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-3 divide-y divide-slate-100">
              {displayedRates.map((item, idx) => {
                const translateMandiText = (txt: string) => {
                  if (!isEn) return txt;
                  const map: Record<string, string> = {
                    "સોનું (24K)": "Gold (24K)",
                    "સોનું (999)": "Gold (999)",
                    "ચાંદી (999)": "Silver (999)",
                    "કપાસ (શંકર-6)": "Cotton (Shankar-6)",
                    "કપાસ (S-6)": "Cotton (S-6)",
                    "કોટન યાર્ન (40s)": "Cotton Yarn (40s)",
                    "પોલિએસ્ટર યાર્ન": "Polyester Yarn",
                    "સરસવ (42%)": "Mustard (42%)",
                    "સરસવ": "Mustard",
                    "સોયાબીન તેલ": "Soybean Oil",
                    "સોયાબીન": "Soybean",
                    "જીરું": "Cumin (Jeera)",
                    "જીરું (ક્વોલિટી)": "Cumin (Quality)",
                    "મગફળી તેલ": "Groundnut Oil",
                    "મગફળીનું તેલ": "Groundnut Oil",
                    "ગ્રામ (દેશી)": "Chana (Desi)",
                    "ગુવાર બીજ": "Guar Seed",
                    "ઘઉં (મિલ)": "Wheat (Mill)",
                    "મુંબઈ બુલિયન": "Mumbai Bullion",
                    "મુંબઈ ઝવેરી બજાર": "Mumbai Zaveri Bazaar",
                    "ઝવેરી બજાર, મુંબઈ": "Zaveri Bazaar, Mumbai",
                    "મુંબઈ કોટન એક્સ.": "Mumbai Cotton Ex.",
                    "વાશી મંડી, મુંબઈ": "Vashi Mandi, Mumbai",
                    "રાજકોટ મંડી": "Rajkot Mandi",
                    "ઊંઝા મંડી": "Unjha Mandi",
                    "જયપુર મંડી": "Jaipur Mandi",
                    "સુરત ટેક્સટાઈલ હબ": "Surat Textile Hub",
                    "સુરત બુલિયન": "Surat Bullion",
                    "સુરત મિલ ગેટ": "Surat Mill Gate",
                    "માણેક ચોક, અમદાવાદ": "Manek Chowk, Ahmedabad",
                    "લિંક/અમદાવાદ": "Kadi / Ahmedabad",
                    "ઊંઝા/અમદાવાદ": "Unjha / Ahmedabad",
                    "અમદાવાદ મંડી": "Ahmedabad Mandi",
                    "ઈન્દોર મંડી": "Indore Mandi",
                    "10 ગ્રામ": "10 Grams",
                    "1 કિલો": "1 Kg",
                    "1 કિગ્રા": "1 Kg",
                    "કેન્ડી": "Candy",
                    "1 કેન્ડી": "1 Candy",
                    "ક્વિન્ટલ": "Quintal",
                    "કિલો": "Kg",
                    "10 કિલો": "10 Kg",
                    "20 કિલો": "20 Kg",
                    "20 કિગ્રા": "20 Kg",
                    "15 કિલો": "15 Kg",
                    "15 કિગ્રા": "15 Kg",
                  };
                  return map[txt] || txt;
                };
                return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 py-2.5 text-sm first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[#1F2937]">
                      {translateMandiText(item.commodityHi)}
                    </p>
                    <p className="truncate text-xs text-[#4B5563]">
                      {translateMandiText(item.marketCenter)} • {translateMandiText(item.unit)}
                    </p>
                  </div>
                  <Sparkline isUp={item.isUp} seed={idx} />
                  <div className="shrink-0 text-right">
                    <p className="font-mono font-bold text-[#111827]">{item.rate}</p>
                    <p
                      className={`inline-flex items-center gap-0.5 text-xs font-bold ${
                        item.isUp ? "text-emerald-700" : "text-[#B83232]"
                      }`}
                    >
                      {item.isUp ? (
                        <TrendingUp className="h-3.5 w-3.5" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" />
                      )}
                      {item.change}
                    </p>
                  </div>
                </div>
                );
              })}
            </div>
            <Link
              href="/mandi-bhav"
              className="mt-3 block border-t border-slate-100 pt-2.5 text-center text-xs font-extrabold text-[#016BB7] hover:underline"
            >
              {isEn ? "View Full Mandi & Bullion Terminal →" : "સમગ્ર બજાર અને બુલિયન ટર્મિનલ જુઓ →"}
            </Link>
          </div>

          {/* Inline WhatsApp / Email Quick-Subscribe */}
          <div className="rounded-2xl border border-[#C5DDF0] bg-[#F0F6FA] p-4">
            <div className="flex items-center gap-2 text-sm font-extrabold text-[#0B3558]">
              <BellRing className="h-4 w-4 text-[#B83232]" />
              {isEn ? "Mandi & Market Alerts (WhatsApp / Email)" : "મંડી ભાવ અને બજાર ચેતવણી (WhatsApp / ઇમેઇલ)"}
            </div>
            {digestSavedMsg ? (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold leading-relaxed text-emerald-700">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {isEn
                  ? "Subscribed! You will receive the 8 AM Mandi & Trade Bulletin."
                  : digestSavedMsg}
              </p>
            ) : (
              <form onSubmit={handleDigestSubmit} className="mt-2.5 flex gap-1.5">
                <input
                  type="text"
                  required
                  value={digestContact}
                  onChange={(e) => setDigestContact(e.target.value)}
                  placeholder={isEn ? "WhatsApp number or email..." : "WhatsApp નંબર અથવા ઈમેલ..."}
                  className="min-w-0 flex-1 rounded-lg border border-[#C5DDF0] bg-white px-3 py-2 text-xs text-[#1F2937] focus:border-[#016BB7] focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[#016BB7] px-3 py-2 text-xs font-bold text-white hover:bg-[#004E89] sm:text-sm"
                >
                  {isEn ? "Join" : "જોડાઓ"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
