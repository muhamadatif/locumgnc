import { dbConfigured, one, rows } from "./db";
import type { Vacancy } from "@/content/vacancies";

type JobRow = {
  id: number;
  title: string;
  description: string | null;
  job_date: string | Date | null;
  created_at: string | Date;
  category: string | null;
  location: string | null;
  position: string | null;
};

const jobSelect = `
  select j.id,
         j.title,
         j.description,
         j.job_date,
         j.created_at,
         c.label as category,
         l.label as location,
         p.label as position
    from jobs j
    left join taxonomy c on c.id = j.category_id
    left join taxonomy l on l.id = j.location_id
    left join taxonomy p on p.id = j.position_id
`;

function dateOnly(value: string | Date | null): string | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

function mapJob(row: JobRow): Vacancy {
  return {
    id: `job-${row.id}`,
    jobId: Number(row.id),
    title: row.title,
    country: "United Kingdom",
    location: row.location || "United Kingdom",
    rate: "Competitive",
    contract: "Locum / permanent",
    category: row.position || row.category || "Healthcare",
    isSample: false,
    description: row.description || "",
    jobDate: dateOnly(row.job_date),
  };
}

/** Live vacancies shown on the public website. */
export async function getPublicVacancies(limit = 60): Promise<Vacancy[]> {
  if (!dbConfigured) return [];

  try {
    const data = await rows<JobRow>(
      `${jobSelect}
        where j.status = 'open'
        order by coalesce(j.job_date, j.created_at) desc
        limit $1`,
      [limit],
    );
    return data.map(mapJob);
  } catch (error) {
    console.error("[public-jobs] Could not load vacancies", error);
    return [];
  }
}

export async function getPublicVacancy(id: number): Promise<Vacancy | null> {
  if (!dbConfigured || !Number.isFinite(id)) return null;

  try {
    const row = await one<JobRow>(
      `${jobSelect}
        where j.id = $1 and j.status = 'open'
        limit 1`,
      [id],
    );
    return row ? mapJob(row) : null;
  } catch (error) {
    console.error("[public-jobs] Could not load vacancy", error);
    return null;
  }
}
