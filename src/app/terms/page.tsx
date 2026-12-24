import React from "react";
import type { Metadata } from "next";
import { TermsPageClient } from "@/components/shared/PolicyAndAboutPages";

export const metadata: Metadata = {
  title: "ઉપયોગની શરતો (Terms & Conditions)",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
