import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: { absolute: "Modern Slavery Statement | Locum GNC" },
  description:
    "Locum GNC's modern slavery and human trafficking statement covering our organisation, policies, due diligence and training.",
  alternates: { canonical: "/modern-slavery" },
};

export default function ModernSlaveryPage() {
  return (
    <>
      <PageHero
        kicker="Legal"
        title="Modern Slavery Statement 2021"
        intro="Locum GNC acknowledges internationally proclaimed human rights and is committed to combat slavery and human trafficking."
      />

      <section className="page-content">
        <div className="container prose">
          <h2>Our organisation</h2>
          <p>
            Locum GNC acknowledges internationally proclaimed human rights and is
            committed to combat slavery and human trafficking. We are a healthcare
            recruitment consultancy company that specialises in temporary and permanent
            solutions to both NHS and private organisations throughout the United
            Kingdom.
          </p>

          <h2>Policies on slavery and human trafficking</h2>
          <p>
            As an organisation, we are committed to ensuring that there is no slavery
            or human trafficking in any part of our supply chains or business. We show
            our commitment through our internal policies and procedures. All members of
            staff have a personal responsibility for the prevention of slavery and
            human trafficking.
          </p>

          <h2>
            Company due diligence processes for slavery and human trafficking
          </h2>
          <p>
            Locum GNC’s Anti-Slavery and Human Trafficking Policy reflects this
            commitment to acting ethically and with integrity in all its business
            relationships. It also reflects the commitment to implementing and
            enforcing effective systems and controls to ensure slavery and human
            trafficking is not taking place anywhere in our supply chains. The Policy
            implements processes to identify, monitor and mitigate risk areas, as well
            as encouraging reporting and protecting whistle blowers.
          </p>

          <h2>Measurement of effectiveness</h2>
          <p>
            Locum GNC is committed to continuous improvement of its commitment to the
            Modern Slavery Act and on annual review will look to make improvements to
            its processes. The HR team are responsible for recording and measuring its
            effectiveness and its requirements for improvement year on year.
          </p>

          <h2>Training for staff</h2>
          <p>
            Employees are required to comply with all aspects of the law and our
            internal employee handbook and its policies and procedures. It outlines
            what employees need to do should a specific case of modern slavery be
            identified and who to contact should any signs be identified.
          </p>

          <p>
            This statement is made pursuant to section 54(1) of the Modern Slavery Act
            2015 and constitutes Locum GNC slavery and human trafficking statement for
            the financial year ending in March 2022.
          </p>
          <p>This document has been approved by the Director of Locum GNC.</p>
        </div>
      </section>
    </>
  );
}
