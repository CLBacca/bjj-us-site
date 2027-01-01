# bjj-us.com

The BJJ-US marketing site and the legal pages the app links to.

- **Home, feature, families, support and compare pages:** a Next.js app
  (`app/`, `components/`, `lib/`), exported as static files. The content
  pages share `components/content-page.tsx` (navbar, text styles, questions,
  the "Start Trial" box, footer) and `lib/page-metadata.ts`.
- **Legal, waiver and confirmed pages:** plain HTML with one stylesheet
  (`public/assets/site.css`), in `public/`. Next copies `public/` into the
  export unchanged, so those URLs never change.

Served by GitHub Pages from the `out/` folder that
`.github/workflows/deploy.yml` builds on every push to `main`. The Pages
source must be set to **GitHub Actions**; the custom domain is `bjj-us.com`.
To roll back to the old plain-HTML site, set the Pages source back to "Deploy
from a branch" on a commit from before the switch.

```bash
npm ci
npm run dev      # http://localhost:3000. The static pages load too: /support/, /terms/ …
npm run build    # static export to out/
npx serve out    # preview the export exactly as Pages serves it
```

The home page's FAQ lives in `lib/faq.ts`; the visible FAQ and the FAQPage
structured data are both built from that list. The trial length is in `lib/trial.ts`.

The "Set up my gym" form (`components/trial-signup.tsx`, `lib/trial-request.ts`)
sends to `api.bjj-us.com/public/trial-request` (JJ APP `src/trial_request.py`),
which emails support@bjj-us.com and a confirmation to the gym owner; locally to
`127.0.0.1:8001`, with `CORS_ALLOW_LOCALHOST=1` on that backend. If it can't
send, the page offers the visitor's own email app instead.

Languages: the text links at the top right (`components/language-links.tsx`:
the codes PT, ES and EN; no flags) go to
`/pt/`, `/es/` and `/`. The menu, footer and trial form are translated in
`lib/i18n.ts` and `lib/trial-text.ts`; the feature and legal pages are in
English only.

Visits are counted by our own backend, without cookies (`lib/site-stats.ts`,
JJ APP `src/site_stats.py`), and shown on admin.bjj-us.com, in the BJJ-US area.
A new page shows there as "other" until it's added to `PAGES` in
`site_stats.py`. Tag links you share with `?utm_source=instagram` (or
`youtube`, `reddit`, `email`), since many apps don't say where a visit came
from.

The free waiver by email (`components/waiver-by-email.tsx`) sends to
`/public/free-waiver` (JJ APP `src/waiver_kit.py`), which emails the Word file
in `public/assets/` with a checklist. The three follow-up tips are off: they
need our postal address (`MARKETING_ADDRESS` on the backend, with a Resend key
that may cancel emails), then `NEXT_PUBLIC_WAIVER_TIPS: "1"` for the build in
`deploy.yml`.

| Path | Page |
| --- | --- |
| `/` | Home (Next.js: `app/page.tsx`) |
| `/privacy/` | Privacy Policy for Gyms — BJJ-US as the gyms' service provider |
| `/privacy/app/` | App Privacy Notice for members — linked from the app and App Store Connect |
| `/privacy/gym-template/` | Privacy policy template gyms adapt for their own websites |
| `/privacy/connection-bjj/` | Connection BJJ Academy's own privacy policy, hosted for the gym (email and phone load live from Gym details) |
| `/terms/` | Terms of Use — linked from the app |
| `/support/` | Support / FAQ — App Store support URL |
| `/bjj-attendance-app/` | Feature page: confirmed check-ins and attendance |
| `/bjj-belt-tracking/` | Feature page: belts, stripes, promotion guidelines (numbers mirror the backend's DEFAULT_GUIDELINES) |
| `/bjj-gym-waivers/` | Free sample waiver (`lib/sample-waiver.ts`, the same text as the app's template; its Word file is `public/assets/bjj-waiver-template.docx` — change them together), signing in the app and online |
| `/bjj-membership-dues/` | Feature page, shown as available since 2027-01-01 (needs Stripe Connect on in production): members' dues charged automatically (JJ APP `src/dues.py`; the payer's page is `/pay/`). 0.0% on dues is for founding members only (the first 5 gyms); every other 0.0% claim on the site covers shop, lesson and event payments |
| `/branded-gym-app/` | Feature page: each gym's name, logo and colors |
| `/founding-gyms/` | The offer for the first 5 gyms. The promises are the owner's: change them only when the owner does. When the 5 places are taken, take this page, its footer link and the home page line down |
| `/families/` | Kids and families — App Store Age Suitability URL: how children use the app, what it leaves out, who sees a child's information |
| `/waiver/?gym=<subdomain>` | A gym's waiver for trial students (no account yet); `&t=<token>` is a lead's personal link. Talks to `api.bjj-us.com/public/waiver` (JJ APP `src/waiver_web.py`); locally to `127.0.0.1:8001` |
| `/app/` | One download link for posters and QR codes: iPhones and iPads go straight to the App Store; Android goes to Google Play once `ANDROID_LIVE` in the page is `true` (until then it shows "coming soon"); computers see both stores. Printed codes point here, so never move it |
| `/video/` | The one-minute app video (`public/assets/video/`) with a short list of what it shows, to send to gym owners. Shared by link only. The video's sources are in the app repo's folder on the owner's PC (`assets/store/promo-video-bjj-us`) |
| `/timer/connection-bjj/` | Connection BJJ's round timer for the gym TV (one self-contained file, no API): the app's presets, phase colors and sounds; TV remote arrows + OK. Hosted for the gym |

`/terms/` and `/privacy/app/` are used by the app and by Apple: never move or
rename them. Keep `public/.well-known/apple-app-site-association` (universal
links) and `public/CNAME`.

The privacy pages describe what the app actually stores (see
`JJ APP/src/account_router.py` for what account deletion erases). Change it in
the same commit as any app change that collects new data — all three privacy pages — and bump their dates.

## Search engines and AI answers

- `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt` (a plain summary for AI crawlers) are served at the root. Add every new public page to the sitemap and to `llms.txt`, and link it from the footer (`components/footer.tsx` and the static legal pages' footers).
- FAQ structured data: on the home page it's built from `lib/faq.ts`. On the support page and the four feature pages, the `application/ld+json` in the head repeats each page's FAQ word for word: change both together.
- The site shows no prices (removed 2026-11-22): gyms email support@bjj-us.com for pricing. Don't add prices anywhere (pages, `llms.txt`, the structured data, store listings) without the owner's OK.
- Pages that shouldn't be in search carry `<meta name="robots" content="noindex">`: `/waiver/`, `/privacy/connection-bjj/`, `/privacy/gym-template/`, `/timer/connection-bjj/`, `/app/`, `/video/`.
- IndexNow: the key file is `public/b1f9426e5ac69dc2d83389e464500bfd.txt`. After a deploy changes pages, tell Bing and the other IndexNow engines:

  ```bash
  curl "https://api.indexnow.org/indexnow?url=https://bjj-us.com/&key=b1f9426e5ac69dc2d83389e464500bfd"
  ```
