// Next.js writes a self-contained server to .next/standalone but deliberately
// leaves out `public` and `.next/static` so they can be served by a CDN.
// This project serves everything from Node, so copy both into the standalone
// output to make it deployable as-is.
import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");

await rm(path.join(standalone, "public"), { recursive: true, force: true });
await rm(path.join(standalone, ".next", "static"), { recursive: true, force: true });
await mkdir(path.join(standalone, ".next"), { recursive: true });

await Promise.all([
  cp(path.join(root, "public"), path.join(standalone, "public"), {
    recursive: true,
  }),
  cp(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), {
    recursive: true,
  }),
]);

console.log("Copied public and .next/static into .next/standalone.");
