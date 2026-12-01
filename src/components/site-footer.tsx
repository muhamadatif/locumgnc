import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              className="footer-brand-logo"
              href="/"
              aria-label="Locum GNC home"
            >
              <Image
                src="/assets/locum-gnc-logo-footer.png"
                alt="Locum GNC"
                width={211}
                height={65}
                sizes="180px"
              />
            </Link>
            <p>
              Healthcare recruitment and staffing support for UK organisations
              and healthcare professionals.
            </p>
            <p className="footer-pay">Clinicians paid every Friday.</p>
          </div>

          <div className="footer-col">
            <h2>Explore</h2>
            <ul>
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h2>Who We Support</h2>
            <ul>
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h2>Get in Touch</h2>
            <ul>
              <li>
                <a href={site.phone.href}>
                  <Phone aria-hidden="true" size={14} />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a href={site.email.href}>
                  <Mail aria-hidden="true" size={14} />
                  {site.email.display}
                </a>
              </li>
              <li>
                <span>
                  <MapPin aria-hidden="true" size={14} />
                  {site.address.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              </li>
            </ul>
            <ul className="footer-social">
              {footerLinks.contact.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {site.name}. All rights reserved.
          </span>
          <span className="footer-pay">Paid every Friday</span>
        </div>
      </div>
    </footer>
  );
}
