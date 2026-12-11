import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const MAX_CV_BYTES = 8 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);

export function cvRoot(): string {
  return process.env.CV_UPLOAD_DIR?.trim() || path.join(process.cwd(), "data", "cvs");
}

export type SavedCv = {
  key: string;
  originalName: string;
  bytes: number;
};

/**
 * Store a CV outside the public web root and return a provider-neutral key.
 * The CRM reads this key through its authenticated CV route.
 */
export async function saveCv(file: File): Promise<SavedCv> {
  if (file.size <= 0) {
    throw new Error("Choose a CV file to upload.");
  }

  if (file.size > MAX_CV_BYTES) {
    throw new Error("The CV must be 8 MB or smaller.");
  }

  const originalName = path.basename(file.name || "cv");
  const extension = path.extname(originalName).toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(extension)) {
    throw new Error("The CV must be a PDF, DOC or DOCX file.");
  }

  const now = new Date();
  const year = String(now.getUTCFullYear());
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const key = `${year}/${month}/${randomUUID()}${extension}`;
  const target = path.join(
    /*turbopackIgnore: true*/ cvRoot(),
    year,
    month,
    path.basename(key),
  );

  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, Buffer.from(await file.arrayBuffer()));

  return { key, originalName, bytes: file.size };
}

export async function removeCv(key: string): Promise<void> {
  try {
    await unlink(path.join(/*turbopackIgnore: true*/ cvRoot(), key));
  } catch {
    // The database insert is the important part; a leftover file is harmless.
  }
}

export { MAX_CV_BYTES, ALLOWED_EXTENSIONS };
