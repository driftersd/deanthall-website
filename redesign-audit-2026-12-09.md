# Dean Hall academic-site redesign audit

## Scope and preservation

The active public implementation before this redesign was a single-page React application in `client/src/App.tsx`. `client/src/pages/Home.tsx` was a separate, older implementation containing additional links and copy. The redesign keeps substantive records that remain verified, while moving the public experience to a route-based editorial architecture. The December 2026 checkpoint `9bd4409f` remains the restoration baseline and the redesign is review-only.

Existing public URLs are preserved for `/dean-hall-cv.pdf`, `/belief-in-election-conspiracies.pdf`, `/precautionary-principle-of-dignity.pdf`, `/favicon.ico`, and `/manus-storage/*`. Express continues to serve the Vite output from `dist`; `dist/public` remains only a build-time packaging mirror. Domains and DNS configuration are unchanged.

## Existing implementation audit

- **Navigation:** the older active experience exposed Home, About, Work/Research, Teaching, Writing, CV, Speaking, Press, and Connect as in-page anchors. The redesign promotes the requested academic architecture: Home, Research, Concepts, Publications, Teaching, Projects, Intellectual Genealogy, About, and CV. Contact remains in the footer.
- **Substantive links retained:** the public CV, Springer Nature article, Springer Nature Behind the Paper feature, the independently published book, Substack, LinkedIn, Alumbra, and CogniMap are represented where their status or URL is available.
- **Assets:** the approved warm library portrait remains the managed-storage portrait. No new external image CDN was introduced. Legacy source-CDN references found in the unused Home implementation were not reintroduced.
- **Downloads:** the public CV remains directly downloadable without a form gate. Legacy document routes remain server-preserved.
- **Claims requiring care:** the new interface distinguishes published scholarship, manuscripts under review, thesis, public scholarship, proposed research, and developing projects. Project records whose links or current status require confirmation are shown with that verification label rather than presented as completed or verified applications.
- **Design:** the old system used a light, serif-led academic presentation with a fixed navigation and repeated content cards. The redesign retains the scholarly restraint while improving hierarchy, whitespace, route-level navigation, focus treatment, reduced motion, and mobile behavior. The old `ideas.md` contains a Southern Gothic/Appalachian Noir direction for a prior music site, not the academic redesign brief, so it is not used as the visual source of truth.

## Revised information architecture

The homepage introduces the integrated research program. Research explains the six connected areas. Concepts provides permanent detail URLs for each theoretical contribution. Publications is structured and filterable. Teaching, Applied Sociology and Experimental Practice, Intellectual Genealogy, About, and CV each have dedicated landing routes. Concept, publication, and project records have stable slugs.

## Implementation boundary

This is a staging implementation. It has not been published. Owner-sensitive records, including ORCID, institutional profiles, ProQuest destination, project URLs and statuses, teaching evidence, permitted manuscript downloads, and the exact public CV file, remain verification items before publication.

## Public Sociology and store audit

The staging site now includes a primary Public Sociology route with three areas: Public Writing and Commentary, Sociology Beyond the Classroom, and The Sociological Imagination Store. The store is framed as a creative expression of public sociology and remains distinct from academic publications, teaching materials, and research pages.

The supplied public storefront URL, `https://sociologicalimagination.printful.me/`, is reachable and displays The Sociological Imagination brand with a public apparel catalog. The public audit verified category navigation, visible product names referencing Harriet Martineau, Ida B. Wells, Antonio Gramsci, and Michel Foucault, English and Spanish variants on multiple products, direct product slugs, public CDN mockup URLs, a cart entry point, and privacy, cookie, terms, and help links. The audit did not enter checkout or submit a transaction. The project still contains no platform credentials, checkout code, payment integration, fulfillment configuration, customer records, or order data. Therefore the redesign links to the existing storefront and does not migrate, duplicate, or modify commerce infrastructure.

The new review-only `/store` route uses the latest independent-store introduction and `Wear Your Sociology.` tagline, presents three selected storefront mockups from managed storage with direct verified product URLs, and keeps the store visibly separate from scholarship, research, publications, and teaching. Printful documents a custom website address during Quick Store creation, but its public documentation does not confirm that an arbitrary branded subdomain such as `shop.deanthall.com` can be connected. No DNS change was made.
