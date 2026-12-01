import { partners } from "@/content/partners";

function PartnerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="partners-group" aria-hidden={hidden || undefined}>
      {partners.map((partner) => (
        <span className="partner-logo" key={`${partner.name}${hidden ? "-clone" : ""}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={partner.src}
            alt={hidden ? "" : partner.name}
            loading="eager"
            decoding="async"
          />
        </span>
      ))}
    </div>
  );
}

export function PartnerMarquee() {
  return (
    <section className="partners-section" aria-labelledby="partners-title">
      <div className="container partners-heading">
        <p className="section-kicker">Working partners</p>
        <h2 className="section-title" id="partners-title">
          Working Partners of Locum GNC
        </h2>
      </div>
      <div
        className="partners-marquee"
        role="group"
        aria-label="Locum GNC working partner logos"
      >
        <div className="partners-track">
          <PartnerGroup />
          <PartnerGroup hidden />
        </div>
      </div>
    </section>
  );
}
