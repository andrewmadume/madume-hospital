# Verification record — 5 December 2026

## Build and automated checks

- Production build: passed (TypeScript, Vite and build-time React static rendering).
- 44 unique page routes and a custom 404 generated. Extensionless HTML aliases and directory index files are emitted for compatible static hosting.
- Automated tests: 29 passed across two test files. Coverage includes service and department search/category filtering, no-results reset, gallery filtering and lightbox focus, required enquiry validation, verified-recipient gate, encoded mailto drafts, mobile navigation, page coverage, FAQ presence and static HTML hydration.
- Static output validation: 88 HTML files checked, 2,454 local link references and 402 image references resolved, zero failures.
- Local HTTP verification: all 44 unique routes returned 200 and their expected page heading. Contact routes with and without a trailing slash returned the correct content.
- npm dependency review after updates: zero known vulnerabilities reported.

## Browser checks

- Homepage inspected at desktop and mobile sizes. Responsive widths checked at 390, 768 and 1440 pixels; no document overflow and no broken loaded images observed.
- Mobile navigation opened and linked to Medical Services. Diagnostics filtering plus radiology search returned exactly one service.
- Production gallery lightbox opened, advanced and closed. FAQ accordion expanded.
- Contact required-field validation displayed the expected clear alert. No enquiry was transmitted.
- After correcting static route handling, a fresh browser tab showed no errors or warnings while visiting contact, FAQ and gallery and exercising their interactions.
- No full external accessibility certification, Lighthouse score or public-hosting check is claimed. Keyboard semantics, visible focus, labels, native dialog/accordion behaviours and reduced-motion styling are implemented; further assistive-technology review can accompany hospital content approval.

## Development environment limitation

The normal Vite development server was attempted, but native esbuild dependency scanning encountered a Windows sandbox directory-access error. The production build, production preview and tests pass. The final project retains standard portable dependencies rather than patching vendor files for this environment. Use npm run build followed by npm run preview here; npm run dev remains the standard development command outside this sandbox restriction.

## GitHub and deployment

- Target repository: https://github.com/andrewmadume/madume-hospital
- Target branch: main.
- Cloudflare Pages configuration: React (Vite), npm run build, dist output, repository root; verified Cloudflare build runtime Node 22.23.4.
- Cloudflare Pages deployed successfully from the connected GitHub main branch. Automatic deployments are enabled.
- Verified public HTTPS URL: https://madume-hospital.pages.dev/
- Latest successful production deployment: c4a96e02-9ede-4630-8dfb-09887f179005, source commit 93a8f31bc1b57f055a326739ef1d1b4375536fdd. Cloudflare reported success in 43 seconds.
- Initial successful deployment: f506207e-6aa9-4264-9433-1b1969a71ad9, source commit 3aa51f2a49b7c85014704170e1a6649fe962e9f2.
- Live HTTP verification: all 44 unique page routes and 17 assets returned 200; JPEG and WOFF2 signatures passed.
- Security headers verified: CSP, nosniff, DENY framing, referrer policy and permissions policy. Unknown route returned the custom 404 with HTTP 404.
- Live browser checks: service and department filters, gallery next/close, FAQ expansion and contact required-field validation passed. No console errors or warnings were observed.
- Canonical URL and absolute Open Graph image URL verified in the live browser. Sitemap includes 44 routes.
- Live responsive widths checked at 390, 768 and 1440 pixels: no horizontal overflow or broken loaded images observed.
- Detailed live verification evidence is saved in outputs/live-verification.json in the delivery workspace. Deployment/editing instructions are in README.md.

## Content approval still required

Hospital operational identity, licences, staff credentials, services, facilities, contact details, location, opening/visiting hours and genuine photographs remain unconfirmed. All are clearly labelled or withheld. Legal drafts require approval by the hospital’s responsible party. The enquiry form is gated until a verified email is configured. Search indexing remains disabled until the preview is approved for operational launch.
