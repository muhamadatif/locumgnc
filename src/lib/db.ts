import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL?.trim();

/**
 * The public site works without a database (useful for design previews), but
 * when Neon is configured every submission is stored there first so the CRM
 * can manage it immediately.
 */
export const dbConfigured = Boolean(connectionString);

declare global {
  // eslint-disable-next-line no-var
  var __locumWebPool: Pool | undefined;
}

export function pool(): Pool {
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set.");
  }

  if (!global.__locumWebPool) {
    global.__locumWebPool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ssl: connectionString.includes("sslmode=")
        ? undefined
        : connectionString.includes("neon.tech")
          ? { rejectUnauthorized: true }
          : undefined,
    });
  }

  return global.__locumWebPool;
}

export async function rows<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  const result = await pool().query(text, params);
  return result.rows as T[];
}

export async function one<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T | null> {
  const result = await pool().query(text, params);
  return (result.rows[0] as T) ?? null;
}
