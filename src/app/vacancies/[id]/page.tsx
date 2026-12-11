import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Banknote, CalendarDays, MapPin } from "lucide-react";
import { ApplicationForm } from "@/components/application-form";
import { PageHero } from "@/components/page-hero";
import { PaymentBand } from "@/components/payment-band";
import { getPublicVacancy } from "@/lib/public-jobs";

type PageProps = {
  params: Promise<{ id: string }>;
};

function formatDate(value: string | null) {
  if (!value) return "Available now";
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "Available now";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const vacancy = await getPublicVacancy(Number(id));
  if (!vacancy) return { title: "Vacancy not found" };

  return {
    title: { absolute: `${vacancy.title} | Locum GNC` },
    description: `Apply for ${vacancy.title} with Locum GNC.`,
    alternates: { canonical: `/vacancies/${id}` },
  };
}

export default async function VacancyPage({ params }: PageProps) {
  const { id } = await params;
  const vacancy = await getPublicVacancy(Number(id));

  if (!vacancy) {
    return (
      <section className="page-content">
        <div className="container">
          <p className="section-kicker">Vacancy</p>
          <h1 className="section-title">This vacancy is no longer available.</h1>
          <p className="section-intro">
            It may have been filled or closed. Browse the current opportunities or
            register your interest and our team will keep you in mind.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-red" href="/vacancies">
              View current vacancies
            </Link>
            <Link className="btn btn-outline-dark" href="/professionals#register">
              Register your interest
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        kicker={vacancy.category}
        title={vacancy.title}
        intro="Review the details below and submit your application with your CV."
      >
        <div className="hero-actions">
          <Link className="btn btn-red" href="#apply">
            Apply for this role
          </Link>
          <Link className="btn btn-outline-dark" href="/vacancies">
            <ArrowLeft aria-hidden="true" size={16} /> All vacancies
          </Link>
        </div>
      </PageHero>

      <section className="page-content">
        <div className="container contact-layout">
          <div>
            <p className="section-kicker">Role details</p>
            <h2 className="section-title">{vacancy.title}</h2>

            <div className="simple-card-grid" style={{ marginBottom: 28 }}>
              <article className="simple-card">
                <h3>
                  <MapPin aria-hidden="true" size={18} /> Location
                </h3>
                <p>{vacancy.location}</p>
              </article>
              <article className="simple-card">
                <h3>
                  <Banknote aria-hidden="true" size={18} /> Rate
                </h3>
                <p>{vacancy.rate}</p>
              </article>
              <article className="simple-card">
                <h3>
                  <CalendarDays aria-hidden="true" size={18} /> Date
                </h3>
                <p>{formatDate(vacancy.jobDate ?? null)}</p>
              </article>
            </div>

            {vacancy.description ? (
              <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: vacancy.description }}
              />
            ) : (
              <p>
                Contact the Locum GNC team for more information about this role,
                including hours, start date and requirements.
              </p>
            )}
          </div>

          <div id="apply">
            <p className="section-kicker">Apply</p>
            <h2 className="section-title">Submit your application.</h2>
            <p className="section-intro">
              Attach your CV and the team will review your details and contact you
              about the next steps.
            </p>
            <ApplicationForm
              jobId={vacancy.jobId ?? Number(id)}
              jobTitle={vacancy.title}
            />
          </div>
        </div>
      </section>

      <PaymentBand title="Paid every Friday.">
        Our weekly payment commitment is an important part of the way we work with
        clinicians.
      </PaymentBand>
    </>
  );
}
