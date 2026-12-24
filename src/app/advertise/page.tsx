import React from "react";
import type { Metadata } from "next";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";

export const metadata: Metadata = {
  title: "જાહેરાત (Advertise With Us)",
  alternates: { canonical: "/advertise" },
};

export default function AdvertisePage() {
  return (
    <InfoPageLayout eyebrow="બિઝનેસ જાહેરાત" title="વ્યાપાર ગુજરાતી સાથે જાહેરાત કરો">
      <p>
        ટેક્સટાઇલ મિલો, કોમોડિટી ટ્રેડર્સ, ઔદ્યોગિક મશીનરી, બેન્કિંગ અને B2B બ્રાન્ડ્સ માટે વ્યાપાર ગુજરાતી નિર્ણય લેતા ઉદ્યોગપતિઓ અને ઉદ્યોગસાહસિકો સુધી સીધા પહોંચવાનું તે અસરકારક માધ્યમ છે.
      </p>
      <p>
        પ્રિન્ટ ઈ-પેપર જેકેટ્સ, વેબસાઈટ ડિસ્પ્લે સ્લોટ્સ અને પ્રાયોજિત બજાર અહેવાલો માટે <strong>ads@vyapargujarati.com</strong> પર અમારો સંપર્ક કરો.
      </p>
    </InfoPageLayout>
  );
}
