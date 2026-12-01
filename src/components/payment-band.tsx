import type { ReactNode } from "react";

type PaymentBandProps = {
  kicker?: string;
  title: string;
  children: ReactNode;
  id?: string;
};

export function PaymentBand({
  kicker = "Clinician payment commitment",
  title,
  children,
  id,
}: PaymentBandProps) {
  return (
    <section className="payment-section" id={id}>
      <div className="container payment-inner">
        <div>
          <p className="section-kicker section-kicker-light">{kicker}</p>
          <h2 className="section-title">{title}</h2>
          <p>{children}</p>
        </div>
        <div className="payment-mark">
          <strong>EVERY FRIDAY</strong>
          <span>Weekly clinician payments</span>
        </div>
      </div>
    </section>
  );
}
