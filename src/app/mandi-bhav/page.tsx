import React from "react";
import type { Metadata } from "next";
import { MandiTerminalClient } from "@/components/mandi/MandiTerminalClient";

export const metadata: Metadata = {
  title: "મંડી અને બુલિયન પ્રાઇસ ટર્મિનલ - સોનું, ચાંદી, કપાસ, સોયાબીન અને અનાજ",
  description:
    "મુંબઈ, સુરત, અમદાવાદ, રાજકોટ, જયપુર, ભીલવાડા અને ઈન્દોરની તાજા બુલિયન, કપાસ, યાર્ન, અનાજ અને તેલીબિયાંની મંડીમાં ભાવ જીવંત વલણ સાથે.",
  alternates: { canonical: "/mandi-bhav" },
};

export default function MandiBhavPage() {
  return <MandiTerminalClient />;
}
