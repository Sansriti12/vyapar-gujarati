import React from "react";
import type { Metadata } from "next";
import { AboutPageClient } from "@/components/shared/PolicyAndAboutPages";

export const metadata: Metadata = {
  title: "અમારા વિશે (About Us)",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
