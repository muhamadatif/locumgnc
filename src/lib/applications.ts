import { dbConfigured, one } from "./db";

export type ApplicationType = "apply" | "register" | "client" | "enquiry";

export type NewApplication = {
  name: string;
  email: string;
  phone?: string;
  position?: string;
  message?: string;
  type: ApplicationType;
  jobId?: number | null;
  cvKey?: string | null;
};

export async function createApplication(
  input: NewApplication,
): Promise<number | null> {
  if (!dbConfigured) return null;

  const row = await one<{ id: number }>(
    `insert into applications
       (name, email, phone, position, cv_url, message, type, status, job_id, submitted_at)
     values ($1, $2, $3, $4, $5, $6, $7, 'new', $8, now())
     returning id`,
    [
      input.name,
      input.email,
      input.phone ?? "",
      input.position ?? "",
      input.cvKey ?? "",
      input.message ?? "",
      input.type,
      input.jobId ?? null,
    ],
  );

  return row ? Number(row.id) : null;
}
