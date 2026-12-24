import React from "react";
import type { Metadata } from "next";
import { SubscribePageClient } from "@/components/subscribe/SubscribePageClient";

export const metadata: Metadata = {
  title: "ઈ-પેપર વાર્ષિક સબ્સ્ક્રિપ્શન (₹100/વર્ષ) — વ્યાપાર ગુજરાતી",
  description:
    "માત્ર ₹100/વર્ષ વ્યાપાર ગુજરાતી બધા 10 ઇ-પેપર પૃષ્ઠો, 30-દિવસ આર્કાઇવ, જાહેરાત-મુક્ત વાંચન અને દૈનિક WhatsApp મંડી બુલેટિન અનલૉક કરો.",
  alternates: { canonical: "/subscribe" },
};

export default function SubscribePage() {
  return <SubscribePageClient />;
}
