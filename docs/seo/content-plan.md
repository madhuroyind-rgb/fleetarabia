# FleetArabia — content plan (articles)

Status: plan for owner approval, 2026-11-19. No article has been written yet.

## Why

- The site has 19 indexable pages, and only 2 of them are articles: about 350 words each, published 2026-07-09.
- Solution pages target buyers who already search for "car rental software".
- Nothing targets the far larger set of searches people make while running the business: Salik, fines, handover disputes, lease billing, VAT on rentals. Those searches bring visitors who later need the software.

## Rules for every article

1. **Claims come only from `product-fact-validation.md` §D (D1–D18).** Each brief below lists the D items it may use. Nothing from §E: no AI, no live GPS or geofencing, no direct Salik, Police or Saher link, no live card payments, no KSA/GCC/Middle East, no e-invoicing, no limousine module, no customers, fleet sizes or savings.
2. **Teach first, then the product.** At least 70% of each article is useful on its own: steps, checklists, examples. FleetArabia appears in one section near the end, plus the call to action.
3. **800–1,400 words**, one H1, H2 per step or question, one table or checklist where it helps.
4. **Every article links up to exactly one pillar page** (listed per brief) and to /contact, and is linked from /resources.
5. **Market:** UAE (AED, UAE VAT, Salik, RTA) until the UAE-versus-global positioning decision is made. Every brief below is UAE-specific, because that is where the product works today (fact A-8).
6. **Facts about UAE rules** (VAT rates, Salik, fines, RTA) are checked against the official source when writing, and the source is linked. Nothing about government processes is written from memory.
7. **Author:** a named person if the owner agrees (gives the Article JSON-LD a real author). Otherwise "FleetArabia".
8. Keywords below are **starting hypotheses**, not measured volumes. Confirm them with Google Search Console (after setup) or Google Keyword Planner before writing, and keep whichever wording people actually search.

## The plan: 12 articles over 6 months (2 per month)

| # | Month | Working title | Target search (hypothesis) | Pillar it links to | Safe claims it may use |
|---|---|---|---|---|---|
| 1 | 1 | How to recover Salik tolls from rental customers: a step-by-step process | salik charges rental car, recover salik from customer | /integrations | D8, D15 |
| 2 | 1 | Vehicle handover and return inspection checklist for rental companies (free template) | vehicle handover checklist, car rental inspection checklist | /solutions/vehicle-inspection | D5, D6 |
| 3 | 2 | Traffic fines on rental cars in the UAE: who pays and how to allocate them | traffic fines rental car uae, fine on rented car | /integrations | D9 |
| 4 | 2 | UAE VAT on car rental and leasing invoices: what each invoice line needs | vat on car rental uae, vat on vehicle lease | /solutions/billing-finance | D1, D15 |
| 5 | 3 | Long-term car leasing vs rental: how to price, contract and bill each | long term car lease vs rental, corporate car leasing | /solutions/fleet-leasing | D4, D15 |
| 6 | 3 | Rent-a-car damage disputes: how to document damage so the charge holds | car rental damage dispute, rental car damage charge | /solutions/vehicle-inspection | D5, D6 |
| 7 | 4 | Moving a rent-a-car business off spreadsheets: a 30-day plan | car rental management system, rental software vs excel | /solutions/car-rental-software | D1, D2, D3 |
| 8 | 4 | Fleet fuel cost control: reviewing ENOC and ADNOC fuel-card statements per vehicle | fuel card statement analysis, fleet fuel cost | /solutions/fleet-management | D10 |
| 9 | 5 | Workshop job cards for fleet maintenance: from service booking to vehicle release | workshop job card, fleet maintenance workflow | /solutions/workshop-management | D11 |
| 10 | 5 | Driver licence and document expiry tracking for fleet operators | driver licence expiry tracking, driver document management | /solutions/fleet-management | D7 |
| 11 | 6 | School bus route planning and attendance: what operators need to track | school bus management, school transport routes | /solutions/chauffeur-transport | D13, D14 |
| 12 | 6 | Billing transport contracts per trip, hour, day or kilometre | transport contract billing, bus rental billing | /solutions/chauffeur-transport | D13, D15 |

Order: articles 1–4 come first because they match the pages that already exist and the strongest UAE-specific searches (Salik, fines, VAT, handover).

## Added outside the plan

- **2026-12-16: UAE e-invoicing for car rental and leasing companies** (`/resources/uae-e-invoicing-car-rental-companies`). Reason: the first mandatory date is January 1, 2027. Written from the Ministry of Finance texts listed at the top of the page file. The "no e-invoicing" rule above is replaced by section I of the fact document: built and checked, **not sent**. Review the page when FleetArabia connects to an Accredited Service Provider, and before July 1, 2027.
- Articles 11 and 12: school and bus transport left the site on 2026-12-16. Drop article 11. Article 12 is for chauffeur and limousine contracts only.

## Brief template (filled in per article before writing)

- **Reader:** who searches this, and what they are trying to get done.
- **Answer in the first 100 words.**
- **Outline:** H2s, with the one table or checklist.
- **Official sources to cite:** for example the RTA, Salik or the Federal Tax Authority page.
- **Product section:** 2–4 sentences, D-items only.
- **Internal links:** pillar, /contact, one related article.
- **Title (≤60 characters) and description (≤155 characters).**

## Fixes to existing resources

- **"ERP Integration Checklist"** (/resources/erp-integration-checklist) contradicts the site's position that FleetArabia *is* the ERP. `check-content.mjs` forbids "ERP integration" everywhere else.
  - Proposal: retitle it "ERP Selection Checklist for Rental and Fleet Businesses" with a new URL, plus a 301 redirect from the old one.
  - Owner decision; not done.
- **"Fleet Digital Transformation Guide":** expand from about 350 words to 800+, or merge it into article 7.

## Measuring it

- **Search Console:** impressions and clicks per article, monthly. Rewrite the title of any article that has impressions but a click-through rate under 1% after 3 months.
- **Leads:** /contact form submissions, using the source field if one is added later.
