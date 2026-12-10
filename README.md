# CNC Intelligence — cncintelligence.my

Marketing site for **CNC Intelligence** (by Code N Code), Johor Bahru.
Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS v4 · Framer Motion.
Hosted on **GitHub Pages**; contact is by **WhatsApp** (floating button + contact section) and email.

## Local development

Requires Node.js 20+.

```bash
npm install
cp .env.example .env.local   # then set your WhatsApp number
npm run dev                  # http://localhost:3000
```

| Script              | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Dev server                                      |
| `npm run build`     | Static build into `./out` (type-checks + lints) |
| `npm run lint`      | ESLint                                          |
| `npm run typecheck` | `tsc --noEmit`                                  |
| `npm run format`    | Prettier (with Tailwind class sorting)          |

To preview the static build locally: `npm run build`, then serve `out/` with any static server (e.g. `npx serve out`).

## Editing content

- **All copy** lives in `content/site.ts`, including the WhatsApp messages each contact button pre-fills (`contact.whatsapp.options`).
- Translations: add `zh` / `ms` objects with the same shape as `en`, add the locale to `locales`, and register it in `content`. TypeScript flags missing keys.
- **Colours, radius, fonts**: design tokens at the top of `app/globals.css`. Accent per item/section: `lib/accents.ts`.
- **Photos**: drop files into `public/photos/` (see the README there). Missing photos are simply not shown.
- **Logo**: currently a code mark in `components/ui/Logo.tsx` and `app/icon.svg`.
- **Share image / Apple icon**: static PNGs `app/opengraph-image.png`, `app/twitter-image.png` (1200×630) and `app/apple-icon.png` (180×180). Replace them to change what shows when the link is shared.
- **Testimonials**: commented-out `<Testimonials />` slot in `app/page.tsx`. Only add real, permissioned quotes.

## Settings (environment variables)

| Name                   | Notes                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_WHATSAPP` | Digits only, international format, e.g. `60123456789`. Powers the floating button and contact buttons. If empty, the contact buttons fall back to email and the floating button is hidden. |
| `NEXT_PUBLIC_SITE_URL` | `https://cncintelligence.my`. Used for canonical URLs, sitemap, share image and structured data.                                                                                           |

They are baked in at build time. On GitHub they are **repository variables** (below); changing one needs a new deploy (push, or re-run the workflow).

## Deploy to GitHub Pages

The workflow `.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

One-time setup in the GitHub repo:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Secrets and variables → Actions → Variables tab → New repository variable:**
   - `NEXT_PUBLIC_WHATSAPP` = your number, e.g. `60123456789`
   - `NEXT_PUBLIC_SITE_URL` = `https://cncintelligence.my` (optional; this is the default)
3. **Actions tab → "Deploy to GitHub Pages" → Run workflow** (or push any commit). Wait for the green tick.
4. **Settings → Pages → Custom domain:** enter `cncintelligence.my` and save. (`public/CNAME` already holds it.)

## Connect cncintelligence.my

At your .my registrar's DNS panel, create these records (remove any old A/AAAA records for `@` and old `www` records first):

| Type  | Host / Name | Value                 |
| ----- | ----------- | --------------------- |
| A     | `@`         | `185.199.108.153`     |
| A     | `@`         | `185.199.109.153`     |
| A     | `@`         | `185.199.110.153`     |
| A     | `@`         | `185.199.111.153`     |
| AAAA  | `@`         | `2606:50c0:8000::153` |
| AAAA  | `@`         | `2606:50c0:8001::153` |
| AAAA  | `@`         | `2606:50c0:8002::153` |
| AAAA  | `@`         | `2606:50c0:8003::153` |
| CNAME | `www`       | `sashakhoo.github.io` |

The AAAA (IPv6) records are optional but recommended. Then:

1. Wait for DNS to propagate (minutes to a few hours). GitHub shows "DNS check successful" under Settings → Pages.
2. Tick **Enforce HTTPS** once it becomes available (GitHub issues the certificate automatically).

> Keep any existing **MX** records if `hello@cncintelligence.my` mailboxes are hosted elsewhere (Google Workspace, Zoho, etc.).
> Recommended: verify the domain under your GitHub account (Settings → Pages → Add a domain) to prevent takeover.

## SEO, AEO & GEO (Malaysia + Singapore)

- **Metadata**: `app/layout.tsx`. Title, description, Open Graph (`en_MY`, alternate `en_SG`), Twitter, canonical, hreflang `en-MY` / `en-SG` / `x-default`, and `geo.*` / `ICBM` meta for Johor Bahru.
- **Structured data**: `components/JsonLd.tsx` outputs `Organization` (with WhatsApp as contact telephone when set), `ProfessionalService` (geo, `areaServed` Malaysia + Singapore + JB/KL, all 6 services, languages), `WebSite` and `FAQPage`.
- **FAQ section** (`#faq`): direct, quotable answers for answer engines. Edit in `content/site.ts` → `faq`.
- **`/llms.txt`**: plain-text summary for AI assistants, generated from `content/site.ts`.
- **`robots.txt`** allows all crawlers, explicitly including AI search crawlers. `sitemap.xml` is generated.

### After launch

1. **Google Search Console**: verify `cncintelligence.my`, submit `/sitemap.xml`.
2. **Bing Webmaster Tools**: import from Search Console (ChatGPT search and Copilot use Bing's index).
3. **Google Business Profile** for Johor Bahru (service area: JB, KL, Singapore).
4. Consistent name, email and WhatsApp number on LinkedIn, Codencode Academy's site and directories; add those profile URLs to `sameAs` in `components/JsonLd.tsx`.
5. Validate with Google's Rich Results Test.

## Project structure

```
.github/workflows/deploy.yml   Build + publish to GitHub Pages
app/
  layout.tsx              Fonts, metadata, skip link, floating WhatsApp button
  page.tsx                Home (section order)
  privacy/page.tsx        PDPA privacy policy
  not-found.tsx           404 (exported as 404.html)
  opengraph-image.png, twitter-image.png, apple-icon.png, icon.svg
  llms.txt/route.ts, sitemap.ts, robots.ts, globals.css
components/
  sections/               Nav, Hero, HeroDiagram, Services, Process, Industries,
                          Products, Training, Faq, Contact, Footer
  ui/                     Button, Logo, Section, Reveal, Badge, IconTile, Photo,
                          SpotlightGroup, DrawLine, MotionProvider
  FloatingWhatsApp.tsx, JsonLd.tsx
content/site.ts           All copy (locale-keyed)
lib/                      icons, accents, site URL / WhatsApp helpers
public/                   CNAME, .nojekyll, photos/
```
