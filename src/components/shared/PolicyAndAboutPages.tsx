"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Mail,
  MapPin,
  ShieldCheck,
  FileText,
  Scale,
  AlertTriangle,
  CheckCircle2,
  Send,
  Newspaper,
  Users,
  Award,
  Globe,
} from "lucide-react";
import { useApp } from "@/lib/context/AppProviders";

export function AboutPageClient() {
  const { lang } = useApp();
  const isEn = lang === "en";

  const stats = [
    {
      value: "1931",
      label: isEn ? "Saurashtra Trust Founded" : "સૌરાષ્ટ્ર ટ્રસ્ટની સ્થાપના",
      icon: Award,
    },
    {
      value: "93+",
      label: isEn ? "Years of Journalism Legacy" : "પત્રકારત્વના ગૌરવપૂર્ણ વર્ષો",
      icon: Newspaper,
    },
    {
      value: "5M+",
      label: isEn ? "Group Print & Digital Readers" : "જૂથના પ્રિન્ટ અને ડિજિટલ વાચકો",
      icon: Users,
    },
    {
      value: "6",
      label: isEn ? "Flagship Group Publications" : "મુખ્ય જૂથ પ્રકાશનો",
      icon: Globe,
    },
  ];

  const publications = [
    {
      name: isEn ? "Vyapar Gujarati (Weekly)" : "વ્યાપાર ગુજરાતી (સાપ્તાહિક)",
      desc: isEn
        ? "India's trusted Hindi business, textile, commodity & mandi weekly."
        : "ભારતનો વિશ્વસનીય હિન્દી વ્યવસાય, કાપડ, કોમોડિટી અને બજાર સાપ્તાહિક.",
    },
    {
      name: isEn ? "Vyapar (Gujarati)" : "વેપાર (ગુજરાતી)",
      desc: isEn
        ? "Premier Gujarati financial, equity, and commercial bi-weekly."
        : "અગ્રણી ગુજરાતી નાણાકીય, શેરબજાર અને વ્યાપારી પ્રકાશનો.",
    },
    {
      name: isEn ? "Janmabhoomi (Daily)" : "જન્મભૂમિ (દૈનિક)",
      desc: isEn
        ? "Mumbai's iconic Gujarati evening daily founded in 1934."
        : "1934 મુંબઈનું પ્રતિષ્ઠિત ગુજરાતી સાંજ દૈનિક 1957માં સ્થપાયું.",
    },
    {
      name: isEn ? "Janmabhoomi Pravasi" : "જન્મસ્થળ સ્થળાંતર",
      desc: isEn
        ? "Sunday weekly reaching Gujarati readers across India and abroad."
        : "રવિવાર સાપ્તાહિક દેશ-વિદેશના વાચકો સુધી પહોંચે છે.",
    },
    {
      name: isEn ? "Kutchmitra" : "કચ્છમિત્ર",
      desc: isEn
        ? "Leading regional daily serving Kutch and Saurashtra."
        : "કચ્છ અને સૌરાષ્ટ્રનો અગ્રણી અને વિશ્વસનીય દૈનિક અવાજ.",
    },
    {
      name: isEn ? "Phulchhab" : "ફૂલ પ્રિન્ટ",
      desc: isEn
        ? "Historic Saurashtra daily rooted in Rajkot since 1921."
        : "1921 રાજકોટથી પ્રકાશિત થતું સૌરાષ્ટ્રનું ઐતિહાસિક દૈનિક.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-sm">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] px-6 py-8 text-white sm:px-10 sm:py-10">
          <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
            {isEn
              ? "Saurashtra Trust • Janmabhoomi Group (Est. 1931)"
              : "સૌરાષ્ટ્ર ટ્રસ્ટ • જન્મભૂમિ ગ્રુપ (1931ની સ્થાપના)"}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold sm:text-4xl">
            {isEn ? "About Vyapar Gujarati & Janmabhoomi Group" : "વ્યાપાર ગુજરાતી અને જન્મભૂમિ ગ્રુપ વિશે"}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-sky-100 sm:text-base">
            {isEn
              ? "Independent, fearless, and accurate business journalism serving Indian traders, industrialists, textile clusters, and commodity markets for over four decades."
              : "છેલ્લા ચાર દાયકાથી ભારતીય વેપારીઓ, ઉદ્યોગપતિઓ, ટેક્સટાઇલ ક્લસ્ટરો અને કોમોડિટી બજારો માટે સ્વતંત્ર, બોલ્ડ અને સચોટ આર્થિક પત્રકારત્વ."}
          </p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 border-b border-slate-200 bg-[#F8FBFE] sm:grid-cols-4 sm:divide-y-0">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="p-5 text-center">
                <Icon className="mx-auto h-5 w-5 text-[#016BB7]" />
                <div className="mt-2 text-2xl font-extrabold text-[#0B3558]">{item.value}</div>
                <div className="mt-0.5 text-xs font-medium text-slate-600">{item.label}</div>
              </div>
            );
          })}
        </div>

        {/* Main Narrative */}
        <div className="space-y-6 px-6 py-8 text-sm leading-relaxed text-slate-700 sm:px-10 sm:text-base">
          <div>
            <h2 className="text-lg font-extrabold text-[#0B3558] sm:text-xl">
              {isEn ? "Our Heritage & Mission" : "આપણો વારસો અને હેતુ"}
            </h2>
            <p className="mt-2">
              {isEn
                ? "Vyapar Gujarati is a flagship Hindi business publication of Saurashtra Trust (Janmabhoomi Group), headquartered at Janmabhoomi Bhavan, Fort, Mumbai. Founded on the nationalist journalistic ideals of Amritlal Sheth in 1931, the Trust has built an enduring reputation for editorial integrity, public service, and factual reporting."
                : "વ્યાપાર ગુજરાતી, તે સૌરાષ્ટ્ર ટ્રસ્ટ (જન્મભૂમિ ગ્રૂપ) નું અગ્રણી હિન્દી આર્થિક અને વ્યવસાયિક પ્રકાશન છે, જેનું મુખ્યાલય જન્મભૂમિ ભવન, ફોર્ટ, મુંબઈ ખાતે છે. 1931માં અમૃતલાલ શેઠ દ્વારા સ્થાપિત પત્રકારત્વના મૂલ્યો પર આધારિત, ટ્રસ્ટ તેની સંપાદકીય નિષ્પક્ષતા અને વિશ્વસનીય અહેવાલ માટે જાણીતું છે."}
            </p>
            <p className="mt-3">
              {isEn
                ? "For over 40 years (Vol. 40), Vyapar Gujarati has connected India's core trading hubs — from Mumbai's Zaveri Bazaar and Bhiwandi powerlooms to Surat's synthetic hubs, Ahmedabad cotton mills, Bhilwara suiting clusters, and Indore's grain mandis — with verified market intelligence."
                : "40 વર્ષોથી વધુ વ્યાપાર ગુજરાતી મુંબઈના ઝવેરી બજાર અને ભિવંડી પાવરલૂમથી લઈને સુરતના સિન્થેટિક હબ, અમદાવાદની કોટન મિલો, ભીલવાડા સૂટિંગ ક્લસ્ટર અને ઈન્દોરના અનાજ બજારો સુધી, તેણે સચોટ બજાર વિશ્લેષણ સાથે દેશના મુખ્ય વેપાર કેન્દ્રોને જોડ્યા છે."}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#0B3558] sm:text-xl">
              {isEn ? "Janmabhoomi Group Publications" : "જન્મભૂમિ જૂથના મુખ્ય પ્રકાશનો"}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {publications.map((pub) => (
                <div
                  key={pub.name}
                  className="rounded-xl border border-[#C5DDF0] bg-[#F8FBFE] p-4"
                >
                  <h3 className="text-sm font-extrabold text-[#016BB7]">{pub.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{pub.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div>
              <p className="text-sm font-bold text-[#0B3558]">
                {isEn
                  ? "Want to reach our editorial desk or subscribe to the Digital e-Paper?"
                  : "સંપાદકીય વિભાગનો સંપર્ક કરવા માંગો છો અથવા ડિજિટલ ઇ-પેપર સબ્સ્ક્રિપ્શન લેવા માંગો છો?"}
              </p>
              <p className="text-xs text-slate-600">
                {isEn
                  ? "Explore our full 10-page weekly e-Paper edition or contact our Mumbai office."
                  : "અમારું 10 પાનાનું ડિજિટલ ઈ-પેપર વાંચો અથવા મુંબઈ ઑફિસનો સંપર્ક કરો."}
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                href="/epaper"
                className="rounded-lg bg-[#016BB7] px-4 py-2 text-xs font-bold text-white hover:bg-[#0B3558]"
              >
                {isEn ? "Read e-Paper" : "ઈ-પેપર વાંચો"}
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-[#016BB7] px-4 py-2 text-xs font-bold text-[#016BB7] hover:bg-[#EBF4FB]"
              >
                {isEn ? "Contact Us" : "અમારો સંપર્ક કરો"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyClient() {
  const { lang } = useApp();
  const isEn = lang === "en";

  const sections = isEn
    ? [
        {
          title: "1. Information We Collect",
          body: "When you create a reader account, subscribe to the Vyapar Gujarati Digital e-Paper, or submit an inquiry via our Contact page, we may collect your name, username, email address, and basic preference settings (such as saved articles and language preference).",
        },
        {
          title: "2. How We Use Information & Payment Security",
          body: "Your information is strictly used to authenticate your reader account, deliver your ₹100/year e-Paper Digital Pass, and respond to support requests. All online subscription payments are processed securely through encrypted payment gateways; we never store your UPI PIN, CVV, or bank card numbers on our servers.",
        },
        {
          title: "3. Cookies & Essential Storage",
          body: "We use essential browser storage and HTTP-only session cookies to keep you signed in, remember your Hindi/English preference, and preserve your bookmarked articles across visits.",
        },
        {
          title: "4. Data Protection & Contact",
          body: "Saurashtra Trust (Janmabhoomi Group) does not sell, rent, or trade reader personal data to third-party marketers. For privacy inquiries or account deletion requests, please email editor@vyapargujarati.com.",
        },
      ]
    : [
        {
          title: "1. અમે કઈ માહિતી એકત્રિત કરીએ છીએ",
          body: "જ્યારે તમે રીડર એકાઉન્ટ બનાવો છો, વ્યાપાર ગુજરાતી જ્યારે તમે ડિજિટલ ઈ-પેપર પર સબ્સ્ક્રાઇબ કરો છો અથવા સંપર્ક ફોર્મ દ્વારા સંદેશ મોકલો છો, ત્યારે અમે તમારું નામ, વપરાશકર્તા નામ, ઇમેઇલ સરનામું અને તમારી વાંચન પસંદગીઓ (જેમ કે સાચવેલા લેખો અને ભાષા પસંદગીઓ) સંગ્રહિત કરીએ છીએ.",
        },
        {
          title: "2. માહિતી ઍક્સેસ અને ચુકવણી સુરક્ષા",
          body: "તમારી માહિતીનો ઉપયોગ ફક્ત તમારા રીડર એકાઉન્ટને પ્રમાણિત કરવા, ₹100/વર્ષનો ઈ-પેપર ડિજિટલ પાસ પ્રદાન કરવા અને સપોર્ટ વિનંતીઓનો જવાબ આપવા માટે થાય છે. તમામ ઓનલાઈન પેમેન્ટ્સ એન્ક્રિપ્ટેડ પેમેન્ટ ગેટવે દ્વારા પ્રોસેસ કરવામાં આવે છે; અમે તમારા UPI PIN અથવા કાર્ડની વિગતો અમારા સર્વર પર સ્ટોર કરતા નથી.",
        },
        {
          title: "3. કૂકીઝ અને જરૂરી સ્ટોરેજ",
          body: "અમે તમને લૉગ ઇન રાખવા, તમારી હિન્દી/અંગ્રેજી ભાષાની પસંદગીને યાદ રાખવા અને તમારા બુકમાર્ક કરેલા લેખોને સાચવવા માટે આવશ્યક બ્રાઉઝર સ્ટોરેજ અને સુરક્ષિત સત્ર કૂકીઝનો ઉપયોગ કરીએ છીએ.",
        },
        {
          title: "4. ડેટા સંરક્ષણ અને સંપર્ક",
          body: "સૌરાષ્ટ્ર ટ્રસ્ટ (જન્મભૂમિ ગ્રુપ) વાચકોનો વ્યક્તિગત ડેટા કોઈપણ તૃતીય પક્ષ સાથે વેચતો કે શેર કરતું નથી. કોઈપણ ગોપનીયતા પ્રશ્નો અથવા એકાઉન્ટ કાઢી નાખવાની વિનંતીઓ માટે editor@vyapargujarati.com પર ઇમેઇલ કરો.",
        },
      ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] px-6 py-7 text-white sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
            <ShieldCheck className="h-4 w-4" />
            <span>{isEn ? "Legal & Compliance" : "કાનૂની દસ્તાવેજ"}</span>
          </div>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
            {isEn ? "Privacy Policy" : "ગોપનીયતા નીતિ (Privacy Policy)"}
          </h1>
          <p className="mt-1 text-xs text-sky-100">
            {isEn
              ? "Saurashtra Trust • Janmabhoomi Group • Last updated: December 2026"
              : "સૌરાષ્ટ્ર ટ્રસ્ટ • જન્મભૂમિ જૂથ • છેલ્લું અપડેટ: ડિસેમ્બર 2026"}
          </p>
        </div>

        <div className="space-y-6 px-6 py-8 sm:px-8">
          {sections.map((sec) => (
            <section key={sec.title} className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
              <h2 className="text-base font-extrabold text-[#0B3558] sm:text-lg">{sec.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TermsPageClient() {
  const { lang } = useApp();
  const isEn = lang === "en";

  const sections = isEn
    ? [
        {
          title: "1. Acceptance of Terms",
          body: "By accessing or using the Vyapar Gujarati website and Digital e-Paper (operated by Saurashtra Trust / Janmabhoomi Group), you agree to be bound by these Terms & Conditions and all applicable Indian laws.",
        },
        {
          title: "2. Intellectual Property & Copyright",
          body: "All news reports, editorial columns, mandi rate tables, e-Paper broadsheet pages, photographs, and logos published on Vyapar Gujarati are the exclusive intellectual property of Saurashtra Trust. Unauthorized reproduction, scraping, or commercial redistribution without written permission is strictly prohibited.",
        },
        {
          title: "3. Digital e-Paper Subscription",
          body: "An active Vyapar Gujarati Annual Digital Pass (₹100/year) grants personal, non-transferable access to all 10 pages of the digital edition and archives. Sharing subscriber credentials across multiple commercial entities is not permitted.",
        },
        {
          title: "4. Limitation of Liability",
          body: "While our editorial team takes utmost care to verify market prices, corporate announcements, and policy updates, Saurashtra Trust shall not be liable for any direct or indirect financial losses arising from trading or investment decisions made using published content.",
        },
        {
          title: "5. Governing Law & Jurisdiction",
          body: "These Terms & Conditions are governed by the laws of India. Any disputes arising in connection with Vyapar Gujarati shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.",
        },
      ]
    : [
        {
          title: "1. શરતોની સ્વીકૃતિ",
          body: "સૌરાષ્ટ્ર ટ્રસ્ટ (જન્મભૂમિ ગ્રુપ) દ્વારા સંચાલિત વ્યાપાર ગુજરાતી વેબસાઈટ અને ડિજિટલ ઈ-પેપરનો ઉપયોગ કરીને તમે આ નિયમો અને શરતો અને ભારતના તમામ લાગુ કાયદાઓનું પાલન કરવા માટે સંમત થાઓ છો.",
        },
        {
          title: "2. બૌદ્ધિક સંપત્તિ અને કૉપિરાઇટ",
          body: "વ્યાપાર ગુજરાતી સૌરાષ્ટ્ર ટ્રસ્ટ પર પ્રકાશિત તમામ સમાચારો, તંત્રી લેખો, મંડી કિંમત કોષ્ટકો, ઈ-પેપર પેજ, ફોટા અને લોગો એ સૌરાષ્ટ્ર ટ્રસ્ટની બૌદ્ધિક સંપત્તિ છે. લેખિત પરવાનગી વિના તેમનું વાણિજ્યિક પ્રજનન અથવા વિતરણ સખત પ્રતિબંધિત છે.",
        },
        {
          title: "3. ડિજિટલ ઈ-પેપર સબ્સ્ક્રિપ્શન",
          body: "₹100/વર્ષનો ડિજિટલ પાસ વાચકને 10-પાનું ઇ-પેપર અને આર્કાઇવના વ્યક્તિગત વાંચન માટે હકદાર બનાવે છે. સભ્યપદ લોગિન વિગતોના વાણિજ્યિક શેરિંગની પરવાનગી નથી.",
        },
        {
          title: "4. જવાબદારીની મર્યાદા",
          body: "જો કે અમારો તંત્રી વિભાગ બજારની ભાવનાઓ અને કોર્પોરેટ માહિતીને ચકાસવા માટેના તમામ પ્રયાસો કરે છે, તેમ છતાં પ્રકાશિત માહિતીના આધારે લીધેલા કોઈપણ વેપાર અથવા રોકાણના નિર્ણયથી થતા નફા કે નુકસાન માટે સૌરાષ્ટ્ર ટ્રસ્ટ જવાબદાર રહેશે નહીં.",
        },
        {
          title: "5. ન્યાયિક અધિકારક્ષેત્ર",
          body: "આ નિયમો અને શરતો ભારતીય કાયદાઓ દ્વારા સંચાલિત છે. કોઈપણ વિવાદના કિસ્સામાં, ન્યાયિક અધિકારક્ષેત્ર માત્ર મુંબઈ (મહારાષ્ટ્ર)ની અદાલતોને આધીન રહેશે.",
        },
      ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] px-6 py-7 text-white sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
            <Scale className="h-4 w-4" />
            <span>{isEn ? "Legal & Regulatory" : "કાનૂની નિયમો"}</span>
          </div>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
            {isEn ? "Terms & Conditions" : "ઉપયોગની શરતો (Terms & Conditions)"}
          </h1>
          <p className="mt-1 text-xs text-sky-100">
            {isEn
              ? "Saurashtra Trust • Janmabhoomi Group • Mumbai Jurisdiction"
              : "સૌરાષ્ટ્ર ટ્રસ્ટ • જન્મભૂમિ સમૂહ • મુંબઈ અધિકારક્ષેત્ર"}
          </p>
        </div>

        <div className="space-y-6 px-6 py-8 sm:px-8">
          {sections.map((sec) => (
            <section key={sec.title} className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0">
              <h2 className="text-base font-extrabold text-[#0B3558] sm:text-lg">{sec.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{sec.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPageClient() {
  const { lang } = useApp();
  const isEn = lang === "en";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] px-6 py-7 text-white sm:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
            <AlertTriangle className="h-4 w-4" />
            <span>{isEn ? "Editorial & Market Notice" : "સંપાદકીય અને બજાર માહિતી"}</span>
          </div>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
            {isEn ? "Disclaimer" : "અસ્વીકરણ (Disclaimer)"}
          </h1>
        </div>

        <div className="space-y-5 px-6 py-8 text-sm leading-relaxed text-slate-700 sm:px-8 sm:text-base">
          <p>
            {isEn
              ? "All stock market indices, bullion quotes (Gold/Silver), cotton, textile, grain, and regional mandi rates published on Vyapar Gujarati are compiled strictly for informational and journalistic purposes."
              : "વ્યાપાર ગુજરાતી શેરબજાર ઇન્ડેક્સ, બુલિયન (સોના-ચાંદી), કપાસ, કાપડ, અનાજ અને બજાર કિંમતો પર પ્રકાશિત માહિતી માત્ર માહિતી અને પત્રકારત્વના હેતુ માટે છે."}
          </p>
          <p>
            {isEn
              ? "Vyapar Gujarati and Saurashtra Trust do not provide SEBI-registered investment, trading, or tax advisory services. Readers are strongly advised to verify live spot/exchange rates and consult certified financial advisors before executing any commercial or investment transaction."
              : "વ્યાપાર ગુજરાતી અથવા સૌરાષ્ટ્ર ટ્રસ્ટ સેબી-રજિસ્ટર્ડ રોકાણ, વેપાર અથવા કર સલાહ પ્રદાન કરતું નથી. વાસ્તવિક સ્પોટ રેટ ચકાસો અને કોઈપણ વેપાર અથવા રોકાણના નિર્ણયો લેતા પહેલા તમારા પ્રમાણિત નાણાકીય સલાહકારની સલાહ લો."}
          </p>
          <p>
            {isEn
              ? "Links to sister publications within the Janmabhoomi Group or external official resources are provided for reader convenience. Saurashtra Trust maintains independent editorial standards across each publication."
              : "વાચકોની સુવિધા માટે જન્મભૂમિ ગ્રૂપના સિસ્ટર પબ્લિકેશન્સ અથવા બાહ્ય વેબસાઇટ્સની લિંક્સ આપવામાં આવી છે."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ContactPageClient() {
  const { lang } = useApp();
  const isEn = lang === "en";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="overflow-hidden rounded-2xl border border-[#C5DDF0] bg-white shadow-sm">
        <div className="bg-gradient-to-r from-[#0B3558] to-[#016BB7] px-6 py-7 text-white sm:px-8">
          <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
            {isEn ? "Editorial & Reader Desk" : "સંપાદકીય અને રીડર સપોર્ટ"}
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
            {isEn ? "Contact Vyapar Gujarati" : "સંપર્ક (Contact Us)"}
          </h1>
          <p className="mt-1 text-xs text-sky-100 sm:text-sm">
            {isEn
              ? "Reach out to the Saurashtra Trust / Janmabhoomi Group office in Mumbai for news tips, e-Paper support, or advertising."
              : "સમાચાર, ઈ-પેપર સબ્સ્ક્રિપ્શન સહાય અથવા જાહેરાત સંબંધિત માહિતી માટે મુંબઈ ઑફિસનો સંપર્ક કરો."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          {/* Left Office Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#C5DDF0] bg-[#F8FBFE] p-5">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#016BB7]" />
                <div>
                  <h2 className="text-sm font-extrabold text-[#0B3558]">
                    {isEn ? "Head Office — Janmabhoomi Group" : "મુખ્ય કાર્યાલય - જન્મભૂમિ ગ્રુપ"}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {isEn
                      ? "Janmabhoomi Bhavan, Janmabhoomi Marg, Fort, Mumbai - 400001, Maharashtra, India"
                      : "જન્મભૂમિ ભવન, જન્મભૂમિ માર્ગ, ફોર્ટ, મુંબઈ - 400001, મહારાષ્ટ્ર, ભારત"}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 p-5 text-xs">
              <div className="flex items-center gap-2.5 text-slate-700">
                <Mail className="h-4 w-4 shrink-0 text-[#016BB7]" />
                <div>
                  <span className="font-bold text-[#0B3558]">
                    {isEn ? "Editorial Desk: " : "સંપાદકીય ઇમેઇલ: "}
                  </span>
                  <a href="mailto:editor@vyapargujarati.com" className="text-[#016BB7] hover:underline">
                    editor@vyapargujarati.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <FileText className="h-4 w-4 shrink-0 text-[#016BB7]" />
                <div>
                  <span className="font-bold text-[#0B3558]">
                    {isEn ? "e-Paper & Subscription Support: " : "ઇ-પેપર અને સબ્સ્ક્રિપ્શન સપોર્ટ: "}
                  </span>
                  <a href="mailto:support@vyapargujarati.com" className="text-[#016BB7] hover:underline">
                    support@vyapargujarati.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-slate-700">
                <MapPin className="h-4 w-4 shrink-0 text-[#016BB7]" />
                <span>
                  {isEn ? "Official Handle: @janmabhoomigroup" : "સત્તાવાર હેન્ડલ: @janmabhoomigroup"}
                </span>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 lg:col-span-7">
            <h2 className="text-base font-extrabold text-[#0B3558]">
              {isEn ? "Send us a Message" : "અમને મેસેજ કરો"}
            </h2>
            {submitted ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span>
                    {isEn ? "Thank you! Message received." : "આભાર! તમારો સંદેશ પ્રાપ્ત થયો છે."}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-emerald-800">
                  {isEn
                    ? "Our Mumbai editorial / reader support team will respond to your email shortly."
                    : "અમારી મુંબઈ સંપાદકીય અને રીડર સપોર્ટ ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                  className="mt-3 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  {isEn ? "Send Another Message" : "બીજો સંદેશ મોકલો"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {isEn ? "Your Name" : "તમારું નામ"}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isEn ? "Enter full name" : "પૂરું નામ લખો"}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {isEn ? "Email Address" : "ઇમેઇલ સરનામું"}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isEn ? "Subject" : "વિષય"}
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={isEn ? "e-Paper, News Tip, or Advertising" : "ઈ-પેપર, સમાચાર અથવા જાહેરાત"}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {isEn ? "Message" : "સંદેશ"}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={isEn ? "Write your message here..." : "તમારો સંદેશ અહીં લખો..."}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-[#016BB7] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#016BB7] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#0B3558]"
                >
                  <Send className="h-4 w-4" />
                  <span>{isEn ? "Submit Message" : "સંદેશ મોકલો"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
