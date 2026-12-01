export const site = {
  name: "Locum GNC",
  legalName: "Locum GNC",
  url: "https://www.locumgnc.co.uk",
  tagline: "Healthcare recruitment and staffing",
  description:
    "Locum GNC connects healthcare organisations with clinicians and helps healthcare professionals explore opportunities across the UK. Clinicians are paid every Friday.",
  phone: { display: "0203 697 6800", href: "tel:+442036976800" },
  fax: { display: "0203 697 6808" },
  email: { display: "info@locumgnc.co.uk", href: "mailto:info@locumgnc.co.uk" },
  address: {
    lines: ["Queens House", "200 Lower High Street", "Watford WD17 2EH"],
    locality: "Watford",
    region: "Hertfordshire",
    postalCode: "WD17 2EH",
    country: "GB",
  },
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/Locum-GNC-1972611206089796/",
    },
    { label: "Instagram", href: "https://www.instagram.com/locumgnc/" },
    { label: "X (Twitter)", href: "https://twitter.com/locumgnc" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/locum-gnc" },
  ],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Vacancies", href: "/vacancies" },
  { label: "For Organisations", href: "/organisations" },
  { label: "For Professionals", href: "/professionals" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const footerLinks = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Vacancies", href: "/vacancies" },
  ],
  support: [
    { label: "Healthcare Organisations", href: "/organisations" },
    { label: "Healthcare Professionals", href: "/professionals" },
    { label: "Register Your Interest", href: "/professionals#register" },
    { label: "Request Staffing Support", href: "/organisations#request" },
  ],
  contact: [
    { label: "Contact Us", href: "/contact" },
    { label: "Send an Enquiry", href: "/contact#enquiry" },
    { label: "Modern Slavery Statement", href: "/modern-slavery" },
    { label: "Privacy Information", href: "/contact#privacy" },
  ],
} as const;
