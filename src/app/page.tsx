import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Clock,
  HeartPulse,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PartnerMarquee } from "@/components/partner-marquee";
import { PaymentBand } from "@/components/payment-band";
import { ProcessSteps } from "@/components/process-steps";
import { TestimonialsSection } from "@/components/testimonials-section";
import { VacancyCard } from "@/components/vacancy-card";
import { site } from "@/content/site";
import { vacancies } from "@/content/vacancies";
import { getPublicVacancies } from "@/lib/public-jobs";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Locum GNC | Healthcare Recruitment & Staffing",
  },
  description: site.description,
  alternates: { canonical: "/" },
};

const steps = [
  { title: "Talk to us", description: "Share your staffing need or career goals." },
  { title: "We search & screen", description: "We identify and review suitable matches." },
  {
    title: "Introductions",
    description: "We connect the right people with clear information.",
  },
  {
    title: "Ongoing support",
    description: "We stay in touch throughout the placement.",
  },
] as const;

const values = [
  {
    icon: Clock,
    title: "24/7 recruitment service",
    description: "A team available around the clock for planned and urgent cover.",
  },
  {
    icon: ShieldCheck,
    title: "Dedicated compliance",
    description: "Checks and documents reviewed before every placement.",
  },
  {
    icon: CalendarCheck,
    title: "Paid every Friday",
    description: "A weekly payment commitment clinicians can rely on.",
  },
  {
    icon: Users,
    title: "One-to-one support",
    description: "A dedicated consultant for clients and candidates.",
  },
] as const;

export default async function HomePage() {
  const liveVacancies = await getPublicVacancies(4);
  const shownVacancies = liveVacancies.length > 0 ? liveVacancies : vacancies;
  const showingSamples = liveVacancies.length === 0;

  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/assets/clinicians-staff.png"
        fetchPriority="high"
      />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">UK Healthcare Recruitment</p>
          <h1>Connecting healthcare talent with opportunities that matter.</h1>
          <p>
            Locum GNC supports healthcare organisations and professionals through
            dedicated healthcare recruitment and staffing services.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-red" href="/organisations#request">
              Request Staffing Support
            </Link>
            <Link className="btn btn-outline" href="/vacancies">
              Explore Vacancies
            </Link>
          </div>
          <div className="hero-payment">
            <span className="pay-icon">
              <Clock aria-hidden="true" size={18} />
            </span>
            <span>
              <strong>Clinicians paid every Friday.</strong>
              <br />
              Our weekly payment commitment.
            </span>
          </div>
        </div>
      </section>

      <section className="home-vacancies" aria-labelledby="home-vacancies-title">
        <div className="container">
          <div className="vacancies-heading">
            <div>
              <p className="section-kicker">Latest opportunities</p>
              <h2 className="section-title" id="home-vacancies-title">
                Explore our vacancies.
              </h2>
              <p className="section-intro">
                A selection of opportunities, displayed in a clear and consistent
                format.
              </p>
            </div>
          </div>

          <div className="home-vacancy-grid">
            {shownVacancies.map((vacancy) => (
              <VacancyCard
                key={vacancy.id}
                vacancy={vacancy}
                href={vacancy.jobId ? `/vacancies/${vacancy.jobId}` : undefined}
              />
            ))}
          </div>

          <div className="vacancies-footer">
            <p className="vacancy-preview-note">
              {showingSamples
                ? "These four listings are sample content to demonstrate the design only. They are not confirmed live vacancies."
                : "Live vacancies published by the Locum GNC team."}
            </p>
            <Link className="text-link vacancy-view-all" href="/vacancies">
              View all vacancies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="pathways-section" aria-labelledby="pathways-title">
        <div className="container">
          <div className="pathways-heading">
            <p className="section-kicker">How can we help?</p>
            <h2 className="section-title" id="pathways-title">
              Choose the right path for you.
            </h2>
          </div>
          <div className="audience-grid">
            <article className="audience-panel org">
              <div className="aud-icon">
                <Building2 aria-hidden="true" size={26} />
              </div>
              <h2>For healthcare organisations</h2>
              <p>
                Whether you need urgent locum cover or a longer-term hire, tell us
                about your service and the clinicians you need.
              </p>
              <Link className="btn btn-red" href="/organisations#request">
                Request Staffing Support
              </Link>
            </article>
            <article className="audience-panel prof">
              <div className="audience-panel-content">
                <div className="aud-icon">
                  <HeartPulse aria-hidden="true" size={26} />
                </div>
                <h2>For healthcare professionals</h2>
                <p>
                  Doctors, nurses and allied health professionals can tell us what
                  they are looking for. We will be in touch about opportunities that
                  fit.
                </p>
                <Link className="btn btn-blue" href="/professionals#register">
                  Register Your Interest
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <p className="section-kicker">How it works</p>
          <h2 className="section-title">A clear, simple process.</h2>
          <ProcessSteps steps={steps} />
          <div className="home-values">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div className="home-value" key={value.title}>
                  <span>
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <strong>{value.title}</strong>
                  <p>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PaymentBand title="Your work matters. Your payment matters too." kicker="Your payment matters">
        Locum GNC is committed to paying its clinicians every Friday. We believe
        clear and dependable payment commitments matter.
      </PaymentBand>

      <TestimonialsSection />
      <PartnerMarquee />

      <div className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to start a conversation?</h2>
            <div className="cta-actions">
              <Link className="btn btn-red" href="/organisations#request">
                Request Staffing Support
              </Link>
              <Link className="btn btn-outline" href="/professionals#register">
                Register Your Interest <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
