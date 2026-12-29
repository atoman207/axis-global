# AXIS Globalworks website

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui, Framer Motion, React Hook Form and Zod.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run lint
npm run build && npm start
```

Node.js 20.9 or newer. Without mail settings, `npm run dev` saves inquiries to `.data/inquiries.jsonl`.

## Before launch

1. **Company details** in `src/config/company.ts`: legal name, registration number, VAT number, address, email, phone.
   Empty values are not shown on the site. Dutch business customers look for these details.
2. **CTO** in the same file: name, portrait, LinkedIn.
3. **Mail settings**: copy `.env.example` to `.env.local`, or set the variables at your host.
   In production the form tells visitors it is unavailable until `SMTP_HOST`, `INQUIRY_TO` and `INQUIRY_FROM` are set.
4. **Case studies** in `src/content/en/projects.ts`: they describe what the live websites show.
   Have someone who worked on each project check the text, above all `scope`.
5. **Privacy page** in `src/content/en/privacy.ts`: matches what the code does. Have it reviewed.

## Where things are

| What | Where |
| --- | --- |
| Company facts | `src/config/company.ts` |
| All text, per language | `src/content/en/` |
| Project facts, map positions | `src/data/projects.ts` |
| List of public pages (sitemap and 404) | `src/data/routes.ts` |
| Pages | `src/app/[lang]/` |
| Inquiry form | `src/components/contact/`, `src/app/[lang]/contact/actions.ts`, `src/lib/` |
| Colours, type sizes, grid | `src/app/globals.css` |

## Common changes

**Add a project.** Add an entry to `src/data/projects.ts` and its text to `src/content/en/projects.ts`; TypeScript reports
anything missing. Put `cover.webp` and `detail.webp` (1800 × 1125) and `mobile.webp` (585 × 1266) in
`public/projects/<slug>/`. The page, sitemap, share image and map follow automatically.

**Add results to a project.** Fill in `verifiedResults` once the client has confirmed the figures.

**Add a page.** Create it under `src/app/[lang]/` and add its path to `src/data/routes.ts`. Without that, it returns 404.

**Add Dutch.** Add `"nl"` to `locales` in `src/i18n/config.ts`, then create `src/content/nl/` with the same files as `en`
and register it in `src/content/index.ts`. TypeScript lists everything that is still missing. Dutch pages appear under `/nl`, with
hreflang tags and sitemap entries. A language switcher in the header still has to be added.

## Good to know

- English pages have no prefix (`/services`). `src/proxy.ts` maps them to `app/[lang]` and handles unknown addresses.
- The inquiry form is validated in the browser and again on the server, has a bot trap, and allows five inquiries per ten
  minutes per visitor. That limit is kept in memory per server instance.
- The site sets no cookies and loads nothing from third parties. If you add analytics, update the privacy page, and check
  whether you need consent.
- The map uses an azimuthal equidistant projection centred on Amsterdam. Land shapes come from Natural Earth (public domain).
- The typeface is Schibsted Grotesk (SIL Open Font License).
