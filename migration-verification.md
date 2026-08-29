# Migration Verification Record

The migration source is `driftersd/deanthall-website` at commit `c5d78a248b2e6bac99b4e4e1c1bf4f7dce876d5e` on `main`. Its public implementation is the root `src/` Vite application, not the placeholder `client/` scaffold also committed in that repository.

The managed project now reproduces the source site’s visible navigation and section sequence: Home, About, Research Program, Publications & Manuscripts, Writing, Teaching, Curriculum Vitae, Connect, and the footer. The source portrait is served through managed storage, while the source document URLs remain available as redirects to their managed-storage equivalents.

The migration corrected an output-path discrepancy: Vite now emits its static build directly to `dist`, and the production Express server serves its own bundled directory, which is `dist` at runtime. No Azure Static Web Apps configuration exists in the managed project.

Desktop visual verification at 1280×720 confirmed the fixed navigation, hero portrait, source typography and color system, research cards, subsequent section order, and footer render without a visual redesign.
