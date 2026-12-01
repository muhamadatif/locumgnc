import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="container">
        <p className="section-kicker">404</p>
        <h1>This page could not be found.</h1>
        <p>
          The page may have moved, or the link may be out of date. You can return to
          the homepage or explore current opportunities.
        </p>
        <div className="hero-actions not-found-actions">
          <Link className="btn btn-red" href="/">
            Back to homepage
          </Link>
          <Link className="btn btn-outline-dark" href="/vacancies">
            View vacancies
          </Link>
        </div>
      </div>
    </section>
  );
}
