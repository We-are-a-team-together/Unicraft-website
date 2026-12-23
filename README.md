# Website_creator — Pack A (foundation)

Fresh code from scratch. Blank reusable template: placeholder content only,
no real business name, logo, footage, contact details or API keys anywhere.

## What Pack A contains

- `index.html` — homepage: thin header, looping background video area with
  overlay eyebrow/headline/subtext, four bottom buttons
  (Projects / Just Feedback / Gallery / Get in Touch), top-right menu listing
  all 11 pages. Two headers: laptop banner (round logo left + business name),
  phone either the same banner or a rectangular logo-as-header strip —
  owner chooses in Business Details. All colours, fonts and the logo come
  from `data.json`; nothing is hard-coded.
- `data.json` — business details, homepage settings, the 11-page registry
  (menu labels incl. Our Craft, Behind the Tools, Accreditations,
  "Just boring / small print" on two lines, Questions People Ask,
  Areas We Cover; renameable labels, hideable pages) and per-page SEO
  title/description/share picture with proper Google titles
  (Contact / Services / About / Terms and Privacy). Gallery YouTube fields
  ship empty.
- `core.js` — renders header, menu and homepage from `data.json`, applies
  branding as CSS variables, hides hidden pages from menu and buttons,
  sets the page title/meta from the SEO fields, and renders an admin
  Preview draft when opened with `?preview=1`.
- `admin/index.html` — opens with the token box only. After unlocking:
  time-of-day greeting and cards (title + simple explanation), one per
  page plus Business Details, SEO and Business Cards.
- `admin/core.js` — shared core: token in sessionStorage only, load
  `data.json`, merge-save only the edited slice via the GitHub Contents API
  (owner/repository from Business Details, so it works on a custom domain),
  image upload as a repository file with replace-deletes-old, Preview of
  the unsaved draft. Note: image uploads go live immediately, separately
  from Save; abandoning a draft does not undo an upload.
- `admin/business-details.html` — working slice: name, short name, tagline,
  logo upload, phone header style, colours, fonts, phone, email, address,
  company number, GitHub owner/repository. Preview + Save. Every field
  explained in plain English.
- `admin/homepage.html` — working slice: background video link, overlay
  words/size/colour/font/position, choice of the four buttons.
  Preview + Save. Every field explained.
- `admin/*.html` (12 more) — clearly labelled placeholder cards for the
  remaining slices (Projects, Just Feedback, Gallery, Get in Touch in
  Pack B; Our Craft, Behind the Tools, Accreditations, legal, Questions,
  Areas, SEO in Pack C; Business Cards in Pack D). They load the shared
  core and show the card title; Preview/Save are disabled.
- `.nojekyll` — so GitHub Pages serves the files as-is.

## How to test locally

```bash
cd Website_creator
python3 -m http.server 8000
```

Open `http://localhost:8000/` for the homepage and
`http://localhost:8000/admin/` for the admin. The homepage renders from
`data.json` with no build step. Admin Preview works locally; admin Save and
logo upload need a real GitHub repository, a token with write access to it,
and the owner/repository fields filled in Business Details — they cannot be
tested against a local folder.

## What is NOT in Pack A

- The other 10 website pages (only the homepage exists; menu/button links
  to them will 404 until their packs land).
- Working slices for Projects, Just Feedback, Gallery, Get in Touch,
  Our Craft, Behind the Tools, Accreditations, legal, Questions, Areas,
  SEO (incl. sitemap button) and Business Cards (20 templates).
- Page rename/hide editing UI (the flags exist in `data.json` and are
  honoured by the menu/buttons, but no admin screen edits them yet).
- Footer rendering (homepage has no footer by design; other pages arrive
  with their packs).
- GitHub Pages enablement, custom domain wiring, and any upload to GitHub.
