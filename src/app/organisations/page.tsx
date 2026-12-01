import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";
import { ProcessSteps } from "@/components/process-steps";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: { absolute: "Healthcare Organisations | Locum GNC" },
  description:
    "Healthcare staffing and recruitment support for hospitals, NHS organisations, GP practices and healthcare providers.",
  alternates: { canonical: "/organisations" },
};

const steps = [
  {
    title: "Tell us what you need",
    description: "Share the role, specialty, location and timing.",
  },
  {
    title: "We review the requirement",
    description: "We discuss the details and relevant professional criteria.",
  },
  {
    title: "Suitable introductions",
    description:
      "We share relevant profiles where a suitable match is identified.",
  },
  {
    title: "Stay in touch",
    description: "We keep communication open as the requirement progresses.",
  },
] as const;

const organisationFields = [
  {
    name: "name",
    label: "Your name",
    required: true,
    autoComplete: "name",
  },
  {
    name: "organisation",
    label: "Organisation",
    required: true,
    autoComplete: "organization",
  },
  {
    name: "email",
    label: "Work email",
    type: "email" as const,
    required: true,
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Telephone",
    type: "tel" as const,
    autoComplete: "tel",
  },
  {
    name: "specialty",
    label: "Specialty or role",
    placeholder: "e.g. General Practice, Nursing",
  },
  {
    name: "message",
    label: "Tell us about your staffing requirement",
    type: "textarea" as const,
    required: true,
    rows: 5,
  },
] as const;

export default function OrganisationsPage() {
  return (
    <>
      <PageHero
        kicker="For Healthcare Organisations"
        title="Clinical staffing support shaped around your service."
        intro="Whether you need urgent locum cover or are planning a longer-term appointment, start with a conversation about your requirements."
      />

      <section className="page-content">
        <div className="container content-grid">
          <div className="copy">
            <p className="section-kicker">Working together</p>
            <h2 className="section-title">
              Understand the need. Find the right fit.
            </h2>
            <p>
              We work with healthcare organisations to understand the role,
              clinical setting, timing and experience required. We then review
              suitable options and keep communication clear throughout the
              process.
            </p>
            <div className="tag-list">
              <span className="tag">Hospitals</span>
              <span className="tag">NHS organisations</span>
              <span className="tag">GP Practices</span>
              <span className="tag">Medical Centres</span>
              <span className="tag">Clinics</span>
            </div>
          </div>
          <Image
            className="content-image"
            src="/assets/connect.jpg"
            alt="A professional recruitment discussion"
            width={1536}
            height={1024}
            sizes="(max-width: 820px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="services-band">
        <div className="container">
          <p className="section-kicker">Our approach</p>
          <h2 className="section-title">A clear, simple process.</h2>
          <ProcessSteps steps={steps} />
        </div>
      </section>

      <section className="page-content" id="request">
        <div className="container contact-layout">
          <div>
            <p className="section-kicker">Request staffing support</p>
            <h2 className="section-title">Tell us about your requirement.</h2>
            <p className="section-intro">
              Use the form to outline the staffing support you are looking for.
              Our team reviews every request and will respond as soon as
              possible.
            </p>
            <div className="notice">
              Please do not include patient information or confidential clinical
              records in this enquiry form.
            </div>
          </div>
          <InquiryForm
            formName="organisations"
            fields={organisationFields}
            submitLabel="Send Enquiry"
          />
        </div>
      </section>
    </>
  );
}
