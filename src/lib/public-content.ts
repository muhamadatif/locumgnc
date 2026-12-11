import { dbConfigured, rows } from "./db";
import type { Testimonial } from "@/content/testimonials";

type TestimonialRow = {
  name: string;
  role: string;
  quote: string;
};

/**
 * Published testimonials from the shared CRM table. The public site shows the
 * four most recent quotes, and falls back to the bundled sample copy when the
 * database is empty or unavailable.
 */
export async function getPublicTestimonials(limit = 4): Promise<Testimonial[]> {
  if (!dbConfigured) return [];

  try {
    const data = await rows<TestimonialRow>(
      `select name, role, quote
         from testimonials
        where published = true and quote <> ''
        order by created_at desc
        limit $1`,
      [limit],
    );

    return data.map((row) => ({
      role: row.name,
      location: row.role,
      quote: row.quote.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
    }));
  } catch (error) {
    console.error("[public-content] Could not load testimonials", error);
    return [];
  }
}
