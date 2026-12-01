import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { CtaBand, CtaLink } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: { absolute: "About Locum GNC | Healthcare Recruitment" },
  description:
    "Learn how Locum GNC supports healthcare organisations and professionals across locum, fixed-term and permanent recruitment.",
  alternates: { canonical: "/about" },
};

const clientOffer = [
  "Recruitment service available 24/7",
  "Tailored recruitment solutions",
  "Upfront and open communication",
  "Support with contract delivery and implementation",
  "A dedicated account manager providing one-to-one support",
  "A dedicated compliance team",
];

const candidateOffer = [
  "Third-party payroll services",
  "Competitive industry pay rates",
  "Assistance with compliance, revalidation and appraisals",
  "A dedicated compliance contact",
  "Experienced and professional recruitment teams",
  "Expert support and advice, with a 24/7 recruitment service",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Locum GNC"
        title="Specialist healthcare recruitment, built around people."
        intro="Locum GNC supports healthcare organisations and healthcare professionals across the public and private sectors, with opportunities ranging from short-term locum work to fixed-term and permanent positions."
      />

      <section className="page-content">
        <div className="container content-grid">
          <Image
            className="content-image"
            src="/assets/recruitment-conversation.jpg"
            alt="A recruitment conversation with a healthcare professional"
            width={1536}
            height={1024}
            sizes="(max-width: 820px) 100vw, 50vw"
          />
          <div className="copy">
            <p className="section-kicker">Who we are</p>
            <h2 className="section-title">
              A dedicated partner for clients and candidates.
            </h2>
            <p>
              We focus on understanding the needs of each healthcare setting and the
              experience and goals of each professional. Our consultants work to make
              suitable introductions and support the recruitment process from the
              first conversation onwards.
            </p>
            <p>
              Our existing service is built around responsive recruitment support,
              open communication and knowledgeable teams who understand the pressures
              of healthcare staffing.
            </p>
          </div>
        </div>
      </section>

      <section className="services-band about-offer-section">
        <div className="container">
          <p className="section-kicker">What Locum GNC offers</p>
          <h2 className="section-title">
            Support for healthcare organisations and professionals.
          </h2>
          <div className="about-offer-grid">
            <article className="about-offer-card">
              <p className="offer-label">For clients</p>
              <h3>Recruitment support that fits your service.</h3>
              <ul>
                {clientOffer.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={15} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link className="text-link" href="/organisations#request">
                Discuss your staffing needs <span aria-hidden="true">→</span>
              </Link>
            </article>
            <article className="about-offer-card">
              <p className="offer-label">For candidates</p>
              <h3>Practical support throughout your work.</h3>
              <ul>
                {candidateOffer.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" size={15} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link className="text-link" href="/professionals#register">
                Register your interest <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="page-content about-values-section">
        <div className="container">
          <p className="section-kicker">Our approach</p>
          <h2 className="section-title">
            A comprehensive approach to primary care and healthcare staffing.
          </h2>
          <div className="simple-card-grid">
            <article className="simple-card">
              <h3>Flexible staffing</h3>
              <p>
                Locum, salaried and fixed-term recruitment options, including
                sole-supplier and managed-service arrangements.
              </p>
            </article>
            <article className="simple-card">
              <h3>Compliance</h3>
              <p>
                We work to ensure candidate documents and relevant checks are up to
                date before placement.
              </p>
            </article>
            <article className="simple-card">
              <h3>Responsive cover</h3>
              <p>
                Support for planned requirements and last-minute staffing gaps, with
                a team available around the clock.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CtaBand
        title="Let’s start a conversation."
        actions={
          <>
            <CtaLink href="/organisations#request" variant="red">
              Request Staffing Support
            </CtaLink>
            <CtaLink href="/professionals#register" variant="outline">
              Register Your Interest
            </CtaLink>
          </>
        }
      />
    </>
  );
}
