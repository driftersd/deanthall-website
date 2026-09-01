# Restoration Baseline Record

The requested restoration baseline is the historical Google-indexed public site described by Dean Hall in the task brief. The connected Git history and the available public archive snapshot did not contain the supplied title and hero wording, so this implementation treats Dean’s exact supplied copy and correction rules as the authoritative recovery specification.

The existing public visual system, single-page navigation, hero treatment, section sequence, and academic/professional tone remain in place. The restoration changes academic framing, factual content, research hierarchy, and metadata only.

Desktop verification confirmed the restored hero identity, the four research-area cards, the distinction between selected publications and current manuscripts, the revised CV appointment, and the footer identity without a visual-system replacement. Mobile verification at 375×812 confirmed the existing compact navigation, portrait-first hero treatment, and readable restored identity line remain intact.

Live-domain verification after the DNS correction confirmed that the apex DNS record now resolves publicly and that the deployed custom-domain page can be reached. The live page reflects the previously published checkpoint, so it still shows the superseded framing until the restored site is reviewed and published. The live host also displays a "Made with Manus" badge that is not present in the project-owned application source or managed preview; it appears to be host-provided rather than a site-controlled footer or page element.

The `www` host now redirects once to the apex and reaches the deployed page, so the earlier redirect loop is resolved. The live page confirms that the host-provided badge remains visible on the deployed domain, while the local project preview contains no corresponding page-owned markup or credit.

After the user disabled the host-level branding toggle, browser verification of both the apex and `www` routes confirmed that the custom domain remains reachable, `www` redirects once to the apex, and the visible "Made with Manus" badge no longer appears. The live content remains the earlier published version until the restored checkpoint is intentionally published.
