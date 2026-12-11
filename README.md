# Locum GNC — Website

Next.js 16 (App Router, TypeScript) rebuild of the Locum GNC public website.
The visual design is based on the 2026 static design in
`../new-design/Locum WEB/locum-gnc-site/`, using the company's real contact
details and partner logos from the legacy PHP site.

## Pages

| Route             | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `/`               | Homepage: hero, sample vacancies, pathways, process, payment, testimonials, partners |
| `/about`          | About, client and candidate offer, approach          |
| `/services`       | Locum staffing, temporary placements, permanent recruitment |
| `/vacancies`      | Job search and empty state (no live listings yet)   |
| `/organisations`  | Information for clients + staffing request form     |
| `/professionals`  | Information for clinicians + register-interest form |
| `/contact`        | Contact details, enquiry form, privacy information  |
| `/modern-slavery` | Modern Slavery Statement                            |

Also generated: `sitemap.xml`, `robots.txt`, Open Graph image and
`EmploymentAgency` JSON-LD.

## CRM wiring

- Live vacancies are read from the shared Neon `jobs` table (`status = 'open'`).
- Homepage testimonials are read from the shared Neon `testimonials` table
  (published only), falling back to the bundled sample quotes when empty.
- `/vacancies/[id]` shows the vacancy and accepts an application with a CV.
- New job applications are inserted into `applications` as `type = 'apply'`,
  `status = 'new'`, with `job_id` and a relative `cv_url` key.
- Contact, staffing and register-interest forms are inserted into the same
  table as `enquiry`, `client` and `register`, so the CRM sees everything.
- The homepage and `/vacancies` are force-dynamic so newly published jobs appear
  without a rebuild.
- CVs are written to the shared `CV_UPLOAD_DIR` folder (outside the website
  root) and downloaded through the authenticated CRM route, not publicly.

Legacy PHP URLs (`/about-us.php`, `/Vacancies.php`, `/contact.php`, etc.) are
permanently redirected to the matching new routes in `next.config.ts`, so
existing search results and inbound links keep working.

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

```bash
npm run build   # production build (also type-checks)
npm start       # runs the standalone server from .next/standalone
```

The build's `postbuild` step copies `public` and `.next/static` into
`.next/standalone` so that folder is a complete deployment. Set `PORT` to
override the default port (3000):

```bash
PORT=8080 npm start
```

## Editing content

All editable copy and data lives in `src/content/`:

- `site.ts` — company name, phone, email, address, social links, navigation, footer links
- `vacancies.ts` — vacancy cards shown on the homepage (marked `isSample`)
- `testimonials.ts` — feedback cards
- `partners.ts` — partner logo list
- `services.ts` — services list

Design tokens (colours, typography, spacing) are at the top of
`src/app/globals.css`.

## Enquiry forms

The three forms post to `POST /api/enquiry`. The route:

- validates required fields and email format server-side,
- ignores honeypot submissions,
- rate-limits by IP (6 requests / 10 minutes per process),
- stores each enquiry in Neon (`applications`, status `new`) when
  `DATABASE_URL` is set, so it appears in the CRM immediately,
- falls back to one JSON line in `data/enquiries.jsonl` only if Neon is
  unavailable (override the folder with `ENQUIRY_STORE_DIR`),
- optionally emails the enquiry via SMTP when `SMTP_HOST`, `SMTP_PORT`,
  `SMTP_USER`, `SMTP_PASS` and `MAIL_TO` are set (`SMTP_FROM` is optional),
- optionally forwards the record to `ENQUIRY_WEBHOOK_URL`
  (Zapier, Make, n8n, transactional email API, etc.).

Email failure never blocks or loses an enquiry: the record is stored first,
and the API response includes `emailSent` so you can verify delivery.

Copy `.env.example` to `.env.local` for local use. The domain's MX records point
to Microsoft 365, so `smtp.office365.com:587` with an actual mailbox is the
recommended SMTP route; GoDaddy/cPanel SMTP (`...secureserver.net:465`) is
also supported and is already covered by the domain's SPF record.

> File storage is enough for a single Node process. On hosts where the
> filesystem is replaced on deploy, set `ENQUIRY_STORE_DIR` to a persistent
> path **and** configure `ENQUIRY_WEBHOOK_URL` (or a transactional email
> service) so enquiries are never lost.

## Deployment (GoDaddy Node.js hosting)

The project builds with `output: "standalone"`, so the production server has
no runtime dependency on `node_modules`.

1. Build on a machine with Node 20.9+:

   ```bash
   npm ci
   npm run build
   ```

2. Upload the contents of `.next/standalone` to the application root. The
   folder already contains the built server plus `public` and `.next/static`
   (copied by the `postbuild` script), so nothing else needs uploading.

3. In the GoDaddy/cPanel Node.js app settings:

   - Node version: **20.9** or later
   - Application startup file: **server.js**
   - Add environment variables (at minimum `NODE_ENV=production`,
     `ENQUIRY_STORE_DIR`, and `ENQUIRY_WEBHOOK_URL` if used)
   - Set the application URL / domain and restart the app.

4. Point `www.locumgnc.co.uk` at the app and confirm HTTPS.

If the hosting panel only supports a fixed `app.js` entry point, create a
one-line `app.js` that requires `./server.js`, or ask GoDaddy support to set
the startup file to `server.js`.

Alternative: the same repository deploys unchanged to Vercel, Netlify or any
Node host. If you deploy to a serverless platform, replace the file store in
`src/app/api/enquiry/route.ts` with a database or email API.

## Accessibility and quality notes

- Skip link, visible focus styles, labelled fields, inline errors, an
  error summary that receives focus, and `aria-live` status messages.
- Mobile navigation traps page scroll while open and closes on `Escape`.
- Motion respects `prefers-reduced-motion` (the partner marquee stops).
- Colour pairs were checked against WCAG AA; muted text is `#576a7d`.
- No patient data should be submitted through the website forms.

## Project structure

```
src/
  app/            routes, metadata, sitemap, robots, API route
  components/     header, footer, cards, forms, bands
  content/        editable copy and data
public/assets/    logos, hero and section images, partner logos
```
