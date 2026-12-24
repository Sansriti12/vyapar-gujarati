"use client";

import React from "react";
import Link from "next/link";
import { Newspaper, ArrowRight, ShieldCheck, CheckCircle2, Calendar, BellRing } from "lucide-react";
import { useApp } from "@/lib/context/AppProviders";
import type { EPaperEdition, VideoBriefItem } from "@/lib/types";

export function VideoAndEpaperBand({
  latestEdition,
}: {
  videos?: VideoBriefItem[];
  latestEdition: EPaperEdition;
}) {
  const { lang } = useApp();
  const isEn = lang === "en";

  return (
    <section className="border-t border-[#C5DDF0] bg-[#F0F6FA] py-8 text-[#111827]">
      <div className="mx-auto max-w-7xl px-3 sm:px-4">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C5DDF0] pb-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#B83232] uppercase">
              {isEn ? "Digital Broadsheet & Membership" : "ડિજિટલ બ્રોડશીટ અને લવાજમ"}
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0B3558]">
              {isEn
                ? "Vyapar Gujarati e-Paper Edition & Digital Pass"
                : "વ્યાપાર ગુજરાતી ઈ-પેપર આવૃત્તિ અને ડિજિટલ પાસ"}
            </h2>
          </div>
          <Link
            href="/epaper"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#B83232] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#992626]"
          >
            <Newspaper className="h-4 w-4" />
            {isEn ? "View All e-Paper Pages" : "તમામ ઈ-પેપર પૃષ્ઠો જુઓ"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left 2 Columns: Contrasting White Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C5DDF0] bg-white p-6 shadow-xs lg:col-span-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                <ShieldCheck className="h-4 w-4" />
                {isEn ? "Saurashtra Trust • Digital Pass" : "સૌરાષ્ટ્ર ટ્રસ્ટ • ડિજિટલ પાસ"}
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-[#0B3558] sm:text-2xl">
                {isEn
                  ? "Bi-Weekly Vyapar Gujarati Broadsheet, Share Market & Mandi Data"
                  : "દર બુધવાર અને શનિવાર વ્યાપાર ગુજરાતી બ્રોડશીટ, શેર બજાર અને મંડી ડેટા"}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                {isEn
                  ? "Clean Digital Text Reader alongside authentic Print View, PDF archives, and a 1-year archive for just ₹100/year."
                  : "પ્રિન્ટ લેઆઉટ સાથે સ્વચ્છ ડિજિટલ ટેક્સ્ટ રીડર, PDF આર્કાઇવ અને ૧ વર્ષનું લવાજમ માત્ર ₹100/વર્ષમાં."}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E2EEF7] bg-[#F8FBFE] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B3558]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{isEn ? "10-Page Print + Text" : "10-પૃષ્ઠ પ્રિન્ટ + ટેક્સ્ટ"}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4B5563]">
                    {isEn
                      ? "Switch between broadsheet view and clean readable Hindi/English text."
                      : "બ્રોડશીટ વ્યુ સાથે ડિજિટલ ટેક્સ્ટ અને ઓડિયો રીડર સાફ કરો."}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E2EEF7] bg-[#F8FBFE] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B3558]">
                    <Calendar className="h-4 w-4 shrink-0 text-[#016BB7]" />
                    <span>{isEn ? "30-Day Archive" : "30 દિવસનું આર્કાઇવ"}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4B5563]">
                    {isEn
                      ? "Browse past Mumbai editions anytime with the calendar picker."
                      : "કૅલેન્ડરમાંથી અગાઉની કોઈપણ તારીખનું મુંબઈ સંસ્કરણ વાંચો."}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E2EEF7] bg-[#F8FBFE] p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B3558]">
                    <BellRing className="h-4 w-4 shrink-0 text-[#B83232]" />
                    <span>{isEn ? "8 AM Mandi Alerts" : "સવારે 8 વાગ્યે માર્કેટ એલર્ટ"}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#4B5563]">
                    {isEn
                      ? "Daily bullion, cotton, yarn and mandi updates with your pass."
                      : "દૈનિક બુલિયન, કપાસ, યાર્ન અને મંડીના ભાવોનું વિશેષ કવરેજ."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/epaper?page=1"
                className="inline-flex items-center gap-2 rounded-xl bg-[#016BB7] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#004E89]"
              >
                <Newspaper className="h-4 w-4" />
                {isEn ? "Read Today's Page 1 Free" : "આજનું પેજ 1 મફતમાં વાંચો"}
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D97706] to-[#B83232] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:opacity-95"
              >
                {isEn
                  ? "Unlock Full e-Paper — ₹100/Year"
                  : "સંપૂર્ણ ઈ-પેપર અનલોક કરો — ₹100/વર્ષ"}
              </Link>
            </div>
          </div>

          {/* Right Column: Deep Navy e-Paper Card with Clickable P1-P10 Pills */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0B3558] p-5 text-white shadow-sm">
            <div>
              <span className="inline-block rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                {isEn ? "Print + Digital Text View" : "છાપો + ડિજિટલ ટેક્સ્ટ દૃશ્ય"}
              </span>
              <h3 className="mt-2.5 text-lg font-extrabold text-white">
                {latestEdition.displayDateHi} — {isEn ? "Mumbai Edition" : latestEdition.cityHi}
              </h3>
              <p className="mt-1 text-xs text-sky-200">
                {isEn ? "Mumbai Edition" : latestEdition.cityHi} •{" "}
                {latestEdition.totalPages} {isEn ? "Pages" : "પૃષ્ઠ"}
              </p>

              <div className="mt-3.5 space-y-2">
                {latestEdition.pages.slice(0, 4).map((pg) => (
                  <Link
                    key={pg.id}
                    href={`/epaper?page=${pg.pageNumber}`}
                    className="flex items-center justify-between border-b border-white/10 pb-1.5 text-xs transition hover:text-sky-200"
                  >
                    <span className="truncate font-semibold text-slate-100">
                      <span className="mr-1.5 inline-block rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-extrabold">
                        P{pg.pageNumber}
                      </span>
                      {isEn
                        ? pg.pageNumber === 1
                          ? "Front Page"
                          : `Page ${pg.pageNumber}`
                        : pg.sectionHi}
                    </span>
                    <span className="shrink-0 text-[11px] font-bold text-sky-200">
                      {pg.isFreePreview ? (isEn ? "Free Preview" : "મફત ઝલક") : (isEn ? "Read →" : "વાંચો →")}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Interactive P1–P10 Page Pills */}
              <div className="mt-3.5">
                <p className="mb-1.5 text-[10px] font-bold tracking-wider text-sky-200/90 uppercase">
                  {isEn ? "Jump to Page (P1–P10)" : "સીધું પૃષ્ઠ પસંદ કરો (P1–P10)"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {latestEdition.pages.map((pg) => (
                    <Link
                      key={pg.id}
                      href={`/epaper?page=${pg.pageNumber}`}
                      title={`P${pg.pageNumber}: ${pg.sectionHi}`}
                      className={`rounded-md px-2 py-1 text-[11px] font-extrabold transition ${
                        pg.isFreePreview
                          ? "bg-emerald-500 text-white hover:bg-emerald-400"
                          : "bg-white/15 text-sky-100 hover:bg-white/25"
                      }`}
                    >
                      P{pg.pageNumber}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/epaper?page=1"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#0B3558] transition hover:bg-[#F0F6FA]"
            >
              {isEn ? "Open Interactive e-Paper →" : "ઇન્ટરેક્ટિવ ઇ-પેપર ખોલો →"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
