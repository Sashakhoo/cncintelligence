# CNC Intelligence — cncintelligence.my

Marketing site for **CNC Intelligence** (by Code N Code), Johor Bahru.
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Resend.

## Local development

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Dev server                             |
| `npm run build`     | Production build (type-checks + lints) |
| `npm start`         | Serve the production build             |
| `npm run lint`      | ESLint                                 |
| `npm run typecheck` | `tsc --noEmit`                         |
| `npm run format`    | Prettier (with Tailwind class sorting) |

## Editing content

- **All copy** lives in `content/site.ts`. Change text there; components read from it.
- Translations: add `zh` / `ms` objects with the same shape as `en`, add the locale to `locales`, and register it in `content`. TypeScript flags missing keys. (Routing per locale, e.g. `app/[locale]/`, still needs to be added when you ship them.)
- **Colours, radius, fonts**: the design tokens are in the `@theme` block at the top of `app/globals.css`.
- **Icons**: content refers to icon keys; the key → Tabler icon map is `lib/icons.tsx`.
- **Testimonials**: there is a commented-out `<Testimonials />` slot in `app/page.tsx`. Only add real, permissioned quotes.
- **Logo**: the logo is currently a code mark (`components/ui/Logo.tsx`, `app/icon.svg`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`). Replace these when the real logo is ready.

## Environment variables

| Name                   | Required    | Notes                                                                                                                                                                                                    |
| ---------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | yes         | From resend.com → API Keys.                                                                                                                                                                              |
| `CONTACT_TO_EMAIL`     | yes         | Inbox for form submissions. Comma-separate for several.                                                                                                                                                  |
| `CONTACT_FROM_EMAIL`   | recommended | Sender, e.g. `CNC Intelligence <website@cncintelligence.my>`. The domain must be verified in Resend. If unset, `onboarding@resend.dev` is used, which can only deliver to your own Resend account email. |
| `NEXT_PUBLIC_WHATSAPP` | recommended | Digits only, international format, e.g. `60123456789`. The WhatsApp button is hidden if empty.                                                                                                           |
| `NEXT_PUBLIC_SITE_URL` | yes         | `https://cncintelligence.my`. Used for canonical URLs, sitemap, OG and JSON-LD.                                                                                                                          |

`NEXT_PUBLIC_*` values are baked in at **build time**: redeploy after changing them.

### Contact form

`app/actions/contact.ts` is a Server Action that validates with zod (`lib/contact-schema.ts`), drops bots via a hidden honeypot field (`website`), rate-limits to 5 submissions per IP per 10 minutes (`lib/rate-limit.ts`), and sends through Resend with `reply-to` set to the visitor. The rate limiter is in-memory and per-instance; switch to Upstash / Vercel KV if you need a strict global limit.

**Resend domain setup:** in Resend → Domains, add `cncintelligence.my` and create the DNS records it shows (SPF/DKIM TXT + MX on a `send` subdomain) at your DNS provider. Then set `CONTACT_FROM_EMAIL` to an address on that domain.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project** → import the repo. The framework preset is detected (Next.js); keep the defaults.
3. Under **Environment Variables**, add the five variables above (Production and Preview).
4. Click **Deploy**. Check the `*.vercel.app` URL, and send a test form submission.

## Connect cncintelligence.my

1. In Vercel → Project → **Settings → Domains**, add `cncintelligence.my` and `www.cncintelligence.my`. Set the apex as primary and have `www` redirect to it.
2. At your .my registrar's DNS panel (e.g. MYNIC reseller, Exabytes, Shinjiru, Cloudflare), create:

   | Type  | Host / Name | Value                  |
   | ----- | ----------- | ---------------------- |
   | A     | `@`         | `76.76.21.21`          |
   | CNAME | `www`       | `cname.vercel-dns.com` |

   Use the exact values Vercel shows on the Domains page if they differ (Vercel sometimes gives a project-specific CNAME target). Remove any old A/AAAA records for `@` and old `www` records first.

3. Wait for DNS to propagate (minutes to a few hours). Vercel issues the HTTPS certificate automatically once the records verify.
4. Alternative: point the domain's **nameservers** to Vercel (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`) and manage DNS there. If you do, recreate any email (MX) and Resend records in Vercel DNS.

> Don't delete existing **MX** records if `hello@cncintelligence.my` mailboxes are hosted elsewhere (Google Workspace, Zoho, etc.).

## SEO, AEO & GEO (Malaysia + Singapore)

- **Metadata**: `app/layout.tsx`. Title, description, Open Graph (`en_MY`, alternate `en_SG`), Twitter, canonical, hreflang `en-MY` / `en-SG` / `x-default` (one English site for both markets), and `geo.*` / `ICBM` meta for Johor Bahru.
- **Structured data**: `components/JsonLd.tsx` outputs `Organization`, `ProfessionalService` (geo coordinates, `areaServed` Malaysia + Singapore + JB/KL, an offer catalog of all 6 services, languages), `WebSite` and `FAQPage`.
- **FAQ section** (`#faq`): written as direct, quotable answers for answer engines and AI overviews. Edit the questions in `content/site.ts` → `faq`; the page and the `FAQPage` schema both update.
- **`/llms.txt`**: plain-text summary for AI assistants (`app/llms.txt/route.ts`), generated from `content/site.ts`.
- **`robots.txt`**: allows all crawlers and explicitly allows AI search crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, etc.). Remove any from `app/robots.ts` you'd rather block.
- Service areas, coordinates and languages live in `brand` in `content/site.ts`.
- `app/sitemap.ts`, OG image `app/opengraph-image.tsx`, favicon `app/icon.svg`.

### After launch (off-site steps that matter most for local and AI search)

1. **Google Search Console**: verify `cncintelligence.my`, submit `/sitemap.xml`. A `.my` domain is already geo-associated with Malaysia; Singapore reach comes from content, schema and links.
2. **Bing Webmaster Tools**: import from Search Console. ChatGPT search and Copilot draw on Bing's index.
3. **Google Business Profile**: create one for Johor Bahru (service-area business covering JB, KL, Singapore if you have no public office). This is the single biggest local signal.
4. **Consistent NAP** (name, address, phone) on LinkedIn company page, Codencode Academy's site, and Malaysian/Singapore directories. Add those profile URLs to `sameAs` in `components/JsonLd.tsx`.
5. Validate with Google's Rich Results Test and the Schema.org validator.
6. Publish case studies (with permission) and practical articles over time; answer engines cite specific, factual pages.

## Project structure

```
app/
  actions/contact.ts      Server Action (Resend)
  layout.tsx              Fonts, metadata, skip link
  page.tsx                Home (section order)
  privacy/page.tsx        PDPA privacy policy
  not-found.tsx           404
  opengraph-image.tsx, twitter-image.tsx, apple-icon.tsx, icon.svg
  llms.txt/route.ts       AI-readable site summary
  sitemap.ts, robots.ts, globals.css
components/
  sections/               Nav, Hero, HeroDiagram, Services, Process, Industries,
                          Products, Training, Faq, Contact, ContactForm, Footer
  ui/                     Button, Logo, Section, Reveal, Badge, IconTile, MotionProvider
  JsonLd.tsx
content/site.ts           All copy (locale-keyed)
lib/                      icons, site URL / WhatsApp helpers, zod schema, rate limiter
```
