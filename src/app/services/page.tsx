import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand, CtaLink } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: { absolute: "Our Services | Locum GNC" },
  description:
    "Explore Locum GNC healthcare recruitment and staffing support, including locum staffing, temporary placements and permanent recruitment.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our Services"
        title="Staffing support, however you need it."
        intro="We work with healthcare organisations to understand their requirements and help identify suitable clinical professionals."
      />

      <section className="page-content">
        <div className="container">
          <div className="service-list">
            {services.map((service) => (
              <Link
                className="service-row"
                id={service.id}
                href="/organisations#request"
                key={service.id}
              >
                <span className="service-num" aria-hidden="true">
                  {service.number}
                </span>
                <span className="service-name">{service.name}</span>
                <span className="service-desc">{service.description}</span>
                <span className="service-arrow" aria-hidden="true">
                  <ArrowRight size={22} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="services-band">
        <div className="container content-grid">
          <div className="copy">
            <p className="section-kicker">A considered approach</p>
            <h2 className="section-title">The right conversation comes first.</h2>
            <p>
              Every staffing requirement is different. We start by understanding the
              role, setting, timing and professional requirements before discussing
              suitable next steps.
            </p>
            <Link className="btn btn-red" href="/organisations#request">
              Request Staffing Support
            </Link>
          </div>
          <div className="soft-panel">
            <p className="section-kicker">For organisations</p>
            <h3 className="section-title soft-panel-title">
              Tell us what your service needs.
            </h3>
            <p className="section-intro">
              Share your staffing requirement and our team can review the details
              with you.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need support with a staffing requirement?"
        actions={
          <>
            <CtaLink href="/organisations#request" variant="red">
              Request Staffing Support
            </CtaLink>
            <CtaLink href="/contact" variant="outline">
              Contact Us
            </CtaLink>
          </>
        }
      />
    </>
  );
}
