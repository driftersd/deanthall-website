# Redesign review, accessibility, and maintenance notes

## Visual direction

The staging site uses the provisional palette: `#202428` text, `#F8F7F4` background, `#EEEFEC` secondary background, `#283F52` primary accent, `#58616A` muted text, and `#8B423E` secondary accent. Major headings use a serif face; body copy uses a readable system sans-serif. Layouts are editorial and content-led, with restrained borders, generous whitespace, comfortable reading widths, and no startup gradients, neon AI imagery, or promotional slogans.

## Accessibility and performance baseline

The implementation uses semantic headings, `nav` labels, `main`, `footer`, figures with meaningful alt text, keyboard-focusable links and buttons, visible focus outlines, native `details` navigation on desktop, a labeled mobile menu, reduced-motion CSS, and a text alternative for the Research relationship diagram. It avoids animation-heavy effects and third-party analytics. Images use managed storage and the portrait is rendered at a constrained aspect ratio. A final WCAG 2.2 AA audit should still be run in a browser against the review build, including contrast tooling, keyboard-only navigation, screen-reader landmarks, and mobile zoom.

## Maintenance workflow

1. Update scholarly records in `client/src/content.ts`, not duplicated JSX. Keep one record per publication and preserve the distinction between category and status.
2. Add a new concept with a stable lowercase slug, then add its URL to `client/public/sitemap.xml`.
3. Add projects with a description, current status, audience, and public URL when verified. If part of a record is not ready, keep the record clearly labeled as verification-pending and do not present it as a completed product or verified application.
4. Replace the CV through the existing managed-storage workflow and update `siteMeta.cv` only after verifying the public route.
5. Add teaching evidence only when the material is authorized for public release and student information is anonymized.
6. When changing a legacy route, preserve the old URL through the Express server or add a tested redirect.
7. Before publication, run `pnpm check`, `pnpm test`, `pnpm build`, production deep-link smoke tests, and a browser accessibility/performance review.

## Owner verification list

- Confirm ORCID and institutional-profile URLs.
- Confirm the ProQuest thesis destination and whether the record should be linked publicly.
- Confirm project links and current status for ClearScribe, Alumbra, CogniMap, Stagecraft-AI, Read the Room, Despertar, and the Intellectual Lineage Project.
- Confirm whether any manuscript downloads are permitted.
- Confirm exact venue metadata, abstracts, citation wording, and dates for all publication records.
- Confirm the public CV PDF and whether personal contact information has been removed.
- Confirm teaching appointments, courses, materials, testimonials, and public release permissions.
- Confirm whether the LinkedIn and Substack links are the preferred professional profiles.
- Confirm whether the `Species Line Research Program` should be represented in the public research architecture or remain a CV-only record.
- The public storefront URL is `https://sociologicalimagination.printful.me/`. The public audit verified The Sociological Imagination branding, category navigation, visible apparel catalog, direct product slugs, public CDN mockup URLs, cart entry point, and privacy/cookie/terms/help links without entering checkout. The academic site now links to the existing storefront rather than duplicating its commerce infrastructure.
- The dedicated `/store` page uses the latest independent-store introduction and `Wear Your Sociology.` tagline. It displays three selected public storefront mockups in managed storage, with direct product links and no duplicated catalog or commerce controls. Product records retain extensible educational-association, suggested-reading, and related-link fields for future owner-approved additions.
- Printful documents a custom website address during Quick Store creation, but its public documentation does not confirm arbitrary branded subdomains such as `shop.deanthall.com`; no DNS change has been made. Confirm directly with Printful before proposing a branded subdomain.
- Confirm that no store promotion, purchase requirement, customer tracking, payment processing, fulfillment change, or claim about research or charitable support is introduced into the academic site.
