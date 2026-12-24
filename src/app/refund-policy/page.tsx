import React from "react";
import type { Metadata } from "next";
import { InfoPageLayout } from "@/components/shared/InfoPageLayout";

export const metadata: Metadata = {
  title: "રિફંડ પોલિસી (Refund Policy)",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <InfoPageLayout eyebrow="સભ્યપદ નીતિ" title="રિફંડ અને રદ કરવાની નીતિ (Refund Policy)">
      <p>
        વ્યાપાર ગુજરાતી ડિજિટલ ઈ-પેપરનું વાર્ષિક સબ્સ્ક્રિપ્શન (₹100/વર્ષ) એ એક ડિજિટલ પ્રોડક્ટ છે જે ચુકવણી સફળ થયા પછી તરત જ સક્રિય થઈ જાય છે.
      </p>
      <p>
        જો ટેક્નિકલ ભૂલને કારણે એક જ ખાતામાંથી બે વાર ચુકવણી કાપવામાં આવી હોય, તો કૃપા કરીને 7 કાર્યકારી દિવસોમાં રિફંડ કરો <strong>support@vyapargujarati.com</strong> તમારા વ્યવહાર ID સાથે અમારો સંપર્ક કરો—વેરિફિકેશન પછી વધારાની રકમ રિફંડ કરવામાં આવશે.
      </p>
    </InfoPageLayout>
  );
}
