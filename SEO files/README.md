# Scento search: first preview patch (13 December 2026)

Target: storefront hadizzz001/scento, base 009ed9e5. These four files add the Shop search title, description and production canonical, plus the actual Next.js robots.txt and sitemap.xml routes. This is repository-shaped code, not the previous standalone sitemap fixture. No checkout, client-facing SKU codes, price rules, catalogue values, independent claims, or WhatsApp behavior change.

- Unit tests: node --test policy.test.mjs (Node 22+).
- Apply only app/ files after checking the latest branch for route conflicts; run the app’s build under Netlify preview before merging. The included unit tests do not establish that the complete storefront build or deployed headers work.
- Only Netlify CONTEXT=production exposes crawl targets. Unset, local and preview contexts return a crawl disallow, an empty sitemap and Shop noindex/no-follow. Access-protect private previews independently; robots.txt is not access control. Inspect preview HTTP headers as well as HTML/XML. Check the production environment reports the expected context before release.
- Verify the canonical appears once; sitemap includes Home, Shop and the three exact winter product routes. Catalogue prices and positive web stock verified Dec 13 (La Nuit-inspired $5, Cortina $6.60, Coco-inspired $5), not physical stock. Recheck before release; no stock counts included in the live patch.
- After explicit production approval, verify all five targets return HTTP 200, robots/sitemap return HTTP 200, the dedicated shop title and canonical are in initial HTML, and Search Console accepts the sitemap if access is granted. This does not solve per-product metadata, server-rendered internal links, or ranking measurement.
