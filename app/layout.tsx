import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import SiteFooter from "@/components/SiteFooter";
import DocumentLang from "@/components/DocumentLang";
import Script from "next/script";
import type { Metadata } from "next";
import localFont from "next/font/local";

const lora = localFont({
  src: [
    { path: "./fonts/Lora-Variable.ttf", style: "normal" },
    { path: "./fonts/Lora-Italic-Variable.ttf", style: "italic" },
  ],
  variable: "--font-lora",
  display: "swap",
});

const sourceSans = localFont({
  src: [
    { path: "./fonts/SourceSans3-Variable.woff2", style: "normal", weight: "200 900" },
    { path: "./fonts/SourceSans3-Italic-Variable.woff2", style: "italic", weight: "200 900" },
  ],
  variable: "--font-sans-body",
  display: "swap",
});

const GA_MEASUREMENT_ID = "G-ZT4997QF5S";
const ADS_ID = "AW-18537019511";
const ADS_WHATSAPP = "-GSCCLL0gKodEPfwkYdF";
const ADS_EMAIL = "XfmUCLX0gKodEPfwkYdF";

export const metadata: Metadata = {
  metadataBase: new URL("https://cabinetlegal.com.do"),
  title: {
    default: "Cabinet Legal",
    template: "%s | Cabinet Legal",
  },
  description: "Firma de abogados en Santo Domingo, República Dominicana: litigios, resolución de conflictos, inversión extranjera, derecho corporativo y tributario, sucesiones y marcas.",
  icons: {
    icon: [
      { url: "/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: "1jdQouTr-rYz6fo1WmrcRM0I28aYgkUxWHacJUXmFlc",
  },
};

const legalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Cabinet Legal",
  url: "https://cabinetlegal.com.do",
  logo: "https://cabinetlegal.com.do/logo-cabinet-legal.jpg",
  image: "https://cabinetlegal.com.do/hero-legal.jpg",
  email: "info@cabinetlegal.com.do",
  telephone: "+1-809-221-7768",
  foundingDate: "2009",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Av. Pedro Henríquez Ureña No. 138, Torre Empresarial Reyna II, Suite 203, La Esperilla",
    addressLocality: "Santo Domingo de Guzmán",
    addressRegion: "Distrito Nacional",
    addressCountry: "DO",
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Cabinet+Legal+Torre+Empresarial+Reyna+II+Santo+Domingo",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Santo Domingo" },
    { "@type": "Country", name: "Dominican Republic" },
  ],
  priceRange: "$$",
  knowsLanguage: ["es", "en", "fr"],
  sameAs: [
    "https://www.instagram.com/cabinetlegalrd",
    "https://www.facebook.com/cabinetlegal/",
  ],
  memberOf: {
    "@type": "Organization",
    name: "IR Global",
    url: "https://irglobal.com",
  },
  knowsAbout: [
    "Litigation",
    "Dispute resolution",
    "Foreign investment",
    "Corporate law",
    "Mergers and acquisitions",
    "Tax law",
    "Estate planning and succession",
    "Trademarks and intellectual property",
  ],
  founder: [
    {
      "@type": "Person",
      name: "Aileen Espinosa",
      jobTitle: "Managing Partner",
    },
    {
      "@type": "Person",
      name: "Ellis Beato",
      jobTitle: "Founding Partner",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className={`${lora.variable} ${sourceSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(legalServiceSchema),
          }}
        />
        {/* Corrects the html lang attribute for /en and /fr subtrees so it
            matches the hreflang tags declared on each page. Runs as an
            inline blocking script (no dynamic rendering / no proxy needed)
            so every page keeps static generation. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(){var p=window.location.pathname;var l=p.indexOf('/en')===0?'en':p.indexOf('/fr')===0?'fr':'es';document.documentElement.lang=l;})();`,
          }}
        />
      </head>
      <body>
        <DocumentLang />
        {children}
        <SiteFooter />
        <WhatsAppButton />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            gtag('config', '${ADS_ID}');
            document.addEventListener('click', function (e) {
              var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
              if (!a) return;
              var h = a.getAttribute('href') || '';
              if (h.indexOf('wa.me/') !== -1 || h.indexOf('api.whatsapp.com') !== -1) {
                gtag('event', 'conversion', { send_to: '${ADS_ID}/${ADS_WHATSAPP}' });
                gtag('event', 'whatsapp_click', { link_url: h });
              } else if (h.indexOf('mailto:') === 0) {
                gtag('event', 'conversion', { send_to: '${ADS_ID}/${ADS_EMAIL}' });
                gtag('event', 'email_click', { link_url: h });
              }
            }, true);
          `}
        </Script>
      </body>
    </html>
  );
}
