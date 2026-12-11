import Link from "next/link";
import { Banknote, FileText, MapPin } from "lucide-react";
import type { Vacancy } from "@/content/vacancies";

export function VacancyCard({
  vacancy,
  href,
}: {
  vacancy: Vacancy;
  href?: string;
}) {
  return (
    <article className="home-vacancy-card">
      <p className="vacancy-country">
        <MapPin className="vacancy-icon" aria-hidden="true" size={18} strokeWidth={1.8} />
        {vacancy.country}
      </p>
      <h3>{href ? <Link href={href}>{vacancy.title}</Link> : vacancy.title}</h3>
      <p className="vacancy-detail">
        <MapPin className="vacancy-icon" aria-hidden="true" size={18} strokeWidth={1.8} />
        {vacancy.location}
      </p>
      <p className="vacancy-detail">
        <Banknote className="vacancy-icon" aria-hidden="true" size={18} strokeWidth={1.8} />
        {vacancy.rate}
      </p>
      <p className="vacancy-detail">
        <FileText className="vacancy-icon" aria-hidden="true" size={18} strokeWidth={1.8} />
        {vacancy.contract}
      </p>
      <span className="vacancy-category-pill">{vacancy.category}</span>
    </article>
  );
}
