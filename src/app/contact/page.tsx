import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { InquiryForm } from "@/components/inquiry-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Contact Locum GNC | Healthcare Recruitment" },
  description:
    "Contact Locum GNC about healthcare staffing requirements or professional opportunities.",
  alternates: { canonical: "/contact" },
};

const contactFields = [
  { name: "name", label: "Full name", required: true, autoComplete: "name" },
  {
    name: "email",
    label: "Email address",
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
    name: "enquiryType",
    label: "Enquiry type",
    type: "select" as const,
    required: true,
    options: [
      "Staffing request",
      "Healthcare organisation enquiry",
      "Candidate registration",
      "General enquiry",
      "Feedback",
    ] as const,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea" as const,
    required: true,
    rows: 6,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact Us"
        title="Let’s start a conversation."
        intro="Whether you are looking for staffing support or exploring your next professional opportunity, choose the enquiry route that best describes what you need."
      />

      <section className="page-content" id="enquiry">
        <div className="container contact-layout">
          <div>
            <p className="section-kicker">Get in touch</p>
            <h2 className="section-title">How can we help?</h2>
            <p className="section-intro">
              Use the form to tell us a little about your enquiry, or contact the team
              directly using the details below.
            </p>

            <div className="simple-card contact-details">
              <h3>Contact details</h3>
              <ul className="contact-detail-list">
                <li>
                  <Phone aria-hidden="true" size={17} />
                  <a href={site.phone.href}>{site.phone.display}</a>
                </li>
                <li>
                  <Mail aria-hidden="true" size={17} />
                  <a href={site.email.href}>{site.email.display}</a>
                </li>
                <li>
                  <MapPin aria-hidden="true" size={17} />
                  <span>
                    {site.address.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                </li>
                <li>
                  <Clock aria-hidden="true" size={17} />
                  <span>Recruitment service available 24/7</span>
                </li>
              </ul>
            </div>

            <div className="simple-card">
              <h3>Healthcare organisations</h3>
              <p>
                For staffing requests, include the specialty, location and timing of
                your requirement.
              </p>
              <p className="simple-card-link">
                <Link className="text-link" href="/organisations#request">
                  Request staffing support <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
            <div className="simple-card">
              <h3>Healthcare professionals</h3>
              <p>
                For opportunities, share your role, specialty and preferred work
                location.
              </p>
              <p className="simple-card-link">
                <Link className="text-link" href="/professionals#register">
                  Register your interest <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>

          <InquiryForm
            formName="contact"
            fields={contactFields}
            submitLabel="Send Enquiry"
          />
        </div>
      </section>

      <section className="page-content section-tinted" id="privacy">
        <div className="container prose">
          <p className="section-kicker">Privacy information</p>
          <h2 className="section-title">How we handle your enquiry.</h2>
          <p>
            Information you send through this website is used only to respond to your
            enquiry and to discuss relevant staffing or recruitment opportunities. It
            is handled in line with UK data protection law and is not sold to third
            parties.
          </p>
          <p>
            Please do not submit patient information, medical records or other
            sensitive health data through this website. To ask for a copy of the
            information we hold about you, or to request that it is deleted, email{" "}
            <a href={site.email.href}>{site.email.display}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
