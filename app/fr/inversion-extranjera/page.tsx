import type { Metadata } from "next";
import InversionExtranjeraPage from "@/components/InversionExtranjeraPage";

export const metadata: Metadata = {
  title: "Avocats en Investissement Étranger en République Dominicaine",
  description:
    "Conseil juridique aux investisseurs étrangers en République dominicaine : structuration et constitution de sociétés, enregistrement de l'investissement, fusions-acquisitions, permis et défense en cas de litige.",
  alternates: {
    canonical: "https://cabinetlegal.com.do/fr/inversion-extranjera",
    languages: {
      "x-default": "https://cabinetlegal.com.do/inversion-extranjera",
      "es-DO": "https://cabinetlegal.com.do/inversion-extranjera",
      en: "https://cabinetlegal.com.do/en/inversion-extranjera",
      fr: "https://cabinetlegal.com.do/fr/inversion-extranjera",
    },
  },
};

export default function InversionExtranjeraPageFR() {
  return <InversionExtranjeraPage lang="fr" />;
}
