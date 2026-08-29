# Project TODO

- [x] Inspect the active managed project baseline, including its existing source structure and development configuration.
- [x] Clone and inspect `driftersd/deanthall-website` at its current `main` commit as the migration source of truth.
- [x] Compare committed public copy, imagery, navigation, route paths, section order, and server/build configuration against the managed project.
- [x] Reconcile migration-specific source differences without redesigning, rewriting public copy, changing imagery, modifying URLs, or reordering sections.
- [x] Preserve the production repair so the server serves the Vite build output from `dist` rather than `dist/public`, with no Azure Static Web Apps configuration.
- [x] Add or retain focused automated coverage for production static-file and SPA deep-link fallback behavior.
- [x] Run `pnpm check`, `pnpm test`, and `pnpm build` successfully.
- [x] Run a production preview smoke test for the homepage and a non-root deep link.
- [x] Review the complete task tracker and save an unpublished checkpoint for user review.
- [x] Save the unpublished review checkpoint and record its version identifier: `1c307529`.
