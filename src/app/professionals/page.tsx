import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PaymentBand } from "@/components/payment-band";
import { InquiryForm } from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: { absolute: "Healthcare Professionals | Locum GNC" },
  description:
    "Explore healthcare opportunities and register your interest with Locum GNC. Clinicians are paid every Friday.",
  alternates: { canonical: "/professionals" },
};

const professionalFields = [
  {
    name: "name",
    label: "Full name",
    required: true,
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email address",
    type: "email" as const,
    required: true,
    autoComplete: "email",
  },
  {
    name: "phone",
    label: "Telephone number",
    type: "tel" as const,
    required: true,
    autoComplete: "tel",
  },
  {
    name: "role",
    label: "Professional role",
    type: "select" as const,
    required: true,
    options: [
      "Doctor",
      "Nurse",
      "Allied Health Professional",
      "Other healthcare professional",
    ] as const,
  },
  { name: "specialty", label: "Specialty" },
  { name: "location", label: "Preferred work location" },
  {
    name: "message",
    label: "Anything else you would like us to know?",
    type: "textarea" as const,
    rows: 5,
  },
] as const;

export default function ProfessionalsPage() {
  return (
    <>
      <PageHero
        kicker="For Healthcare Professionals"
        title="Your next healthcare opportunity starts here."
        intro="Tell Locum GNC what you are looking for and our team can discuss opportunities that may suit your experience, skills and availability."
      />

      <PaymentBand
        title="Paid every Friday."
        kicker="Our clinician payment commitment"
      >
        We understand that dependable payment matters. Locum GNC is committed to
        paying its clinicians every Friday.
      </PaymentBand>

      <section className="page-content">
        <div className="container">
          <p className="section-kicker">Working with Locum GNC</p>
          <h2 className="section-title">
            A recruitment relationship built around you.
          </h2>
          <div className="simple-card-grid">
            <article className="simple-card">
              <h3>Tell us what matters</h3>
              <p>Share your preferred role, specialty, location and availability.</p>
            </article>
            <article className="simple-card">
              <h3>Clear conversations</h3>
              <p>
                We aim to keep information and next steps clear throughout the
                process.
              </p>
            </article>
            <article className="simple-card">
              <h3>Weekly payment commitment</h3>
              <p>Clinicians are paid every Friday.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="page-content section-tinted" id="register">
        <div className="container contact-layout">
          <div>
            <p className="section-kicker">Register your interest</p>
            <h2 className="section-title">Tell us a little about yourself.</h2>
            <p className="section-intro">
              Share your professional details and the type of opportunities you would
              like to discuss.
            </p>
            <div className="notice">
              This is an enquiry form, not an account registration or candidate portal.
              Please do not submit medical records or sensitive health information.
            </div>
          </div>
          <InquiryForm
            formName="professionals"
            fields={professionalFields}
            submitLabel="Register Your Interest"
          />
        </div>
      </section>
    </>
  );
}
