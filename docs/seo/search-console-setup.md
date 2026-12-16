# Google Search Console and Bing Webmaster Tools — setup

These steps need the owner's Google and Microsoft accounts and access to the DNS for fleetarabia.com. No code change is needed.

## Google Search Console (about 10 minutes, plus DNS wait)

1. Open https://search.google.com/search-console and choose **Add property**, then **Domain**.
2. Enter `fleetarabia.com` (no https, no www). A Domain property covers www, erp, portal and book in one place.
3. Google shows a **TXT record** (`google-site-verification=...`). Add it at the DNS provider for fleetarabia.com (probably the Hostinger panel → Domains → DNS):
   - type TXT, name `@`, value as shown.
4. Wait 5–60 minutes, then click **Verify**.
5. **Sitemaps** → submit `https://www.fleetarabia.com/sitemap.xml`.
6. **URL inspection** → paste each `/solutions/...` address → **Request indexing** (7 pages).
7. **Settings → Users:** add anyone else who needs to see the reports.

**Keep erp., portal. and book. out of search results:** check the Pages report after 2–4 weeks. If ERP screens show up as indexed, ask for a `noindex` header on those hosts. That is ERP server work, not website work.

## Bing Webmaster Tools (about 5 minutes)

1. Open https://www.bing.com/webmasters and sign in.
2. Choose **Import from Google Search Console** (fastest, once Google is verified), or add the site and verify with the DNS CNAME/TXT Bing offers.
3. **Sitemaps** → submit `https://www.fleetarabia.com/sitemap.xml`.
4. **URL Inspection** → each `/solutions/...` page → **Live URL**, then **Request indexing**. Bing still shows an old "Indexing allowed: No" for these pages, saved from when they were 404s before 2026-09-26.

## IndexNow (Bing and others, no account needed)

After a deploy is live: `node scripts/indexnow.mjs /resources/new-page`. It tells Bing which pages changed. Google does not use IndexNow.

## Is the host blocking Google?

On 2026-12-16 requests that only *named themselves* Googlebot or bingbot got 403 from the Hostinger CDN on most pages, while a normal browser and Google-InspectionTool got 200. This may only be the CDN refusing imitations. The "Test live URL" button cannot settle it, because it uses Google-InspectionTool. Check **Settings > Crawl stats > By response** and **Pages > Blocked due to access forbidden (403)**.

## After 4 weeks, send these back so the content plan can use real data

- **Performance → Queries:** the top 50 queries with impressions.
- **Pages report:** anything "Crawled – currently not indexed" or "Excluded".
