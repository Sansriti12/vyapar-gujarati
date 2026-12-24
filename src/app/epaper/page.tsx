import React from "react";
import type { Metadata } from "next";
import { getEPaperEditions, getHomepageBundle } from "@/lib/data/provider";
import { EpaperViewerClient } from "@/components/epaper/EpaperViewerClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "વ્યાપાર ગુજરાતી ઈ-પેપર (ડિજિટલ વર્ઝન)",
  description:
    "વ્યાપાર ગુજરાતી નું 10-પાનાનું ઇન્ટરેક્ટિવ ઇ-પેપર વાંચો — Print View, Digital Text View અને દરરોજ PDF આર્કાઇવ સાથે.",
  alternates: { canonical: "/epaper" },
};

export default async function EpaperPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const initialPage = Math.max(1, parseInt(page || "1", 10) || 1);
  const [{ editions, dailyPdfs }, bundle] = await Promise.all([
    getEPaperEditions(),
    getHomepageBundle(),
  ]);

  return (
    <EpaperViewerClient
      editions={editions}
      dailyPdfs={dailyPdfs}
      initialPage={initialPage}
      articles={bundle.allArticles}
    />
  );
}
