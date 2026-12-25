import type { Metadata } from "next";
import InversionExtranjeraPage from "@/components/InversionExtranjeraPage";

export const metadata: Metadata = {
  title: "Abogados para inversionistas extranjeros en República Dominicana",
  description:
    "Asesoría legal al inversionista extranjero en República Dominicana: estructura y constitución de sociedades, registro de la inversión, fusiones y adquisiciones, permisos y defensa en litigios.",
  alternates: {
    canonical: "https://cabinetlegal.com.do/inversion-extranjera",
    languages: {
      "x-default": "https://cabinetlegal.com.do/inversion-extranjera",
      "es-DO": "https://cabinetlegal.com.do/inversion-extranjera",
      en: "https://cabinetlegal.com.do/en/inversion-extranjera",
      fr: "https://cabinetlegal.com.do/fr/inversion-extranjera",
    },
  },
};

export default function InversionExtranjeraPageES() {
  return <InversionExtranjeraPage lang="es" />;
}
