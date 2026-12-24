"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  RotateCcw,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useLocalizedArticles } from "@/lib/useTranslatedArticles";
import type { ArticleItem, CategoryMeta } from "@/lib/types";

interface SubBeatOption {
  id: string;
  label: string;
  keywords: string[];
}

const SUB_BEATS_BY_CATEGORY: Record<string, SubBeatOption[]> = {
  textile: [
    { id: "all", label: "બધા", keywords: [] },
    { id: "cotton-yarn", label: "કપાસ અને યાર્ન", keywords: ["કપાસ", "યાર્ન", "યાર્ન", "કપાસ", "સ્પિનિંગ"] },
    { id: "surat-synthetic", label: "સુરત સિન્થેટીક", keywords: ["સુરત", "કૃત્રિમ", "પોલિએસ્ટર", "સાડી", "પાવર લૂમ"] },
    { id: "suiting-shirting", label: "સૂટ-શર્ટિંગ", keywords: ["સૂટ", "શર્ટિંગ", "ભીલવાડા", "ફેબ્રિક", "ફેબ્રિક"] },
    { id: "export-policy", label: "નિકાસ નીતિ", keywords: ["નિકાસ", "fta", "યુરોપ", "ઓર્ડર", "બંદર"] },
  ],
  "vyapar-textile": [
    { id: "all", label: "બધા", keywords: [] },
    { id: "cotton-yarn", label: "કપાસ અને યાર્ન", keywords: ["કપાસ", "યાર્ન", "યાર્ન", "કપાસ"] },
    { id: "surat-synthetic", label: "સુરત સિન્થેટીક", keywords: ["સુરત", "કૃત્રિમ", "સાડી", "કિલ્ટ"] },
    { id: "suiting-shirting", label: "સૂટ-શર્ટિંગ", keywords: ["સૂટ", "શર્ટિંગ", "ભીલવાડા", "ફેબ્રિક"] },
    { id: "export-policy", label: "નિકાસ નીતિ", keywords: ["નિકાસ", "યુરોપ", "ઓર્ડર"] },
  ],
  commodity: [
    { id: "all", label: "બધા", keywords: [] },
    { id: "bullion", label: "બુલિયન અને બુલિયન", keywords: ["ઊંઘ", "ચાંદી", "બુલિયન", "ઝવેરી"] },
    { id: "cotton", label: "કપાસ બજાર", keywords: ["કપાસ", "કપાસ", "કેન્ડી"] },
    { id: "oilseeds", label: "તેલીબિયાં અને મસાલા", keywords: ["સરસવ", "સોયાબીન", "કેસર", "જીરું", "મસાલા"] },
    { id: "grains", label: "અનાજ અને કઠોળ", keywords: ["ઘઉં", "ગ્રામ", "દાળ", "બજાર"] },
  ],
  udyog: [
    { id: "all", label: "બધા", keywords: [] },
    { id: "msme", label: "MSME અને નીતિ", keywords: ["MSME", "msme", "નીતિ", "રોજગાર"] },
    { id: "manufacturing", label: "ઉત્પાદન", keywords: ["ઉત્પાદન", "કારખાનું", "ઉત્પાદન", "ઉદ્યોગ"] },
    { id: "trade", label: "નિકાસ આયાત", keywords: ["નિકાસ", "આયાત કરો", "fta", "કરાર"] },
    { id: "banking", label: "બેંકિંગ અને ક્રેડિટ", keywords: ["બેંક", "લોન", "નાણા", "વ્યાજ"] },
  ],
  corporate: [
    { id: "all", label: "બધા", keywords: [] },
    { id: "results", label: "ત્રિમાસિક પરિણામો", keywords: ["પરિણામો", "નફો", "વેપાર", "આવક"] },
    { id: "ncd-ipo", label: "NCD અને IPO", keywords: ["એનસીડી", "IPO", "મુદ્દો", "શેર"] },
    { id: "infra", label: "ઈન્ફ્રાસ્ટ્રક્ચર", keywords: ["હુડકો", "શહેરી", "અદાણી", "ઇન્ફ્રા"] },
    { id: "aviation-auto", label: "ઉડ્ડયન અને ઓટો", keywords: ["બાય", "સ્પાઇસજેટ", "ઉડ્ડયન"] },
  ],
  budget: [
    { id: "all", label: "બધા", keywords: [] },
    { id: "gst", label: "GST અને ટેક્સ", keywords: ["GST", "ઇનપુટ ક્રેડિટ", "કર"] },
    { id: "customs", label: "કસ્ટમ ડ્યુટી", keywords: ["કસ્ટમ", "ફરજ", "કાચો માલ"] },
    { id: "retail", label: "આવકવેરા અને છૂટક", keywords: ["આવકવેરો", "છૂટક", "ડિસ્કાઉન્ટ"] },
  ],
};

const DEFAULT_SUB_BEATS: SubBeatOption[] = [
  { id: "all", label: "બધા", keywords: [] },
  { id: "policy", label: "વ્યવસાય નીતિ", keywords: ["નીતિ", "સરકાર", "કરાર", "બજેટ"] },
  { id: "market", label: "બજાર વિશ્લેષણ", keywords: ["બજાર", "માંગ", "ઝડપી", "રોકાણ"] },
  { id: "export", label: "નિકાસ આયાત", keywords: ["નિકાસ", "આયાત કરો", "વૈશ્વિક"] },
];

const REGIONAL_CITIES: Array<{ id: string; label: string; keywords: string[] }> = [
  { id: "all", label: "બધા શહેરો", keywords: [] },
  { id: "mumbai", label: "મુંબઈ", keywords: ["મુંબઈ", "ભિવંડી", "વાશી", "ઝવેરી"] },
  { id: "surat", label: "સુરત", keywords: ["સુરત", "ગુજરાત"] },
  { id: "ahmedabad", label: "અમદાવાદ", keywords: ["અમદાવાદ", "લિંક", "ગુજરાત"] },
  { id: "bhilwara", label: "ભીલવાડા", keywords: ["ભીલવાડા", "રાજસ્થાન"] },
  { id: "indore", label: "ઈન્દોર", keywords: ["ઈન્દોર", "મધ્યપ્રદેશ"] },
  { id: "jaipur", label: "જયપુર", keywords: ["જયપુર", "રાજસ્થાન"] },
];

interface CategoryTickerRow {
  name: string;
  center: string;
  rate: string;
  delta: string;
  isUp: boolean;
}

const CATEGORY_WIDGET_RATES: Record<string, { title: string; rows: CategoryTickerRow[] }> = {
  textile: {
    title: "કાપડ અને યાર્ન હાજર ભાવ",
    rows: [
      { name: "કપાસ (શંકર-6)", center: "રાજકોટ/મુંબઈ", rate: "₹56,800", delta: "-0.26%", isUp: false },
      { name: "પોલિએસ્ટર યાર્ન (POY)", center: "સુરત હબ", rate: "₹118/કિલો", delta: "+2.61%", isUp: true },
      { name: "પીવી યાર્ન (સ્યુટીંગ)", center: "ભીલવાડા", rate: "₹196/કિલો", delta: "+2.08%", isUp: true },
      { name: "કોટન યાર્ન (40s)", center: "અમદાવાદ મિલ", rate: "₹268/કિલો", delta: "+1.51%", isUp: true },
    ],
  },
  commodity: {
    title: "મુખ્ય મંડી અને બુલિયન લાઈવ",
    rows: [
      { name: "સોનું 24K (999)", center: "ઝવેરી બજાર, મુંબઈ", rate: "₹78,450", delta: "+0.41%", isUp: true },
      { name: "ચાંદી (999)", center: "મુંબઈ/જયપુર", rate: "₹92,800", delta: "+0.71%", isUp: true },
      { name: "સરસવ (42% સ્થિતિ)", center: "જયપુર મંડી", rate: "₹6,125", delta: "+1.07%", isUp: true },
      { name: "સોયાબીન (છોડ)", center: "ઈન્દોર મંડી", rate: "₹4,640", delta: "+0.98%", isUp: true },
    ],
  },
  default: {
    title: "જીવંત બજાર અને કોમોડિટી બેરોમીટર",
    rows: [
      { name: "BSE સેન્સેક્સ", center: "દલાલી સ્ટ્રીટ, મુંબઈ", rate: "84,605.19", delta: "+0.91%", isUp: true },
      { name: "NSE નિફ્ટી 50", center: "નેશનલ સ્ટોક એક્સચેન્જ", rate: "25,790.25", delta: "+0.88%", isUp: true },
      { name: "સોનું 24K (999)", center: "ઝવેરી બજાર", rate: "₹78,450", delta: "+0.41%", isUp: true },
      { name: "કપાસ (શંકર-6)", center: "રાજકોટ મંડી", rate: "₹56,500", delta: "-0.32%", isUp: false },
    ],
  },
};

export function CategoryTerminalClient({
  category,
  articles: rawArticles,
  popularArticles: rawPopularArticles,
}: {
  category: CategoryMeta;
  articles: ArticleItem[];
  popularArticles: ArticleItem[];
}) {
  const articles = useLocalizedArticles(rawArticles);
  const popularArticles = useLocalizedArticles(rawPopularArticles);
  const [selectedSubBeat, setSelectedSubBeat] = useState("all");
  const [selectedCity, setSelectedCity] = useState("all");
  const [visibleStreamCount, setVisibleStreamCount] = useState(6);

  const subBeats = SUB_BEATS_BY_CATEGORY[category.slug] || DEFAULT_SUB_BEATS;
  const widget =
    CATEGORY_WIDGET_RATES[category.slug] ||
    (category.slug === "vyapar-textile"
      ? CATEGORY_WIDGET_RATES.textile
      : CATEGORY_WIDGET_RATES.default);

  const filteredArticles = useMemo(() => {
    const subBeatObj = subBeats.find((s) => s.id === selectedSubBeat);
    const cityObj = REGIONAL_CITIES.find((c) => c.id === selectedCity);

    return articles.filter((art) => {
      const text = `${art.headline} ${art.summary} ${(art.tags || []).join(" ")} ${(art.paragraphs || []).join(" ")}`.toLowerCase();

      if (subBeatObj && subBeatObj.keywords.length > 0) {
        const matchesBeat = subBeatObj.keywords.some((kw) =>
          text.includes(kw.toLowerCase())
        );
        if (!matchesBeat) return false;
      }

      if (cityObj && cityObj.keywords.length > 0) {
        const matchesCity = cityObj.keywords.some((kw) =>
          text.includes(kw.toLowerCase())
        );
        if (!matchesCity) return false;
      }

      return true;
    });
  }, [articles, selectedCity, selectedSubBeat, subBeats]);

  const leadSpotlight = filteredArticles[0];
  const secondarySpotlight = filteredArticles.slice(1, 3);
  const streamAll = filteredArticles.slice(3);
  const streamVisible = streamAll.slice(0, visibleStreamCount);

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 sm:px-4 sm:py-8">
      {/* Category Header */}
      <div className="border-b border-[#C5DDF0] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#B83232] uppercase">
              વ્યાપાર ગુજરાતી • સમાચાર વિભાગ
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              {category.nameHi}
            </h1>
            <p className="mt-1 text-sm text-[#4B5563]">{category.descriptionHi}</p>
          </div>
          <Link
            href="/mandi-bhav"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#016BB7] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#004E89]"
          >
            મંડી અને બુલિયન ટર્મિનલ →
          </Link>
        </div>

        {/* 1a. Horizontal Scrollable Sub-Beat Filter Chips */}
        <div
          role="tablist"
          aria-label="સબ-ડિપાર્ટમેન્ટ પસંદ કરો"
          className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {subBeats.map((beat) => {
            const active = selectedSubBeat === beat.id;
            return (
              <button
                key={beat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedSubBeat(beat.id);
                  setVisibleStreamCount(6);
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-[#016BB7] text-white shadow-xs"
                    : "border border-[#C5DDF0] bg-[#F0F6FA] text-[#0B3558] hover:bg-[#E3F0FA]"
                }`}
              >
                {beat.label}
              </button>
            );
          })}
        </div>

        {/* 1b. Secondary Regional Trading Hub Filter */}
        <div className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#B83232]" />
            વ્યાપાર કેન્દ્ર:
          </span>
          {REGIONAL_CITIES.map((city) => {
            const active = selectedCity === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  setSelectedCity(city.id);
                  setVisibleStreamCount(6);
                }}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  active
                    ? "bg-[#0B3558] text-white"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
                }`}
              >
                {city.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content + Sticky Right Rail */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-[#C5DDF0]">
              <p className="text-sm font-semibold text-slate-700">
                પસંદ કરેલ સબ-ડિવિઝન અને સિટી ફિલ્ટર માટે કોઈ સમાચાર મળ્યા નથી.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSubBeat("all");
                  setSelectedCity("all");
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#016BB7] px-4 py-2 text-xs font-bold text-white hover:bg-[#004E89]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                બધા ફિલ્ટર્સ રીસેટ કરો
              </button>
            </div>
          ) : (
            <>
              {/* 2a. Top Spotlight Grid (1 Lead + 2 Secondary) */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
                {leadSpotlight && (
                  <article className="group overflow-hidden rounded-2xl bg-white shadow-xs ring-1 ring-[#C5DDF0] md:col-span-7">
                    <Link href={`/article/${leadSpotlight.slug}`} className="block">
                      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                        <img
                          src={leadSpotlight.imageUrl}
                          alt={leadSpotlight.headline}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#B83232] px-3 py-0.5 text-[11px] font-bold text-white">
                          સ્પોટલાઇટ • {leadSpotlight.categoryNameHi}
                        </span>
                      </div>
                      <div className="p-5">
                        <h2 className="text-lg font-extrabold leading-snug text-[#111827] group-hover:text-[#016BB7] sm:text-xl">
                          {leadSpotlight.headline}
                        </h2>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                          {leadSpotlight.summary}
                        </p>
                        <p className="mt-3 flex items-center justify-between text-xs text-slate-500">
                          <span>{leadSpotlight.displayDate}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#016BB7]" />
                            {leadSpotlight.readTimeMinutes} મિનિટ
                          </span>
                        </p>
                      </div>
                    </Link>
                  </article>
                )}

                {secondarySpotlight.length > 0 && (
                  <div className="flex flex-col gap-4 md:col-span-5">
                    {secondarySpotlight.map((item) => (
                      <article
                        key={item.id}
                        className="group flex-1 overflow-hidden rounded-2xl bg-white p-4 shadow-xs ring-1 ring-[#C5DDF0] transition hover:ring-[#016BB7]"
                      >
                        <Link href={`/article/${item.slug}`} className="flex h-full gap-3">
                          <img
                            src={item.imageUrl}
                            alt={item.headline}
                            className="h-22 w-28 shrink-0 rounded-xl object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <span className="text-[11px] font-bold text-[#B83232]">
                                {item.categoryNameHi}
                              </span>
                              <h3 className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-[#111827] group-hover:text-[#016BB7]">
                                {item.headline}
                              </h3>
                            </div>
                            <p className="mt-2 text-[11px] text-slate-500">
                              {item.displayDate} • {item.displayTime}
                            </p>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* 2b. Chronological News Stream with Load-More Pagination */}
              {streamVisible.length > 0 && (
                <div className="mt-8 rounded-2xl bg-white p-5 shadow-xs ring-1 ring-[#C5DDF0]">
                  <h2 className="border-b border-[#C5DDF0] pb-3 text-base font-extrabold text-[#111827]">
                    નવીનતમ સમાચાર પ્રવાહ ({filteredArticles.length})
                  </h2>
                  <div className="divide-y divide-slate-100">
                    {streamVisible.map((art) => (
                      <article key={art.id} className="py-4 first:pt-3 last:pb-1">
                        <Link
                          href={`/article/${art.slug}`}
                          className="group flex flex-col gap-3 sm:flex-row sm:items-start"
                        >
                          <img
                            src={art.imageUrl}
                            alt={art.headline}
                            className="h-40 w-full shrink-0 rounded-xl object-cover sm:h-24 sm:w-36"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="font-bold text-[#B83232]">
                                {art.categoryNameHi}
                              </span>
                              <span className="text-slate-300">•</span>
                              <span className="text-slate-500">
                                {art.displayDate} • {art.displayTime}
                              </span>
                            </div>
                            <h3 className="mt-1 text-base font-extrabold leading-snug text-[#111827] group-hover:text-[#016BB7]">
                              {art.headline}
                            </h3>
                            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#4B5563]">
                              {art.summary}
                            </p>
                          </div>
                        </Link>
                      </article>
                    ))}
                  </div>

                  {visibleStreamCount < streamAll.length && (
                    <div className="mt-5 border-t border-slate-100 pt-4 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleStreamCount((c) => c + 6)}
                        className="rounded-xl border border-[#016BB7] bg-[#F0F6FA] px-6 py-2.5 text-xs font-extrabold text-[#016BB7] transition hover:bg-[#016BB7] hover:text-white"
                      >
                        વધુ સમાચાર લોડ કરો ({streamAll.length - visibleStreamCount} બાકી)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* 2c. Right-Hand Sticky Rail */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-28">
            {/* Category-Specific Live Price Widget */}
            <div className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-[#C5DDF0]">
              <div className="flex items-center justify-between border-b border-[#C5DDF0] pb-3">
                <h2 className="text-base font-extrabold text-[#111827]">
                  {widget.title}
                </h2>
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  LIVE
                </span>
              </div>
              <div className="mt-3 divide-y divide-slate-100">
                {widget.rows.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between py-2.5 text-xs first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="font-bold text-[#1F2937]">{row.name}</p>
                      <p className="text-[11px] text-slate-500">{row.center}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-extrabold text-[#111827]">
                        {row.rate}
                      </p>
                      <p
                        className={`inline-flex items-center gap-0.5 font-bold ${
                          row.isUp ? "text-emerald-700" : "text-[#B83232]"
                        }`}
                      >
                        {row.isUp ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {row.delta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/mandi-bhav"
                className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#016BB7] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#004E89]"
              >
                સમગ્ર બજાર અને બુલિયન ટર્મિનલ જુઓ →
              </Link>
            </div>

            {/* સૌથી વધુ લોકપ્રિય (Most Popular) */}
            {popularArticles.length > 0 && (
              <div className="rounded-2xl bg-white p-5 shadow-xs ring-1 ring-[#C5DDF0]">
                <h2 className="border-b border-[#C5DDF0] pb-3 text-base font-extrabold text-[#111827]">
                  સૌથી વધુ લોકપ્રિય
                </h2>
                <div className="mt-3 divide-y divide-slate-100">
                  {popularArticles.slice(0, 5).map((item, idx) => (
                    <Link
                      key={item.id}
                      href={`/article/${item.slug}`}
                      className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0F6FA] text-xs font-extrabold text-[#016BB7]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-[#B83232]">
                          {item.categoryNameHi}
                        </span>
                        <h3 className="mt-0.5 text-sm font-bold leading-snug text-[#1F2937] group-hover:text-[#016BB7]">
                          {item.headline}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
