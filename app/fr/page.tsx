import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import GuideBanner from "@/components/GuideBanner";
import ServicesAccordion from "@/components/ServicesAccordion";

export const metadata: Metadata = {
  title: "Cabinet d'Avocats en République Dominicaine : Contentieux et Investissement",
  description:
    "Cabinet Legal représente et conseille les investisseurs étrangers, entreprises et clients privés en contentieux, règlement des litiges, investissement étranger, droit des affaires, fusions-acquisitions et marques en République Dominicaine.",
  alternates: {
    canonical: "https://cabinetlegal.com.do/fr",
    languages: {
      "x-default": "https://cabinetlegal.com.do",
      "es-DO": "https://cabinetlegal.com.do",
      en: "https://cabinetlegal.com.do/en",
      fr: "https://cabinetlegal.com.do/fr",
    },
  },
};

export default function HomePageFR() {
  return (
    <main className="min-h-screen bg-[#fcfaf6] pt-[96px]">
      <SiteHeader />

      {/* HERO */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Cabinet d&apos;avocats à Saint-Domingue, République dominicaine
            </div>

            <h1 className="max-w-3xl text-[26px] font-light leading-[1.12] tracking-tight text-[#0f2740] sm:text-[34px] md:text-[44px] lg:text-[52px]">
              Nous protégeons ce que vous bâtissez en République dominicaine.
            </h1>

            <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />

            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-[#5f6b76] md:text-[17px]">
              Entreprises, investisseurs, familles et particuliers nous font
              confiance pour défendre leurs droits, régler leurs litiges,
              investir en toute sécurité et structurer leurs affaires :
              contentieux, investissement étranger, droit des affaires et
              fiscal, successions, marques et opérations immobilières. Un
              associé dirige votre
              dossier et, pour la plupart des démarches, peut agir par
              procuration sans que vous ayez à voyager.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/fr/consulta"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
              >
                Demander une consultation
              </Link>

              <a
                href="https://wa.me/18295420615?text=Bonjour%2C%20j%27ai%20visit%C3%A9%20le%20site%20de%20Cabinet%20Legal%20et%20je%20souhaite%20obtenir%20des%20renseignements."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
              >
                Nous écrire sur WhatsApp
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#66717c]">
              <div>Contentieux et règlement des litiges</div>
              <div>Investissement étranger</div>
              <div>Droit des affaires</div>
              <div>Propriété intellectuelle</div>
            </div>
          </div>

          <div className="card-legal overflow-hidden">
            <div className="relative aspect-[1808/1024]">
              <Image
                src="/hero-legal.jpg"
                alt="Avocats de Cabinet Legal conseillant des investisseurs étrangers en République Dominicaine"
                fill
                priority
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="bg-[#0f2740] p-6 text-white md:p-8">
                <div className="text-[10px] uppercase tracking-[0.24em] text-[#e9d3ab]">
                  Cabinet Legal
                </div>
                <div className="mt-3 max-w-xl text-[22px] font-light leading-[1.2] tracking-tight md:text-[30px]">
                  Attention directe, précision technique et vision
                  stratégique.
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIGURES */}
      <section className="pb-14 md:pb-20">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 border-y border-[#e6dece] py-8 md:grid-cols-4 md:py-10">
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">24 h</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Réponse d&apos;un associé, jours ouvrables</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">100%</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Démarches possibles par procuration, sans voyager</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">12</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Domaines d&apos;expertise</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">3</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Langues : français, anglais et espagnol</div>
            </div>
          </div>
        </div>
      </section>

      <GuideBanner lang="fr" />

      {/* PROBLÈME / SOLUTION */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-6 md:grid-cols-2 lg:px-8">
          <div className="card-legal p-6 md:p-9">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Problème fréquent
            </div>
            <h2 className="text-2xl font-light tracking-tight text-[#0f2740] md:text-3xl">
              De nombreuses entreprises opèrent sans protection juridique
              adéquate.
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              Des contrats mal structurés, des marques non déposées ou des
              décisions d&apos;affaires prises sans accompagnement juridique
              peuvent générer des litiges, des pertes financières et des
              risques inutiles.
            </p>
          </div>

          <div className="card-legal p-6 md:p-9">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Notre approche
            </div>
            <h2 className="text-2xl font-light tracking-tight text-[#0f2740] md:text-3xl">
              Un conseil clair, exécutif et orienté vers les résultats.
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              Chez Cabinet Legal, nous combinons stratégie, rigueur technique
              et implication directe des associés pour vous aider à protéger
              votre entreprise et à agir avec sécurité juridique dès le
              départ.
            </p>
          </div>
        </div>
      </section>

      <ServicesAccordion lang="fr" />

      {/* CONTENTIEUX */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Service phare
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Contentieux et règlement des litiges
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                Lorsqu&apos;un litige menace votre entreprise, votre investissement ou votre patrimoine, une stratégie contentieuse solide fait la différence entre protéger vos droits et les perdre.
              </p>
              <p>
                Nous représentons entreprises, investisseurs et particuliers dans les litiges civils, commerciaux et entre associés, le recouvrement de créances et l&apos;exécution de jugements étrangers, avec un associé à la tête de chaque dossier.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/fr/servicios/contentieux"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  Voir le service
                </Link>
                <Link
                  href="/fr/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Demander une évaluation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE PHARE */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Service phare
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Dépôt de marques en République Dominicaine
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                Déposer correctement votre marque dès le départ permet
                d&apos;éviter les refus, les litiges et la perte de droits
                sur votre identité commerciale.
              </p>
              <p>
                Nous évaluons la viabilité juridique de votre marque,
                définissons la stratégie adaptée et gérons l&apos;ensemble du
                processus auprès de l&apos;ONAPI.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/fr/servicios"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  Voir le service
                </Link>
                <Link
                  href="/fr/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Demander une évaluation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE INVESTISSEURS ÉTRANGERS */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Service phare
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Accompagnement juridique pour investisseurs étrangers
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                Si vous investissez en République dominicaine depuis
                l&apos;étranger, la bonne structure juridique fait la
                différence entre un investissement protégé et un litige
                coûteux : la société adaptée, l&apos;enregistrement de
                l&apos;investissement et des contrats bien rédigés.
              </p>
              <p>
                Nous constituons votre société, enregistrons votre
                investissement, examinons vos contrats et vous représentons
                devant les tribunaux en cas de litige. Pour les opérations
                immobilières, nous travaillons avec Land Consulting DR pour la
                vérification technique du bien.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/fr/inversion-extranjera"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  Voir le service
                </Link>
                <Link
                  href="/fr/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Demander une consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POURQUOI NOUS CHOISIR */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Cabinet Legal
            </div>
            <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
              Pourquoi travailler avec nous ?
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              Cabinet fondé en 2009 et dirigé par ses associés, Ellis Beato et
              Aileen Espinosa. Membre d&apos;IR Global, réseau international
              de cabinets d&apos;avocats.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Une équipe dirigée par un associé
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                Un associé dirige votre dossier dès la première consultation,
                avec le soutien d&apos;une excellente équipe d&apos;avocats
                spécialisés par domaine d&apos;expertise.
              </p>
            </div>

            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Vision d&apos;affaires
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                Nous comprenons le contexte commercial derrière chaque
                décision juridique.
              </p>
            </div>

            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Exécution rigoureuse
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                Nous privilégions la clarté, la structure et le suivi dans
                chaque dossier juridique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICE */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-2 md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Nos bureaux
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Cabinet d&apos;avocats à Saint-Domingue
              </h2>
              <p className="mt-5 leading-8 text-[#5f6b76]">
                Nous vous recevons sur rendez-vous dans nos bureaux de La Esperilla, à Saint-Domingue. Si vous résidez à l&apos;étranger, nous vous recevons par visioconférence et, pour la plupart des démarches, nous agissons par procuration sans que vous ayez à voyager.
              </p>
            </div>
            <dl className="grid gap-5 text-[15px] leading-7 text-[#5f6b76]">
              <div>
                <dt className="font-semibold text-[#0f2740]">Adresse</dt>
                <dd>Av. Pedro Henríquez Ureña n° 138, Torre Empresarial Reyna II, Suite 203, La Esperilla, Saint-Domingue, République dominicaine</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f2740]">Horaires</dt>
                <dd>Du lundi au vendredi, de 8 h 30 à 18 h (heure de Saint-Domingue)</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f2740]">Téléphone</dt>
                <dd>
                  <a href="tel:+18092217768" className="hover:text-[#0f2740]">
                    +1 809-221-7768
                  </a>
                </dd>
              </div>
              <div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Cabinet+Legal+Torre+Empresarial+Reyna+II+Santo+Domingo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-legal"
                >
                  Voir sur Google Maps
                </a>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="pb-16 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal p-6 md:p-12">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Consultation
            </div>
            <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
              Besoin d&apos;un accompagnement juridique ?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#5f6b76] md:text-lg">
              Nous pouvons évaluer votre situation et vous orienter vers la
              meilleure stratégie selon votre dossier, votre entreprise et
              vos objectifs.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:gap-4">
              <Link
                href="/fr/consulta"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
              >
                Demander une consultation
              </Link>
              <a
                href="https://wa.me/18295420615?text=Bonjour%2C%20j%27ai%20visit%C3%A9%20le%20site%20de%20Cabinet%20Legal%20et%20je%20souhaite%20obtenir%20des%20renseignements."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
              >
                Nous écrire sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
