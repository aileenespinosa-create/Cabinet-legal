import type { Metadata } from "next";
import InversionExtranjeraPage from "@/components/InversionExtranjeraPage";

export const metadata: Metadata = {
  title: "Foreign Investment Lawyers in the Dominican Republic",
  description:
    "Legal counsel for foreign investors in the Dominican Republic: company structuring and incorporation, investment registration, M&A, permits and representation in disputes.",
  alternates: {
    canonical: "https://cabinetlegal.com.do/en/inversion-extranjera",
    languages: {
      "x-default": "https://cabinetlegal.com.do/inversion-extranjera",
      "es-DO": "https://cabinetlegal.com.do/inversion-extranjera",
      en: "https://cabinetlegal.com.do/en/inversion-extranjera",
      fr: "https://cabinetlegal.com.do/fr/inversion-extranjera",
    },
  },
};

export default function InversionExtranjeraPageEN() {
  return <InversionExtranjeraPage lang="en" />;
}
