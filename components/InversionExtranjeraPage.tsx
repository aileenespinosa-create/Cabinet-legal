import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import FaqAccordion from "@/components/FaqAccordion";
import { buildFaqSchema } from "@/components/faqSchema";
import GuideBanner from "@/components/GuideBanner";
import { CONSULT_HREF, SERVICES, serviceHref, type Lang } from "@/lib/services";

// Foreign investment landing page (ES / EN / FR).
// Positioning: investment, corporate structure and protection in disputes.
// Real estate is one service among others, never the headline.

type Card = { title: string; text: string };
type Area = { serviceId: string; title: string; text: string };
type Faq = { question: string; answer: string };

type Copy = {
  heroAlt: string;
  h1: string;
  heroText: string;
  consult: string;
  whatsapp: string;
  whatsappText: string;
  riskKicker: string;
  riskTitle: string;
  riskText: string;
  workKicker: string;
  workTitle: string;
  workText: string;
  stepLabel: string;
  steps: [Card, Card, Card];
  areasKicker: string;
  areasTitle: string;
  areasIntro: string;
  areas: Area[];
  more: string;
  lawKicker: string;
  lawTitle: string;
  lawText: string;
  registrationLink: string;
  registrationHref: string;
  incentivesKicker: string;
  incentivesTitle: string;
  incentivesText: string;
  propertyKicker: string;
  propertyTitle: string;
  propertyText1: string;
  propertyText2a: string;
  propertyText2b: string;
  propertyCta: string;
  costKicker: string;
  costTitle: string;
  costText: string;
  costCta: string;
  finalTitle: string;
  finalText: string;
  faqs: Faq[];
};

const COPY: Record<Lang, Copy> = {
  es: {
    heroAlt: "Abogados para inversionistas extranjeros en República Dominicana",
    h1: "Invierta en República Dominicana con la protección legal que su inversión merece",
    heroText:
      "Acompañamos a inversionistas y empresas extranjeras en cada etapa legal de su inversión: estructura y constitución de la sociedad, registro de la inversión, contratos, permisos y, si surge un conflicto, su defensa ante los tribunales.",
    consult: "Solicitar consulta",
    whatsapp: "Escribir por WhatsApp",
    whatsappText:
      "Hola, soy inversionista extranjero y me gustaría recibir orientación legal sobre una inversión en República Dominicana.",
    riskKicker: "Riesgo frecuente",
    riskTitle: "Invertir en otro país conlleva riesgos que no siempre son visibles.",
    riskText:
      "Socios locales sin acuerdos por escrito, sociedades mal estructuradas, inversiones sin registrar, permisos incompletos o contratos que no prevén cómo resolver un conflicto pueden convertir una buena inversión en un litigio costoso.",
    workKicker: "Nuestro trabajo",
    workTitle: "Asistencia legal completa, de la estructura a la defensa.",
    workText:
      "En Cabinet Legal diseñamos la estructura de su inversión, redactamos y negociamos los contratos, gestionamos registros y permisos, y defendemos sus derechos si surge una disputa con socios, proveedores o autoridades. Un socio del despacho dirige cada expediente, en español, inglés o francés.",
    stepLabel: "Paso",
    steps: [
      {
        title: "Estructuración",
        text: "Definimos la vía adecuada para su inversión: sociedad nueva, compra de una empresa existente, entrada como socio o estructura patrimonial, con su pacto de socios.",
      },
      {
        title: "Registro y cumplimiento",
        text: "Registramos la inversión extranjera, obtenemos los permisos y licencias de su actividad y dejamos en regla sus obligaciones societarias y fiscales.",
      },
      {
        title: "Protección y litigios",
        text: "Damos seguimiento legal continuo y, si surge un conflicto, lo representamos en negociación, arbitraje o ante los tribunales dominicanos.",
      },
    ],
    areasKicker: "Qué cubre nuestra asesoría",
    areasTitle: "Todo lo que su inversión necesita, en un mismo despacho.",
    areasIntro:
      "Coordinamos cada área desde el inicio para que su inversión no dependa de varios asesores que no se hablan entre sí.",
    areas: [
      { serviceId: "corporativo", title: "Sociedades y pactos de socios", text: "Constitución, gobierno corporativo, aumentos de capital y acuerdos entre socios." },
      { serviceId: "fusiones", title: "Fusiones y adquisiciones", text: "Debida diligencia legal, negociación y cierre de la compra de empresas o participaciones." },
      { serviceId: "permisologia", title: "Permisos y licencias", text: "Permisos sectoriales, ambientales y municipales antes de operar." },
      { serviceId: "tributario", title: "Planificación fiscal", text: "Impuestos de la inversión, incentivos aplicables y defensa ante la DGII." },
      { serviceId: "residencia", title: "Residencia por inversión", text: "Residencia y permisos de trabajo para el inversionista y su equipo." },
      { serviceId: "litigacion", title: "Litigios y resolución de conflictos", text: "Conflictos societarios, contractuales y de cobro, en negociación, arbitraje o tribunales." },
    ],
    more: "Ver más",
    lawKicker: "Marco legal",
    lawTitle: "Ley 16-95 sobre Inversión Extranjera",
    lawText:
      "La Ley 16-95 y su reglamento de aplicación garantizan a la inversión extranjera el mismo tratamiento legal que a la inversión nacional, sin exigir autorización previa en la generalidad de los sectores ni un porcentaje mínimo de participación dominicana. Permite constituir o adquirir empresas, comprar bienes y repatriar capital y utilidades, sujeto al registro de la inversión ante ProDominicana cuando corresponda.",
    registrationLink: "Guía: cómo registrar su inversión extranjera",
    registrationHref: "/blog/registro-inversion-extranjera-republica-dominicana",
    incentivesKicker: "Incentivos",
    incentivesTitle: "Incentivos fiscales: verificados antes de invertir",
    incentivesText:
      "República Dominicana ofrece regímenes de incentivos para sectores como turismo (Ley 158-01, administrada por CONFOTUR), zonas francas y energías renovables. Cada régimen tiene requisitos, plazos y alcance propios. Antes de que usted invierta, verificamos si su proyecto califica y qué beneficios reales obtendrá, porque muchos inversionistas los dan por supuestos sin confirmarlos.",
    propertyKicker: "Si su inversión incluye inmuebles",
    propertyTitle: "Debida diligencia técnica y ejecución legal, en un mismo proceso.",
    propertyText1:
      "Cuando la inversión incluye terrenos, locales o un proyecto inmobiliario, conviene verificar antes de firmar que el inmueble sea exactamente lo que se ofrece: título libre de cargas, linderos correctos y permisos en regla.",
    propertyText2a: "Para la verificación técnica trabajamos junto a",
    propertyText2b:
      ", firma especializada en debida diligencia inmobiliaria. Cabinet Legal estructura, negocia y ejecuta la operación desde el punto de vista legal.",
    propertyCta: "Ver Land Consulting DR",
    costKicker: "Costo",
    costTitle: "¿Cuánto cuesta la asesoría legal para su inversión?",
    costText:
      "El costo depende del tipo de inversión, de su monto y de la complejidad de la estructura legal requerida. Evaluamos cada caso de forma individual para ofrecerle un presupuesto preciso.",
    costCta: "Solicitar presupuesto",
    finalTitle: "Proteja su inversión antes de firmar",
    finalText:
      "Una vez firmado un contrato, entregado un depósito o constituida una sociedad sin los acuerdos adecuados, sus opciones legales se reducen. Consúltenos antes de comprometerse.",
    faqs: [
      {
        question: "¿Necesito un socio dominicano para invertir en República Dominicana?",
        answer:
          "No. La Ley 16-95 sobre Inversión Extranjera otorga a la inversión extranjera el mismo tratamiento que a la nacional. Un extranjero puede ser dueño del 100 % de una sociedad dominicana en la generalidad de los sectores, sin necesidad de residencia ni de un socio local.",
      },
      {
        question: "¿Tengo que registrar mi inversión extranjera?",
        answer:
          "El registro ante ProDominicana es el que le permite acreditar su inversión frente a las autoridades, por ejemplo para repatriar capital y utilidades o solicitar la residencia por inversión. El trámite tiene un plazo desde la entrada de la inversión, por eso conviene prepararlo desde el inicio.",
      },
      {
        question: "¿Qué pasa si tengo un conflicto con mi socio o con un proveedor?",
        answer:
          "Primero revisamos lo que dicen los estatutos, el pacto de socios y los contratos, que muchas veces prevén mediación o arbitraje. Si no hay acuerdo, lo representamos en arbitraje o ante los tribunales dominicanos, y le mantenemos informado en su idioma.",
      },
      {
        question: "¿Puedo gestionar mi inversión sin viajar a República Dominicana?",
        answer:
          "Sí. La mayoría de los trámites pueden hacerse mediante un poder especial apostillado otorgado a su abogado, quien lo representa en la constitución de la sociedad, la firma de contratos y los registros. Le reportamos cada etapa en español, inglés o francés.",
      },
    ],
  },
  en: {
    heroAlt: "Lawyers for foreign investors in the Dominican Republic",
    h1: "Invest in the Dominican Republic with the legal protection your investment deserves",
    heroText:
      "We guide foreign investors and companies through every legal stage of their investment: structuring and incorporating the company, registering the investment, contracts, permits and, if a dispute arises, defending them before Dominican courts.",
    consult: "Request a consultation",
    whatsapp: "Message us on WhatsApp",
    whatsappText:
      "Hello, I'm a foreign investor and would like legal guidance on an investment in the Dominican Republic.",
    riskKicker: "Common risk",
    riskTitle: "Investing abroad carries risks that are not always visible.",
    riskText:
      "Local partners with no written agreement, poorly structured companies, unregistered investments, missing permits or contracts that say nothing about how to resolve a dispute can turn a good investment into costly litigation.",
    workKicker: "What we do",
    workTitle: "Full legal support, from structure to defense.",
    workText:
      "At Cabinet Legal we design the structure of your investment, draft and negotiate the contracts, handle registrations and permits, and defend your rights if a dispute arises with partners, suppliers or authorities. A partner of the firm leads every matter, in English, Spanish or French.",
    stepLabel: "Step",
    steps: [
      {
        title: "Structuring",
        text: "We choose the right vehicle for your investment: a new company, the purchase of an existing business, entry as a shareholder or a holding structure, with its shareholders' agreement.",
      },
      {
        title: "Registration and compliance",
        text: "We register the foreign investment, obtain the permits and licenses your activity needs and keep your corporate and tax obligations in order.",
      },
      {
        title: "Protection and litigation",
        text: "We provide ongoing legal follow-up and, if a dispute arises, represent you in negotiation, arbitration or before Dominican courts.",
      },
    ],
    areasKicker: "What our advice covers",
    areasTitle: "Everything your investment needs, under one firm.",
    areasIntro:
      "We coordinate every area from day one, so your investment does not depend on several advisers who never talk to each other.",
    areas: [
      { serviceId: "corporativo", title: "Companies and shareholders' agreements", text: "Incorporation, corporate governance, capital increases and agreements between partners." },
      { serviceId: "fusiones", title: "Mergers and acquisitions", text: "Legal due diligence, negotiation and closing of company or share purchases." },
      { serviceId: "permisologia", title: "Permits and licenses", text: "Sector, environmental and municipal permits before you operate." },
      { serviceId: "tributario", title: "Tax planning", text: "Taxes on the investment, available incentives and defense before the tax authority (DGII)." },
      { serviceId: "residencia", title: "Residency by investment", text: "Residency and work permits for the investor and their team." },
      { serviceId: "litigacion", title: "Litigation and dispute resolution", text: "Shareholder, contract and collection disputes, in negotiation, arbitration or court." },
    ],
    more: "Learn more",
    lawKicker: "Legal framework",
    lawTitle: "Law 16-95 on Foreign Investment",
    lawText:
      "Law 16-95 and its implementing regulation grant foreign investment the same legal treatment as domestic investment, with no prior authorization in most sectors and no minimum Dominican ownership. Foreigners may incorporate or acquire companies, buy assets and repatriate capital and profits, subject to registering the investment with ProDominicana where applicable.",
    registrationLink: "Guide: how to register your foreign investment",
    registrationHref: "/en/blog/foreign-investment-registration-dominican-republic",
    incentivesKicker: "Incentives",
    incentivesTitle: "Tax incentives: verified before you invest",
    incentivesText:
      "The Dominican Republic offers incentive regimes for sectors such as tourism (Law 158-01, administered by CONFOTUR), free zones and renewable energy. Each regime has its own requirements, terms and scope. Before you invest, we check whether your project qualifies and what benefits it will actually receive, because many investors assume them without confirming.",
    propertyKicker: "If your investment includes real estate",
    propertyTitle: "Technical due diligence and legal execution, in one process.",
    propertyText1:
      "When the investment includes land, commercial premises or a development project, it pays to confirm before signing that the property is exactly what is being offered: a clean title, correct boundaries and permits in order.",
    propertyText2a: "For technical verification we work alongside",
    propertyText2b:
      ", a firm specialized in property due diligence. Cabinet Legal structures, negotiates and executes the transaction from a legal standpoint.",
    propertyCta: "Visit Land Consulting DR",
    costKicker: "Cost",
    costTitle: "How much does legal advice for your investment cost?",
    costText:
      "The cost depends on the type and size of the investment and on the complexity of the legal structure required. We assess each case individually to give you an accurate quote.",
    costCta: "Request a quote",
    finalTitle: "Protect your investment before you sign",
    finalText:
      "Once a contract is signed, a deposit is paid or a company is set up without the right agreements, your legal options narrow. Talk to us before you commit.",
    faqs: [
      {
        question: "Do I need a Dominican partner to invest in the Dominican Republic?",
        answer:
          "No. Law 16-95 on Foreign Investment gives foreign investment the same treatment as domestic investment. A foreigner can own 100% of a Dominican company in most sectors, without residency or a local partner.",
      },
      {
        question: "Do I have to register my foreign investment?",
        answer:
          "Registration with ProDominicana is what allows you to evidence your investment before the authorities, for example to repatriate capital and profits or to apply for residency by investment. There is a deadline counted from the date the investment enters the country, so it is best prepared from the start.",
      },
      {
        question: "What if I have a dispute with my partner or a supplier?",
        answer:
          "We first review the bylaws, the shareholders' agreement and the contracts, which often provide for mediation or arbitration. If no agreement is reached, we represent you in arbitration or before Dominican courts and keep you informed in your language.",
      },
      {
        question: "Can I manage my investment without traveling to the Dominican Republic?",
        answer:
          "Yes. Most steps can be handled through an apostilled special power of attorney granted to your lawyer, who represents you in incorporating the company, signing contracts and filing registrations. We report on every stage in English, Spanish or French.",
      },
    ],
  },
  fr: {
    heroAlt: "Avocats pour investisseurs étrangers en République dominicaine",
    h1: "Investissez en République dominicaine avec la protection juridique que votre investissement mérite",
    heroText:
      "Nous accompagnons les investisseurs et entreprises étrangers à chaque étape juridique de leur investissement : structuration et constitution de la société, enregistrement de l'investissement, contrats, permis et, en cas de litige, leur défense devant les tribunaux dominicains.",
    consult: "Demander une consultation",
    whatsapp: "Écrire sur WhatsApp",
    whatsappText:
      "Bonjour, je suis un investisseur étranger et je souhaite un accompagnement juridique pour un investissement en République dominicaine.",
    riskKicker: "Risque fréquent",
    riskTitle: "Investir à l'étranger comporte des risques qui ne sont pas toujours visibles.",
    riskText:
      "Des associés locaux sans accord écrit, des sociétés mal structurées, des investissements non enregistrés, des permis incomplets ou des contrats muets sur la résolution des litiges peuvent transformer un bon investissement en contentieux coûteux.",
    workKicker: "Notre travail",
    workTitle: "Un accompagnement juridique complet, de la structure à la défense.",
    workText:
      "Chez Cabinet Legal, nous concevons la structure de votre investissement, rédigeons et négocions les contrats, gérons enregistrements et permis, et défendons vos droits en cas de litige avec des associés, des fournisseurs ou l'administration. Un associé du cabinet dirige chaque dossier, en français, anglais ou espagnol.",
    stepLabel: "Étape",
    steps: [
      {
        title: "Structuration",
        text: "Nous choisissons le bon véhicule pour votre investissement : nouvelle société, rachat d'une entreprise existante, entrée au capital ou structure patrimoniale, avec son pacte d'associés.",
      },
      {
        title: "Enregistrement et conformité",
        text: "Nous enregistrons l'investissement étranger, obtenons les permis et licences de votre activité et tenons à jour vos obligations sociales et fiscales.",
      },
      {
        title: "Protection et contentieux",
        text: "Nous assurons un suivi juridique continu et, en cas de litige, vous représentons en négociation, en arbitrage ou devant les tribunaux dominicains.",
      },
    ],
    areasKicker: "Ce que couvre notre conseil",
    areasTitle: "Tout ce dont votre investissement a besoin, dans un seul cabinet.",
    areasIntro:
      "Nous coordonnons chaque domaine dès le départ, pour que votre investissement ne dépende pas de plusieurs conseillers qui ne se parlent pas.",
    areas: [
      { serviceId: "corporativo", title: "Sociétés et pactes d'associés", text: "Constitution, gouvernance, augmentations de capital et accords entre associés." },
      { serviceId: "fusiones", title: "Fusions et acquisitions", text: "Audit juridique, négociation et closing de rachats de sociétés ou de parts." },
      { serviceId: "permisologia", title: "Permis et licences", text: "Permis sectoriels, environnementaux et municipaux avant d'exercer." },
      { serviceId: "tributario", title: "Planification fiscale", text: "Fiscalité de l'investissement, incitations applicables et défense devant la DGII." },
      { serviceId: "residencia", title: "Résidence par investissement", text: "Résidence et permis de travail pour l'investisseur et son équipe." },
      { serviceId: "litigacion", title: "Contentieux et règlement des litiges", text: "Litiges entre associés, contractuels et de recouvrement, en négociation, arbitrage ou au tribunal." },
    ],
    more: "En savoir plus",
    lawKicker: "Cadre juridique",
    lawTitle: "Loi 16-95 sur l'investissement étranger",
    lawText:
      "La loi 16-95 et son règlement d'application accordent à l'investissement étranger le même traitement qu'à l'investissement national, sans autorisation préalable dans la plupart des secteurs ni participation dominicaine minimale. Elle permet de constituer ou d'acquérir des sociétés, d'acheter des biens et de rapatrier capital et bénéfices, sous réserve de l'enregistrement de l'investissement auprès de ProDominicana le cas échéant.",
    registrationLink: "Guide : enregistrer votre investissement étranger",
    registrationHref: "/fr/blog/enregistrement-investissement-etranger-republique-dominicaine",
    incentivesKicker: "Incitations",
    incentivesTitle: "Incitations fiscales : vérifiées avant d'investir",
    incentivesText:
      "La République dominicaine offre des régimes d'incitations pour des secteurs comme le tourisme (loi 158-01, administrée par CONFOTUR), les zones franches et les énergies renouvelables. Chaque régime a ses propres conditions, durées et portée. Avant que vous n'investissiez, nous vérifions si votre projet est éligible et quels avantages réels il obtiendra, car beaucoup d'investisseurs les tiennent pour acquis sans les confirmer.",
    propertyKicker: "Si votre investissement comprend de l'immobilier",
    propertyTitle: "Audit technique et exécution juridique, dans un même processus.",
    propertyText1:
      "Lorsque l'investissement comprend un terrain, des locaux ou un projet de promotion, il est prudent de vérifier avant de signer que le bien correspond exactement à l'offre : titre libre de charges, limites correctes et permis en règle.",
    propertyText2a: "Pour la vérification technique, nous travaillons avec",
    propertyText2b:
      ", cabinet spécialisé en audit immobilier. Cabinet Legal structure, négocie et exécute l'opération sur le plan juridique.",
    propertyCta: "Voir Land Consulting DR",
    costKicker: "Coût",
    costTitle: "Combien coûte le conseil juridique pour votre investissement ?",
    costText:
      "Le coût dépend du type et du montant de l'investissement ainsi que de la complexité de la structure juridique requise. Nous évaluons chaque dossier individuellement pour vous remettre un devis précis.",
    costCta: "Demander un devis",
    finalTitle: "Protégez votre investissement avant de signer",
    finalText:
      "Une fois un contrat signé, un acompte versé ou une société constituée sans les bons accords, vos options juridiques se réduisent. Consultez-nous avant de vous engager.",
    faqs: [
      {
        question: "Ai-je besoin d'un associé dominicain pour investir en République dominicaine ?",
        answer:
          "Non. La loi 16-95 sur l'investissement étranger accorde à l'investissement étranger le même traitement qu'à l'investissement national. Un étranger peut détenir 100 % d'une société dominicaine dans la plupart des secteurs, sans résidence ni associé local.",
      },
      {
        question: "Dois-je enregistrer mon investissement étranger ?",
        answer:
          "L'enregistrement auprès de ProDominicana vous permet de justifier votre investissement devant l'administration, par exemple pour rapatrier capital et bénéfices ou demander la résidence par investissement. Un délai court à partir de l'entrée de l'investissement : mieux vaut le préparer dès le départ.",
      },
      {
        question: "Que faire en cas de litige avec mon associé ou un fournisseur ?",
        answer:
          "Nous examinons d'abord les statuts, le pacte d'associés et les contrats, qui prévoient souvent une médiation ou un arbitrage. À défaut d'accord, nous vous représentons en arbitrage ou devant les tribunaux dominicains et vous tenons informé dans votre langue.",
      },
      {
        question: "Puis-je gérer mon investissement sans me rendre en République dominicaine ?",
        answer:
          "Oui. La plupart des démarches peuvent se faire au moyen d'une procuration spéciale apostillée donnée à votre avocat, qui vous représente pour la constitution de la société, la signature des contrats et les enregistrements. Nous vous rendons compte de chaque étape en français, anglais ou espagnol.",
      },
    ],
  },
};

export default function InversionExtranjeraPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const consultHref = CONSULT_HREF[lang];
  const waHref = `https://wa.me/18295420615?text=${encodeURIComponent(t.whatsappText)}`;
  const faqSchema = buildFaqSchema(t.faqs);

  return (
    <main className="min-h-screen overflow-x-hidden pt-[96px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteHeader />

      {/* HERO */}
      <section className="container-legal py-10 md:py-20">
        <div className="card-legal overflow-hidden">
          <div className="relative flex min-h-[340px] items-end sm:min-h-[280px] md:min-h-[380px]">
            <Image
              src="/hero-legal.jpg"
              alt={t.heroAlt}
              fill
              className="object-cover object-[center_18%]"
            />
            <div className="hero-image-overlay absolute inset-0" />

            <div className="relative z-10 w-full p-5 md:p-10">
              <div className="eyebrow text-white/80">Cabinet Legal</div>
              <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl md:text-5xl">
                {t.h1}
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-white/90 md:text-lg">
                {t.heroText}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <Link href={consultHref} className="btn-primary-legal">
                  {t.consult}
                </Link>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-secondary-legal">
                  {t.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RIESGO / TRABAJO */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal grid gap-6 md:grid-cols-2">
          <div className="card-legal p-6 md:p-10">
            <div className="eyebrow">{t.riskKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.riskTitle}</h2>
            <p className="mt-4 text-[#5f6b76] leading-7">{t.riskText}</p>
          </div>
          <div className="card-legal p-6 md:p-10">
            <div className="eyebrow">{t.workKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.workTitle}</h2>
            <p className="mt-4 text-[#5f6b76] leading-7">{t.workText}</p>
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal grid gap-4 md:grid-cols-3">
          {t.steps.map((s, i) => (
            <div key={s.title} className="card-legal p-6">
              <div className="eyebrow">
                {t.stepLabel} {i + 1}
              </div>
              <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm text-[#5f6b76]">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÁREAS */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
          <div>
            <div className="eyebrow">{t.areasKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.areasTitle}</h2>
            <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            <p className="mt-6 text-[#5f6b76] leading-7">{t.areasIntro}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {t.areas.map((a) => {
              const service = SERVICES.find((s) => s.id === a.serviceId);
              return (
                <div key={a.serviceId} className="rounded-xl border border-[#e8ecef] p-4">
                  <div className="text-sm font-semibold text-[#0f2740]">{a.title}</div>
                  <p className="mt-2 text-sm text-[#5f6b76]">{a.text}</p>
                  {service && (
                    <Link
                      href={serviceHref(service, lang)}
                      className="mt-3 inline-block text-sm font-semibold text-[#0f2740] underline"
                    >
                      {t.more}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MARCO LEGAL E INCENTIVOS */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal grid gap-6 md:grid-cols-2">
          <div className="card-legal p-6 md:p-10">
            <div className="eyebrow">{t.lawKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.lawTitle}</h2>
            <p className="mt-4 text-[#5f6b76] leading-7">{t.lawText}</p>
            <Link
              href={t.registrationHref}
              className="mt-4 inline-block font-semibold text-[#0f2740] underline"
            >
              {t.registrationLink}
            </Link>
          </div>
          <div className="card-legal p-6 md:p-10">
            <div className="eyebrow">{t.incentivesKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.incentivesTitle}</h2>
            <p className="mt-4 text-[#5f6b76] leading-7">{t.incentivesText}</p>
          </div>
        </div>
      </section>

      {/* INMUEBLES: ALIANZA CON LAND CONSULTING DR */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
          <div>
            <div className="eyebrow">{t.propertyKicker}</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.propertyTitle}</h2>
            <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
          </div>
          <div className="space-y-5 text-[#5f6b76] leading-7">
            <p>{t.propertyText1}</p>
            <p>
              {t.propertyText2a}{" "}
              <a
                href="https://landconsultingdr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0f2740] underline"
              >
                Land Consulting DR
              </a>
              {t.propertyText2b}
            </p>
            <div className="pt-2">
              <a
                href="https://landconsultingdr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-legal"
              >
                {t.propertyCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <GuideBanner lang={lang} />

      {/* COSTO */}
      <section className="pb-12 md:pb-20">
        <div className="container-legal card-legal p-6 md:p-10">
          <div className="eyebrow">{t.costKicker}</div>
          <h2 className="mt-4 text-3xl font-semibold text-[#0f2740]">{t.costTitle}</h2>
          <p className="mt-4 text-[#5f6b76] leading-7 max-w-2xl">{t.costText}</p>
          <div className="mt-6">
            <Link href={consultHref} className="btn-primary-legal">
              {t.costCta}
            </Link>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={t.faqs} />

      {/* CTA FINAL */}
      <section className="pb-16 md:pb-20">
        <div className="container-legal card-legal p-6 md:p-12">
          <h2 className="text-3xl font-semibold text-[#0f2740]">{t.finalTitle}</h2>
          <p className="mt-4 text-[#5f6b76] max-w-2xl">{t.finalText}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href={consultHref} className="btn-primary-legal">
              {t.consult}
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-secondary-legal">
              {t.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
