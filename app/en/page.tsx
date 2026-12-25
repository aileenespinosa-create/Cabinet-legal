import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import GuideBanner from "@/components/GuideBanner";
import ServicesAccordion from "@/components/ServicesAccordion";

export const metadata: Metadata = {
  title: "Dominican Republic Law Firm: Litigation, Disputes & Foreign Investment",
  description:
    "Cabinet Legal represents and advises foreign investors, companies and private clients in litigation, dispute resolution, foreign investment, corporate law, M&A and trademarks in the Dominican Republic.",
  alternates: {
    canonical: "https://cabinetlegal.com.do/en",
    languages: {
      "x-default": "https://cabinetlegal.com.do",
      "es-DO": "https://cabinetlegal.com.do",
      en: "https://cabinetlegal.com.do/en",
      fr: "https://cabinetlegal.com.do/fr",
    },
  },
};

export default function HomePageEN() {
  return (
    <main className="min-h-screen bg-[#fcfaf6] pt-[96px]">
      <SiteHeader />

      {/* HERO */}
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
          <div>
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Law firm in Santo Domingo, Dominican Republic
            </div>

            <h1 className="max-w-3xl text-[26px] font-light leading-[1.12] tracking-tight text-[#0f2740] sm:text-[34px] md:text-[44px] lg:text-[52px]">
              We protect what you build in the Dominican Republic.
            </h1>

            <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />

            <p className="mt-8 max-w-2xl text-[16px] leading-8 text-[#5f6b76] md:text-[17px]">
              Companies, investors, families and individuals rely on us to
              defend their rights, resolve their disputes, invest safely and
              structure their businesses: litigation, foreign investment,
              corporate and tax law, estates, trademarks and real estate
              transactions. A partner
              leads your matter and, in most procedures, can act under a power
              of attorney so you never have to travel.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/en/consulta"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
              >
                Book a consultation
              </Link>

              <a
                href="https://wa.me/18295420615?text=Hello%2C%20I%20visited%20Cabinet%20Legal%20and%20would%20like%20guidance."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
              >
                Message us on WhatsApp
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#66717c]">
              <div>Litigation and dispute resolution</div>
              <div>Foreign investment</div>
              <div>Corporate law</div>
              <div>Intellectual property</div>
            </div>
          </div>

          <div className="card-legal overflow-hidden">
            <div className="relative aspect-[1808/1024]">
              <Image
                src="/hero-legal.jpg"
                alt="Cabinet Legal attorneys advising foreign investors in the Dominican Republic"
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
                  Direct attention, technical precision and strategic vision.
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
              <div className="mt-1 text-sm text-[#5f6b76]">A partner replies, on business days</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">100%</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Matters you can start by power of attorney, without traveling</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">12</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Specialized practice areas</div>
            </div>
            <div>
              <div className="text-3xl font-semibold text-[#0f2740] md:text-4xl">3</div>
              <div className="mt-1 text-sm text-[#5f6b76]">Languages: English, Spanish and French</div>
            </div>
          </div>
        </div>
      </section>

      <GuideBanner lang="en" />

      {/* PROBLEM / SOLUTION */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-6 md:grid-cols-2 lg:px-8">
          <div className="card-legal p-6 md:p-9">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              A common problem
            </div>
            <h2 className="text-2xl font-light tracking-tight text-[#0f2740] md:text-3xl">
              Many businesses operate without adequate legal protection.
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              Poorly structured contracts, unregistered trademarks or
              business decisions made without legal support can create
              disputes, financial losses and unnecessary risk.
            </p>
          </div>

          <div className="card-legal p-6 md:p-9">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Our approach
            </div>
            <h2 className="text-2xl font-light tracking-tight text-[#0f2740] md:text-3xl">
              Clear, executive advice focused on results.
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              At Cabinet Legal we combine strategy, technical rigor and
              direct partner involvement to help protect your business and
              act with legal certainty from day one.
            </p>
          </div>
        </div>
      </section>

      <ServicesAccordion lang="en" />

      {/* LITIGATION FEATURE */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Featured service
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Litigation and dispute resolution
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                When a dispute threatens your company, your investment or your assets, a sound litigation strategy is what separates protecting your rights from losing them.
              </p>
              <p>
                We represent companies, investors and individuals in civil, commercial and shareholder disputes, in debt recovery and in the enforcement of foreign judgments, with a partner leading every case.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/en/servicios/litigation"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  View service
                </Link>
                <Link
                  href="/en/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Request an evaluation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRADEMARK REGISTRATION FEATURE */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Featured service
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Trademark registration in the Dominican Republic
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                Registering your trademark correctly from the start can
                prevent rejections, disputes and loss of rights over your
                brand identity.
              </p>
              <p>
                We evaluate the legal viability of your trademark, define the
                right strategy and manage the full process before ONAPI.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/en/servicios"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  View service
                </Link>
                <Link
                  href="/en/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Request an evaluation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOREIGN INVESTORS FEATURE */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="card-legal grid gap-8 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-12">
            <div>
              <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
                Featured service
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Legal guidance for foreign investors
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-[#c8a46a]" />
            </div>

            <div className="space-y-5 text-base leading-8 text-[#5f6b76] md:text-lg">
              <p>
                If you invest in the Dominican Republic from abroad, the right
                legal structure is what separates a protected investment from
                a costly dispute: the right company, a registered investment
                and well-drafted contracts.
              </p>
              <p>
                We set up your company, register your investment, review your
                contracts and represent you in court if a dispute arises. For
                real estate transactions we work alongside Land Consulting DR
                for the technical verification of the property.
              </p>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Link
                  href="/en/inversion-extranjera"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                  style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
                >
                  View service
                </Link>
                <Link
                  href="/en/consulta"
                  className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
                >
                  Book a consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="pb-14 md:pb-24">
        <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[#c8a46a]">
              Cabinet Legal
            </div>
            <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
              Why work with us?
            </h2>
            <p className="mt-5 leading-8 text-[#5f6b76]">
              Founded in 2009 and led by its partners, Ellis Beato and Aileen
              Espinosa. Member of IR Global, the international network of law
              firms.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Partner-led team
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                A partner leads your matter from the first consultation,
                backed by an excellent team of lawyers specialized by
                practice area.
              </p>
            </div>

            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Business perspective
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                We understand the business context behind every legal
                decision.
              </p>
            </div>

            <div className="card-legal p-6 md:p-8">
              <h3 className="text-xl font-semibold text-[#0f2740]">
                Rigorous execution
              </h3>
              <p className="mt-4 leading-7 text-[#5f6b76]">
                We prioritize clarity, structure and follow-through on every
                legal matter.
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
                Our office
              </div>
              <h2 className="text-3xl font-light tracking-tight text-[#0f2740] md:text-4xl">
                Law firm office in Santo Domingo
              </h2>
              <p className="mt-5 leading-8 text-[#5f6b76]">
                We meet clients by appointment at our office in La Esperilla, Santo Domingo. If you live abroad, we meet by video call and, for most matters, act under a power of attorney so you do not need to travel.
              </p>
            </div>
            <dl className="grid gap-5 text-[15px] leading-7 text-[#5f6b76]">
              <div>
                <dt className="font-semibold text-[#0f2740]">Address</dt>
                <dd>Av. Pedro Henríquez Ureña No. 138, Torre Empresarial Reyna II, Suite 203, La Esperilla, Santo Domingo, Dominican Republic</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f2740]">Office hours</dt>
                <dd>Monday to Friday, 8:30 a.m. to 6:00 p.m. (Santo Domingo time)</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0f2740]">Telephone</dt>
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
                  View on Google Maps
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
              Need legal guidance?
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[#5f6b76] md:text-lg">
              We can evaluate your situation and guide you on the best
              strategy for your case, your business and your goals.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:gap-4">
              <Link
                href="/en/consulta"
                className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95"
                style={{ backgroundColor: "#0f2740", color: "#ffffff" }}
              >
                Book a consultation
              </Link>
              <a
                href="https://wa.me/18295420615?text=Hello%2C%20I%20visited%20Cabinet%20Legal%20and%20would%20like%20guidance."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#d7dce2] bg-transparent px-7 py-3 text-sm font-medium text-[#5f6b76] transition hover:border-[#c8a46a] hover:bg-white hover:text-[#0f2740]"
              >
                Message us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
