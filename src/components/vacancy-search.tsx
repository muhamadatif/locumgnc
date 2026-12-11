"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { VacancyCard } from "@/components/vacancy-card";
import type { Vacancy } from "@/content/vacancies";

export function VacancySearch({ vacancies }: { vacancies: Vacancy[] }) {
  const [filters, setFilters] = useState({
    keyword: "",
    specialty: "",
    location: "",
  });

  const specialties = useMemo(
    () => Array.from(new Set(vacancies.map((vacancy) => vacancy.category))).sort(),
    [vacancies],
  );

  const filtered = useMemo(() => {
    const keyword = filters.keyword.trim().toLowerCase();
    const location = filters.location.trim().toLowerCase();

    return vacancies.filter((vacancy) => {
      if (
        keyword &&
        !`${vacancy.title} ${vacancy.category}`.toLowerCase().includes(keyword)
      ) {
        return false;
      }
      if (filters.specialty && vacancy.category !== filters.specialty) {
        return false;
      }
      if (location && !vacancy.location.toLowerCase().includes(location)) {
        return false;
      }
      return true;
    });
  }, [filters, vacancies]);

  return (
    <>
      <form
        className="job-search"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="field">
          <label htmlFor="job-keyword">Job title or keyword</label>
          <input
            id="job-keyword"
            name="keyword"
            placeholder="e.g. Practice Nurse"
            value={filters.keyword}
            onChange={(event) =>
              setFilters((current) => ({ ...current, keyword: event.target.value }))
            }
          />
        </div>
        <div className="field">
          <label htmlFor="job-specialty">Specialty</label>
          <select
            id="job-specialty"
            name="specialty"
            value={filters.specialty}
            onChange={(event) =>
              setFilters((current) => ({ ...current, specialty: event.target.value }))
            }
          >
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
          <input
            id="job-location"
            name="location"
            placeholder="Town, city or postcode"
            value={filters.location}
            onChange={(event) =>
              setFilters((current) => ({ ...current, location: event.target.value }))
            }
          />
        </div>
        <button className="btn btn-red" type="submit">
          <Search aria-hidden="true" size={16} />
          Search Jobs
        </button>
      </form>

      <div className="job-results-head">
        <span aria-live="polite">
          <strong>{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "current vacancy" : "current vacancies"}
        </span>
        <span className="muted-small">
          Listings are managed by the Locum GNC team.
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="home-vacancy-grid">
          {filtered.map((vacancy) => (
            <VacancyCard
              key={vacancy.id}
              vacancy={vacancy}
              href={vacancy.jobId ? `/vacancies/${vacancy.jobId}` : undefined}
            />
          ))}
        </div>
      ) : (
        <div className="job-empty">
          <div className="job-empty-icon" aria-hidden="true">
            <Search size={26} />
          </div>
          <h3>
            {vacancies.length === 0
              ? "No live vacancies are listed right now."
              : "No live vacancies match this search."}
          </h3>
          <p>
            {vacancies.length === 0
              ? "Tell us about your role, specialty and preferred location. We can keep your details in mind when relevant opportunities are available."
              : "Try another search or register your interest so the Locum GNC team can discuss suitable opportunities."}
          </p>
          <a className="btn btn-blue" href="/professionals#register">
            Register Your Interest
          </a>
        </div>
      )}
    </>
  );
}
