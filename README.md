# Madume Hospital

A premium, responsive hospital information website built in the existing andrewmadume/madume-hospital repository. The repository was empty at inspection. This implementation is strictly front-end only: the deployed output is static HTML, CSS, JavaScript, local fonts and photographs.

## Content status

This is a clearly labelled website preview. No operational status, accreditation, clinical availability, staff identity, address, telephone, email, opening hours, equipment or hospital capacity is asserted. Service and department directories are proposed editorial categories, not available clinical services. Photographs are representative stock imagery and never described as genuine Madume Hospital photographs.

The site remains noindex and robots.txt disallows crawling until verified hospital information and legal approval are supplied. Legal pages are drafts requiring hospital review. Do not remove these disclosures until the underlying information is verified.

## Features and pages

- Homepage with original SVG branding, healthcare imagery, hospital introduction, values, proposed care directories, patient guidance and contact calls to action.
- About, proposed Medical Services (13 categories) and service detail pages.
- Proposed Departments (12 categories) and department detail pages.
- Medical Team with nine role-based profile placeholders and fields for verified professional information.
- Facilities with unverified categories clearly identified as editorial prompts.
- Patient Information and ten interactive FAQs.
- Gallery with nine category filters, representative imagery and a native dialog lightbox with previous/next controls, Escape dismissal and focus restoration.
- News & Health with filtered sample article cards and individual placeholder pages.
- Contact, draft Privacy Policy and Healthcare Disclaimer.
- Search and category filtering, responsive navigation with medical-service dropdown, active links, keyboard support, skip link, accessible labels and reduced-motion support.
- General enquiry validation and a separately activated mailto draft. Preparation is blocked until a verified hospital email is configured.
- Route-specific titles, descriptions and Open Graph text in 44 statically generated pages, plus a custom 404. No runtime server or server API is required.
- Security headers for Cloudflare Pages, local assets and no third-party tracking scripts.

## Stack

React 19, TypeScript, Vite, React Router, Lucide icons, custom responsive CSS, Vitest and Testing Library. Node is used only for local development and build-time static HTML generation. There is no deployed Node server, database, authentication, patient portal, patient record system or payment processing.

## Requirements and commands

Use Node 22.12 or newer (Node 24 LTS recommended). From the repository root:

    npm ci
    npm run dev
    npm test
    npm run build
    npm run preview

Development runs on http://127.0.0.1:5173 and production preview on http://127.0.0.1:4173. The build type-checks TypeScript, creates Vite assets, then generates all route HTML using React at build time. It emits both directory index files and extensionless-compatible HTML aliases. Deploy the dist directory only. The .prerender directory is a disposable, ignored build intermediate.

## Folder structure

    public/
      logo.svg, favicon.svg
      images/                Local representative photographs
      fonts/                 Manrope and its OFL licence
      _headers               Cloudflare static security headers
      robots.txt             Preview indexing protection
    src/
      App.tsx                Shared layouts, pages and interactions
      App.test.tsx           Interaction and route tests
      data.ts                Editable hospital details and directories
      main.tsx               Client hydration / development entry
      styles.css             Responsive brand styling
    scripts/
      prerender.mjs          Build-time static HTML and optional sitemap
      assets.mjs             Original stock photo download helper
      font.mjs               Font download helper
    index.html               Base metadata and application entry
    vite.config.mjs          Build configuration
    wrangler.toml            Static Cloudflare Pages configuration

## Editing hospital details

Edit the hospital object in src/data.ts. Empty telephone, email, address, hours and visitingHours fields intentionally display awaiting-confirmation messages. Supply only verified details. Never use fictitious phone numbers, email addresses or street addresses. The hospital emergency telephone remains unpublished; add any future emergency UI only after explicit verification.

hospital.siteUrl is configured as https://madume-hospital.pages.dev. The build generates canonical links, absolute Open Graph image/URL metadata and sitemap.xml. Before public search launch, review all content, update index.html robots metadata to index, follow, update public/robots.txt and add the actual sitemap URL. The preview defaults are deliberate. No Hospital structured data is emitted while hospital identity and location are unverified; add verified structured data during operational launch, without inventing addresses or clinical services.

## Services and departments

Edit serviceRows and services in src/data.ts. Each record includes a stable slug, title, category, icon, summary, proposed care areas and confirmed flag. Departments derive from these records and can be extended independently. Update proposed labels, availability notices and detail-page copy together only after hospital approval; setting a boolean alone does not constitute verification. Keep unconfirmed categories clearly disclosed or remove them. Every service/department slug automatically receives a static detail page during the build.

## Staff profiles

The teamRoles list and Team component define nine editable role placeholders. Replace placeholders only with approved names, professional photographs, verified designation and qualifications, department, biography and areas of expertise. Obtain appropriate consent for publication. Role categories do not confirm staffing. Do not attach stock portraits to fictitious staff identities.

## Facilities, news and photographs

Facility categories in the Facilities component are editorial spaces only. Add an actual facility showcase only when the hospital confirms it exists. Replace sample articles in src/data.ts with approved announcements or appropriately medically reviewed education, adding actual approved publication dates and review details in the presentation. Until then the article pages intentionally contain no medical advice.

Replace files in public/images and update their descriptive alternative text, captions and galleryItems records. Images must be optimised and suitable for their intended crop. Do not remove representative-image labels until images actually depict Madume Hospital and have publication permission. galleryCategories supports eight requested categories plus All images; categories without supplied images show an honest empty state. The original download helpers are optional and are not run during deployment. Manrope is bundled locally under the SIL Open Font License; see public/fonts/OFL.txt.

## Contact form and privacy

The form requires name, valid email, category, subject, general message and privacy acknowledgement; phone is optional. Values exist only in React/DOM memory. No fetch requests, analytics, cookies, localStorage, sessionStorage or form action transmit this data. When a verified email is configured, successful validation reveals a mailto link. The visitor must separately open their own mail application, review and send the email. No success message implies delivery. Without the configured address, the form explains that nothing was sent or stored. Native email application behaviour and URL length support vary; keep enquiries brief and general.

Do not send medical records, diagnoses, prescriptions, results or any confidential health information. This website cannot process appointments, triage emergencies or provide medical advice. Hosting providers may keep technical access logs; the hospital must approve its hosting terms, retention practices, responsible party and privacy contact before operational launch.

## Cloudflare Pages deployment

Current state: deployed and verified on Cloudflare Pages at https://madume-hospital.pages.dev/. The existing GitHub repository is connected, production branch is main, automatic deployments are enabled, build command is npm run build, output directory is dist, and the verified Cloudflare build used Node 22.23.4. All 44 page routes and 17 assets were checked over HTTPS; the custom 404 and security headers passed. Live browser filtering, gallery, FAQ and contact validation passed without console errors or warnings.

1. Sign in at https://dash.cloudflare.com/ and open Workers & Pages.
2. Create an application, select Pages and connect the existing GitHub repository andrewmadume/madume-hospital. Grant access to that repository if requested.
3. Set production branch to main and root directory to the repository root.
4. Choose React (Vite), set build command to npm run build and output directory to dist. Use Node 24 (NODE_VERSION=24 if needed).
5. Save and deploy. There are no application secrets or runtime bindings to configure. Do not enable databases, Functions or other backend services.
6. Record the actual returned pages.dev URL. Test its HTTPS homepage and deep links, refresh a detail page, verify CSS/images/fonts, filters, gallery, FAQs and contact validation, and inspect the browser console.
7. Update hospital.siteUrl with that verified URL, rebuild and push. Keep noindex while the site contains unverified preview information.
8. A custom domain can be added in Pages after domain ownership is verified.

Official reference: https://developers.cloudflare.com/pages/configuration/build-configuration/
Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/

Alternative authenticated CLI deployment for an existing Pages project:

    npx wrangler pages deploy dist --project-name madume-hospital --branch main

This requires the owner’s Cloudflare login/authorisation and an existing project. Never commit Cloudflare credentials. _headers applies to static assets on Cloudflare Pages; local Vite preview does not enforce it.

## Verification and limitations

Run npm test for service/department filters, empty states, lightbox interactions and focus restoration, mobile navigation, route coverage and enquiry validation including the verified-recipient gate and encoded mailto behaviour. npm run build checks TypeScript and produces all 44 pages plus a 404. See QA.md for observed checks and outstanding deployment verification.

There is no patient data storage or backend. No contact channel is enabled without verified details. Maps and social links intentionally remain placeholders. Medical, operational and legal approval are outstanding. A website preview does not establish that the hospital is operational or licensed.

## Image credits

Local representative photographs were sourced from Unsplash. Source image identifiers are recorded in scripts/assets.mjs and scripts/responsive-assets.mjs; the homepage asset source is https://images.unsplash.com/photo-1576091160399-112ba8d25d1d. Representative photos are not hospital evidence. Review suitability and licence terms before replacing or republishing imagery in other contexts.
