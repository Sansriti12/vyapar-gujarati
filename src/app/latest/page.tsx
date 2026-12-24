import React from "react";
import type { Metadata } from "next";
import { getLatestArticles } from "@/lib/data/provider";
import { LatestNewsClient } from "@/components/home/LatestNewsClient";

export const metadata: Metadata = {
  title: "તાજા સમાચાર (Latest Business News)",
  description: "વ્યાપાર ગુજરાતી પર પ્રકાશિત તમામ તાજા આર્થિક, શેર બજાર, મંડી, ટેક્સટાઇલ અને કોર્પોરેટ સમાચાર.",
  alternates: { canonical: "/latest" },
};

export default async function LatestPage() {
  const articles = await getLatestArticles(30);
  return <LatestNewsClient articles={articles} />;
}
