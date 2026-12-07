# CERAMIC STORY — Premium Showroom Website

A responsive Next.js App Router website starter for Ceramic Story, Baner, Pune. It includes 24 brand detail routes, 13 product-category routes, seven original inspiration articles, contact/showroom pages, metadata, sitemap, robots, LocalBusiness JSON-LD and optional GA4 tracking.

## Requirements
- Node.js 20.9 or newer
- npm

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Environment
- `NEXT_PUBLIC_SITE_URL`: canonical production origin. Replace the provisional domain with the actual verified domain.
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID`: GA4 measurement ID (for example `G-XXXXXXXXXX`). Leave blank until the real property is created.

## Image replacement
All current Unsplash images are illustrative editorial imagery. They are not actual Ceramic Story showroom photos and must not be represented as such.
- `public/images/showroom/`: add genuine exterior, signage, interior, Duravit display, vanities, sanitaryware, locks and faucet/shower display photographs.
- `public/images/brands/`: add official logo files only where the business has the right to use them. Until then, brand names are rendered as typography, not fabricated logos.
- `public/images/categories/`: replace the editorial category imagery with licensed or business-approved imagery.
- `public/images/og/ceramic-story.jpg`: add a 1200×630 social sharing image.
Use WebP/AVIF, provide descriptive alt text, and retain responsive image sizes.

## GA4 event map
| Event | Trigger | Parameters |
|---|---|---|
| `page_view` | GA4 config / page navigation | GA4 default |
| `phone_click` | Phone links | `contact` |
| `whatsapp_click` | WhatsApp links | `contact` |
| `enquiry_form_attempt` | Demonstration form validation | `interest` |
| `showroom_visit_click` | Add to relevant visit CTAs before launch | `placement` |
| `directions_click` | Add to directions links before launch | `placement` |
| `brand_page_view` | Add page-view event in brand route if desired | `brand` |
| `category_interaction` | Add category interaction event if desired | `category` |

The core GA4 loader reads `NEXT_PUBLIC_GA4_MEASUREMENT_ID`. Test events using GA4 DebugView and Tag Assistant. Do not publish a fabricated measurement ID. Review consent requirements before enabling analytics.

## Search Console
1. Verify the actual production domain in Google Search Console using a DNS TXT record or another supported method.
2. Set `NEXT_PUBLIC_SITE_URL` to the canonical domain and deploy.
3. Submit `https://YOUR-DOMAIN/sitemap.xml`.
4. Inspect key URLs and check Google's selected canonical.
5. Validate JSON-LD with Rich Results Test / Schema Markup Validator.
6. Monitor indexing, search performance, mobile usability and Core Web Vitals.
Verification and indexing are not claimed complete by this project.

## Enquiry form status
The form currently validates fields in the browser but does not send, store or submit data. Its status message explicitly tells visitors this. Connect a real, secured enquiry backend or a verified CRM/form provider before launch; then update the notice and privacy policy only after testing delivery and consent.

## Brand and content accuracy
No product models, specifications, prices, certifications, awards, reviews, ratings, years in business, customer counts or authorised-dealership claims are invented. Confirm current stock, product range and brand relationships with the business before publishing.

## QA checklist
- [ ] Replace provisional production domain.
- [ ] Add real Ceramic Story showroom photographs and label illustrative images appropriately.
- [ ] Confirm official brand assets and permission to use them.
- [ ] Verify phone, WhatsApp, email and directions links on mobile.
- [ ] Test all 24 brand routes and 13 category routes.
- [ ] Test all seven article routes and legal pages.
- [ ] Test layouts at 375, 430, 768, 1024, 1366 and 1920px.
- [ ] Check keyboard focus, heading hierarchy, contrast and reduced motion.
- [ ] Test sitemap, robots, canonical URLs and JSON-LD.
- [ ] Configure real GA4 ID and validate events.
- [ ] Connect and test a real enquiry delivery service before claiming submissions.
- [ ] Review privacy and terms with the business / legal adviser.
- [ ] Run Lighthouse and fix Core Web Vitals issues.

## Build
```bash
npm run build
npm start
```
