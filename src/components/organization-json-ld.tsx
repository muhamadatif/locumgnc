import { site } from "@/content/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: site.name,
    url: site.url,
    logo: `${site.url}/assets/locum-gnc-logo-transparent.webp`,
    description: site.description,
    telephone: site.phone.display,
    email: site.email.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.lines[0]}, ${site.address.lines[1]}`,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: site.social.map((item) => item.href),
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
