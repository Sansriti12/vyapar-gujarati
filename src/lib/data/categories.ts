import type { CategoryMeta, CategorySlug } from "@/lib/types";

export const VYAPAR_CATEGORIES: CategoryMeta[] = [
  {
    id: "cat-mukhya-samachar",
    slug: "mukhya-samachar",
    nameHi: "મુખ્ય સમાચાર",
    nameEn: "Main News",
    descriptionHi: "રાષ્ટ્રીય અને આંતરરાષ્ટ્રીય વેપાર, નીતિ અને મુખ્ય આર્થિક સમાચાર",
    showInNav: true,
  },
  {
    id: "cat-udyog",
    slug: "udyog",
    nameHi: "ઉદ્યોગ",
    nameEn: "Industry",
    descriptionHi: "ઉદ્યોગ જગત, ચેમ્બર્સ ઓફ કોમર્સ, એમએસએમઈ અને બેંકિંગ નીતિ સમાચાર",
    showInNav: true,
  },
  {
    id: "cat-corporate",
    slug: "corporate",
    nameHi: "શેર બજાર / કોર્પોરેટ",
    nameEn: "Markets & Corporate",
    descriptionHi: "શેર બજાર, સેબી નિયમો, આઈપીઓ, બોન્ડ અને મોટા ઔદ્યોગિક સમૂહોની ખબરો",
    showInNav: true,
  },
  {
    id: "cat-company-news",
    slug: "company-news",
    nameHi: "કંપની સમાચાર",
    nameEn: "Company News",
    descriptionHi: "લિસ્ટેડ કંપનીઓના ત્રિમાસિક પરિણામો, સોદા અને નિયમનકારી અપડેટ્સ",
    showInNav: false,
  },
  {
    id: "cat-commodity",
    slug: "commodity",
    nameHi: "કોમોડિટી",
    nameEn: "Commodities",
    descriptionHi: "કપાસ, તેલીબિયાં, જીરું-મસાલા, કઠોળ, સોના-ચાંદી અને મંડી ભાવનું વિશ્લેષણ",
    showInNav: true,
  },
  {
    id: "cat-textile",
    slug: "textile",
    nameHi: "ટેક્સટાઇલ",
    nameEn: "Textiles",
    descriptionHi: "પાવરલૂમ, યાર્ન, સુરત કાપડ બજાર, અમદાવાદ મિલો અને ટેક્સટાઇલ નિકાસ સમાચાર",
    showInNav: true,
  },
  {
    id: "cat-vyapar-textile",
    slug: "vyapar-textile",
    nameHi: "વ્યાપાર ટેક્સટાઇલ",
    nameEn: "Vyapar Textile",
    descriptionHi: "હોલસેલ કાપડ વેપાર, સાડી-ડ્રેસ મટિરિયલ, સૂટિંગ-શર્ટિંગ અને સીઝનલ માગ",
    showInNav: false,
  },
  {
    id: "cat-editorial-hi",
    slug: "editorial",
    nameHi: "અગ્રલેખ",
    nameEn: "Editorial",
    descriptionHi: "આર્થિક નીતિઓ અને બજારની દિશા પર તંત્રીલેખ વિશ્લેષણ",
    showInNav: true,
  },
  {
    id: "cat-columns-hi",
    slug: "columns",
    nameHi: "કટાર લેખ",
    nameEn: "Columns",
    descriptionHi: "બજાર નિષ્ણાતો અને વરિષ્ઠ આર્થિક પત્રકારોની વિશેષ કટાર",
    showInNav: false,
  },
  {
    id: "cat-budget",
    slug: "budget",
    nameHi: "બજેટ અને ટેક્સ",
    nameEn: "Budget & Tax",
    descriptionHi: "કેન્દ્રીય બજેટ, જીએસટી, આવકવેરો, આયાત-નિકાસ ડ્યૂટી અને કર સુધારા",
    showInNav: true,
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return VYAPAR_CATEGORIES.find((c) => c.slug === slug);
}

export const NAV_CATEGORIES = VYAPAR_CATEGORIES.filter((c) => c.showInNav);

export const EXPLORER_TAB_SLUGS: ("all" | CategorySlug)[] = [
  "all",
  "textile",
  "vyapar-textile",
  "commodity",
  "udyog",
  "budget",
];
