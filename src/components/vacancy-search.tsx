"use client";

import { useState } from "react";
import { Search } from "lucide-react";

const specialties = [
  "General Practice",
  "Practice Nursing",
  "General Medicine",
  "Emergency Medicine",
  "Allied Health",
] as const;

export function VacancySearch() {
  const [searched, setSearched] = useState(false);

  return (
    <>
      <form
        className="job-search"
        onSubmit={(event) => {
          event.preventDefault();
          setSearched(true);
        }}
      >
        <div className="field">
          <label htmlFor="job-keyword">Job title or keyword</label>
          <input id="job-keyword" name="keyword" placeholder="e.g. Practice Nurse" />
        </div>
        <div className="field">
          <label htmlFor="job-specialty">Specialty</label>
          <select id="job-specialty" name="specialty" defaultValue="">
            <option value="">All specialties</option>
            {specialties.map((specialty) => (
              <option key={specialty} value={specialty}>
                {specialty}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="job-location">Location</label>
          <input id="job-location" name="location" placeholder="Town, city or postcode" />
        </div>
        <button className="btn btn-red" type="submit">
          <Search aria-hidden="true" size={16} />
          Search Jobs
        </button>
      </form>

      <div className="job-results-head">
        <span aria-live="polite">
          <strong>0</strong> current vacancies
        </span>
        <span className="muted-small">
          Listings are managed by the Locum GNC team.
        </span>
      </div>

      <div className="job-empty">
        <div className="job-empty-icon" aria-hidden="true">
          <Search size={26} />
        </div>
        <h3>{searched ? "No live vacancies match this search." : "No live vacancies are listed right now."}</h3>
        <p>
          {searched
            ? "Try another search or register your interest so the Locum GNC team can discuss suitable opportunities."
            : "Tell us about your role, specialty and preferred location. We can keep your details in mind when relevant opportunities are available."}
        </p>
        <a className="btn btn-blue" href="/professionals#register">
          Register Your Interest
        </a>
      </div>
    </>
  );
}
