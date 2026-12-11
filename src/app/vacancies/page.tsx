import type { Metadata } from "next";
import { Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PaymentBand } from "@/components/payment-band";
import { VacancySearch } from "@/components/vacancy-search";
import { getPublicVacancies } from "@/lib/public-jobs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Healthcare Jobs | Locum GNC" },
  description:
    "Explore healthcare opportunities with Locum GNC. Clinicians are paid every Friday.",
  alternates: { canonical: "/vacancies" },
};

export default async function VacanciesPage() {
  const vacancies = await getPublicVacancies();

  return (
    <>
      <PageHero
        kicker="Current Opportunities"
        title="Find your next healthcare role."
        intro="Explore opportunities and tell us what kind of role you are looking for. Our team can discuss suitable options with you."
      >
        <p className="payment-note">
          <Clock aria-hidden="true" size={17} />
          Paid every Friday
        </p>
      </PageHero>

      <section className="page-content">
        <div className="container">
          <div className="jobs-intro">
            <div>
              <p className="section-kicker">Job Search</p>
              <h2 className="section-title">Explore healthcare opportunities.</h2>
            </div>
            <p className="section-intro">
              Search by role, specialty or location. Listings appear here as soon as
              the Locum GNC team publishes them.
            </p>
          </div>

          <VacancySearch vacancies={vacancies} />
        </div>
      </section>

      <PaymentBand title="Paid every Friday.">
        Our weekly payment commitment is an important part of the way we work with
        clinicians.
      </PaymentBand>
    </>
  );
}
