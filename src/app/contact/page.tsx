import React from "react";
import type { Metadata } from "next";
import { ContactPageClient } from "@/components/shared/PolicyAndAboutPages";

export const metadata: Metadata = {
  title: "સંપર્ક (Contact Us)",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
