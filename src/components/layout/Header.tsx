"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Menu,
  X,
  Newspaper,
  User,
  LogOut,
  Bookmark,
  ChevronDown,
  ExternalLink,
  Smartphone,
} from "lucide-react";
import { NAV_CATEGORIES } from "@/lib/data/categories";
import { MARKET_BENCHMARKS, MANDI_COMMODITY_RATES } from "@/lib/data/mockDataset";
import { useApp } from "@/lib/context/AppProviders";
import {
  GOOGLE_PLAY_APP_URL,
  MobileAppSmartBanner,
} from "@/components/shared/AppDownloadComponents";

const SISTER_SWITCHER = [
  { nameHi: "જન્મભૂમિ (દૈનિક)", nameEn: "Janmabhoomi (Daily)", url: "https://epaper.janmabhoominewspapers.com" },
  { nameHi: "જન્મભૂમિ પ્રવાસી", nameEn: "Janmabhoomi Pravasi", url: "https://pravasi-epaper.janmabhoominewspapers.com" },
  { nameHi: "વ્યાપાર (હિન્દી)", nameEn: "Vyapar (Hindi)", url: "https://vyaparhindi.com" },
  { nameHi: "કચ્છમિત્ર", nameEn: "Kutchmitra", url: "https://epaper.kutchmitradaily.com" },
  { nameHi: "ફૂલછાબ", nameEn: "Phulchhab", url: "https://epaper.phulchhab.com" },
];

const QUICK_SEARCH_CHIPS = [
  { label: "સુરત ટેક્સટાઇલ", query: "સુરત" },
  { label: "કપાસ મંડી", query: "કપાસ" },
  { label: "સોનું-ચાંદી", query: "સોનું" },
  { label: "ઊંઝા જીરું", query: "જીરું" },
  { label: "સેબી આઇપીઓ", query: "સેબી" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { subscriber, savedSlugs, openAuthModal, logoutSubscriber, lang, setLang } = useApp();
  const isEn = lang === "en";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pubMenuOpen, setPubMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!searchOpen && !pubMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setPubMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, pubMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C5DDF0] bg-white/95 shadow-xs backdrop-blur-md">
      <MobileAppSmartBanner />
      {/* 1. Official Janmabhoomi Heritage Blue Utility & Live Market Strip */}
      <div className="bg-[#016BB7] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 text-xs sm:gap-3 sm:px-4 sm:py-2 sm:text-[13px]">
          <div className="no-scrollbar flex min-w-0 items-center gap-2 overflow-x-auto sm:gap-3">
            <span className="shrink-0 font-medium text-sky-100 md:hidden">
              {new Intl.DateTimeFormat(isEn ? "en-IN" : "gu-IN", {
                day: "numeric",
                month: "short",
                timeZone: "Asia/Kolkata",
              }).format(new Date())}
            </span>
            <span className="hidden shrink-0 font-medium text-sky-100 md:inline">
              {new Intl.DateTimeFormat(isEn ? "en-IN" : "gu-IN", {
                ...(isEn ? {} : { weekday: "long" }),
                day: "numeric",
                month: isEn ? "short" : "long",
                year: "numeric",
                timeZone: "Asia/Kolkata",
              }).format(new Date())}{" "}
              • {isEn ? "Mumbai" : "મુંબઈ"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              LIVE
            </span>
            <div className="hidden shrink-0 items-center gap-2 md:flex">
              {MARKET_BENCHMARKS.map((m) => {
                const label = isEn
                  ? m.symbol === "SENSEX"
                    ? "Sensex"
                    : m.symbol === "NIFTY"
                    ? "Nifty 50"
                    : "USD/INR"
                  : m.labelHi;
                return (
                  <Link
                    key={m.symbol}
                    href={m.symbol === "USD/INR" ? "/category/udyog" : "/category/corporate"}
                    className={`items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 transition hover:bg-white/10 ${
                      m.symbol === "USD/INR" ? "hidden 2xl:flex" : "flex"
                    }`}
                  >
                    <span className="font-bold text-white">{label}</span>
                    <span className="font-mono text-sky-100">{m.value}</span>
                    <span
                      className={`rounded px-1 py-0.5 text-[11px] font-bold ${
                        m.isUp
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-red-500/20 text-red-300"
                      }`}
                    >
                      {m.isUp ? "▲" : "▼"} {m.percent}
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="hidden items-center gap-2 border-l border-white/20 pl-3 2xl:flex">
              <Link
                href="/mandi-bhav"
                className="whitespace-nowrap text-sky-100 hover:text-white hover:underline"
              >
                <span className="font-semibold text-amber-300">બજાર:</span>{" "}
                {MANDI_COMMODITY_RATES[0].commodityHi} {MANDI_COMMODITY_RATES[0].rate}
              </Link>
              <span className="text-white/40">•</span>
              <Link
                href="/mandi-bhav"
                className="whitespace-nowrap text-sky-100 hover:text-white hover:underline"
              >
                કપાસ {MANDI_COMMODITY_RATES[2].rate}
              </Link>
            </div>
          </div>

          <div className="relative flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang(isEn ? "hi" : "en")}
              className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-[11px] font-extrabold text-white transition hover:bg-white/20"
              aria-label={isEn ? "Switch to Gujarati" : "Switch to English"}
              translate="no"
            >
              {isEn ? "ગુજરાતી" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-1 rounded px-2 py-1 text-xs font-medium text-sky-100 hover:bg-white/10 xl:inline-flex"
              aria-label="સ્ટોક્સ અથવા મંડી શોધો"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{isEn ? "Search" : "શોધો"}</span>
            </button>
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setPubMenuOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold text-sky-100 hover:bg-white/10"
                aria-expanded={pubMenuOpen}
              >
                {isEn ? "Group" : "સમૂહ"}
                <ChevronDown className="h-3 w-3" />
              </button>
              {pubMenuOpen && (
                <div
                  translate="no"
                  className="absolute right-0 z-50 mt-1.5 w-52 overflow-hidden rounded-xl border border-[#C5DDF0] bg-white py-1 text-[#1F2937] shadow-xl"
                >
                  <p className="border-b border-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-500">
                    {isEn ? "Janmabhoomi Group Publications" : "જન્મભૂમિ ગ્રુપ પબ્લિકેશન્સ"}
                  </p>
                  {SISTER_SWITCHER.map((pub) => (
                    <a
                      key={pub.nameEn}
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setPubMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-[#0B3558] hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                    >
                      <span>{isEn ? pub.nameEn : pub.nameHi}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            {savedSlugs.length > 0 && (
              <Link
                href="/saved"
                translate="no"
                className="hidden items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-sky-100 hover:bg-white/10 sm:inline-flex"
              >
                <Bookmark className="h-3.5 w-3.5 text-amber-300" />
                {isEn ? `Saved (${savedSlugs.length})` : `સાચવો (${savedSlugs.length})`}
              </Link>
            )}
            {subscriber ? (
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1 text-xs font-semibold text-emerald-300 sm:inline-flex">
                  <User className="h-3.5 w-3.5" />
                  {subscriber.name}
                </span>
                <button
                  type="button"
                  onClick={logoutSubscriber}
                  className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 text-xs font-medium hover:bg-white/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{isEn ? "Logout" : "લોગઆઉટ"}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="rounded px-2 py-1 text-xs font-semibold text-sky-100 hover:bg-white/10"
                >
                  {isEn ? "Login" : "લોગિન"}
                </button>
                <Link
                  href="/subscribe"
                  className="whitespace-nowrap rounded-md bg-[#B83232] px-2 py-1 text-[11px] font-bold text-white transition hover:bg-[#992626] sm:px-2.5 sm:text-xs"
                >
                  <span className="sm:hidden">{isEn ? "₹100/yr" : "₹100/વર્ષ"}</span>
                  <span className="hidden sm:inline">
                    {isEn ? "Subscribe ₹100/yr" : "લવાજમ ₹100/વર્ષ"}
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile-only Scrollable Live Market Strip (prevents truncation on 360px screens) */}
        <div className="border-t border-white/15 bg-[#095996] md:hidden">
          <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto px-3 py-1.5 text-[11px]">
            {MARKET_BENCHMARKS.map((m) => {
              const label = isEn
                ? m.symbol === "SENSEX"
                  ? "Sensex"
                  : m.symbol === "NIFTY"
                  ? "Nifty 50"
                  : "USD/INR"
                : m.labelHi;
              return (
                <Link
                  key={`mob-${m.symbol}`}
                  href={m.symbol === "USD/INR" ? "/category/udyog" : "/category/corporate"}
                  className="flex shrink-0 items-center gap-1 whitespace-nowrap"
                >
                  <span className="font-bold text-white">{label}</span>
                  <span className="font-mono text-sky-100">{m.value}</span>
                  <span
                    className={`rounded px-1 py-0.5 text-[10px] font-bold ${
                      m.isUp
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-red-500/20 text-red-300"
                    }`}
                  >
                    {m.isUp ? "▲" : "▼"} {m.percent}
                  </span>
                </Link>
              );
            })}
            <span className="text-white/30">•</span>
            <Link
              href="/mandi-bhav"
              className="shrink-0 whitespace-nowrap font-semibold text-amber-300"
            >
              {isEn ? "Mandi Rates →" : "બજાર કિંમત →"}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Official Vyapar Gujarati Masthead + Single-Row Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/assets/logos/vyapar-gujarati-logo.svg"
            alt="વ્યાપાર ગુજરાતી — સૌરાષ્ટ્ર ટ્રસ્ટ પબ્લિકેશન્સ"
            className="h-9 w-auto object-contain sm:h-11 md:h-12"
          />
        </Link>

        {/* Desktop Single-Row Nav */}
        <nav
          aria-label="મુખ્ય નેવિગેશન"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className={`whitespace-nowrap rounded-lg px-2 py-1.5 font-bold transition ${
              isEn ? "text-[14px]" : "text-[15px]"
            } ${
              pathname === "/"
                ? "bg-[#E3F0FA] text-[#016BB7]"
                : "text-[#1F2937] hover:bg-[#F0F6FA] hover:text-[#016BB7]"
            }`}
          >
            {isEn ? "Home" : "હોમ"}
          </Link>
          {NAV_CATEGORIES.map((cat) => {
            const href = `/category/${cat.slug}`;
            const active = pathname === href;
            return (
              <Link
                key={cat.id}
                href={href}
                className={`whitespace-nowrap rounded-lg px-2 py-1.5 font-bold transition ${
                  isEn ? "text-[14px]" : "text-[15px]"
                } ${
                  active
                    ? "bg-[#016BB7] text-white"
                    : "text-[#1F2937] hover:bg-[#F0F6FA] hover:text-[#016BB7]"
                }`}
              >
                {isEn ? cat.nameEn : cat.nameHi}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Search + Bright e-Paper CTA + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-lg border border-[#C5DDF0] bg-[#F0F6FA] p-1.5 text-[#0B3558] transition hover:bg-[#E3F0FA] sm:p-2"
            aria-label="શોધ"
          >
            <Search className="h-4 w-4" />
          </button>

          <a
            href={GOOGLE_PLAY_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-[#016BB7]/25 bg-[#EBF4FB] px-3 py-2 text-xs font-extrabold text-[#016BB7] transition hover:bg-[#016BB7] hover:text-white sm:inline-flex"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>{isEn ? "Download App" : "એપ ડાઉનલોડ"}</span>
          </a>

          <Link
            href="/epaper"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold shadow-sm transition sm:px-3.5 sm:py-2 sm:text-sm ${
              pathname?.startsWith("/epaper")
                ? "bg-[#0B3558] text-white"
                : "bg-[#B83232] text-white hover:bg-[#992626]"
            }`}
          >
            <Newspaper className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span>{isEn ? "e-Paper" : "ઈ-પેપર"}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-[#C5DDF0] bg-white p-1.5 text-[#0B3558] hover:bg-[#F0F6FA] sm:p-2 lg:hidden"
            aria-label="મેનુ ખોલો"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Quick Category Strip (1-tap horizontal pills on phones/tablets) */}
      <nav
        aria-label={isEn ? "Mobile categories" : "મોબાઇલ શ્રેણીઓ"}
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3 py-1.5 lg:hidden"
      >
        <Link
          href="/"
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition ${
            pathname === "/"
              ? "bg-[#016BB7] text-white"
              : "bg-[#F0F6FA] text-[#0B3558] hover:bg-[#E3F0FA]"
          }`}
        >
          {isEn ? "Home" : "ઘર"}
        </Link>
        {NAV_CATEGORIES.map((cat) => {
          const href = `/category/${cat.slug}`;
          const active = pathname === href;
          return (
            <Link
              key={`mob-cat-${cat.id}`}
              href={href}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition ${
                active
                  ? "bg-[#016BB7] text-white"
                  : "bg-[#F0F6FA] text-[#0B3558] hover:bg-[#E3F0FA]"
              }`}
            >
              {isEn ? cat.nameEn : cat.nameHi}
            </Link>
          );
        })}
        <Link
          href="/mandi-bhav"
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold transition ${
            pathname === "/mandi-bhav"
              ? "bg-[#016BB7] text-white"
              : "bg-amber-50 text-[#0B3558] ring-1 ring-amber-200"
          }`}
        >
          {isEn ? "Mandi Rates" : "બજાર કિંમત"}
        </Link>
      </nav>

      {/* Sleek Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-20 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="સ્ટોક્સ, બજારો અને સમાચાર શોધો"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#016BB7] px-5 py-3 text-white">
              <span className="text-sm font-bold">
                સ્ટોક, બજાર દર, ટેક્સટાઇલ હબ અથવા સમાચાર શોધો
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="શોધ બંધ કરો"
                className="rounded p-1 hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSearch} className="p-5">
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="જેમ કે: સુરત, ભિવંડી, સોના, કોટન, અદાણી, બજેટ..."
                  className="w-full rounded-xl border border-[#C5DDF0] bg-[#F5F9FC] px-4 py-2.5 text-sm text-[#1F2937] focus:border-[#016BB7] focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-[#016BB7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#004E89]"
                >
                  શોધ
                </button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-500">લોકપ્રિય:</span>
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip.query}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/search?q=${encodeURIComponent(chip.query)}`);
                    }}
                    className="rounded-full border border-[#C5DDF0] bg-[#F0F6FA] px-2.5 py-1 text-xs font-semibold text-[#0B3558] hover:bg-[#E3F0FA]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="max-h-[75vh] overflow-y-auto border-t border-[#C5DDF0] bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg bg-[#E3F0FA] px-3 py-2.5 text-sm font-bold text-[#016BB7]"
            >
              {isEn ? "Home" : "હોમ"}
            </Link>
            <Link
              href="/latest"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg bg-[#FAF8F3] px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#F0F6FA]"
            >
              {isEn ? "Latest News" : "નવીનતમ સમાચાર"}
            </Link>
            {NAV_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-[#FAF8F3] px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#F0F6FA]"
              >
                {isEn ? cat.nameEn : cat.nameHi}
              </Link>
            ))}
            <Link
              href="/mandi-bhav"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-bold text-[#0B3558]"
            >
              {isEn ? "Mandi & Bullion" : "બજાર અને બુલિયનના ભાવ"}
            </Link>
            <Link
              href="/saved"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg bg-[#FAF8F3] px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#F0F6FA]"
            >
              {isEn ? `Saved (${savedSlugs.length})` : `સમાચાર સાચવો (${savedSlugs.length})`}
            </Link>
            <a
              href={GOOGLE_PLAY_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="col-span-2 flex items-center justify-center gap-2 rounded-lg bg-[#016BB7] px-3 py-2.5 text-sm font-bold text-white"
            >
              <Smartphone className="h-4 w-4" />
              <span>{isEn ? "Download Janmabhoomi App" : "જન્મભૂમિ મોબાઈલ એપ ડાઉનલોડ કરો"}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
