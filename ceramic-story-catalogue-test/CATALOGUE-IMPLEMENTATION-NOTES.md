# Ceramic Story catalogue update

## Changes in this update
- Added a brand-specific image collection data file at `src/data/brand-collections.ts`.
- Brand detail pages now show a responsive image collection for brands with clearly matching local assets, with collection enquiry links.
- Brands without a clearly matching local image show an enquiry state instead of being shown with another brand's imagery.
- Added the existing brand logo directory to the Products page so visitors can open each brand's dedicated page.
- Updated homepage category cards to use matching local gallery images where those assets exist.
- Replaced the Gallery page's repeated remote stock-image IDs with the project's local curated gallery assets.
- Added Roca to the brand data because it appears in the supplied brand list/logo assets.
- Added responsive styling for brand collection cards.

## Content integrity
- Existing local image assets were reused. No product model numbers, prices, technical specifications, or stock claims were invented.
- Images with a clear brand association in their filenames are used on that brand's page. Other brands show an enquiry prompt until matching manufacturer imagery is added.
- Some local promotional/lifestyle images may be illustrative rather than official manufacturer catalogue photographs. Verify rights and product details before presenting them as official product catalogue content.

## Verification
- All newly referenced local image paths were checked against `public/`.
- A full Next.js build/typecheck was not run in this environment because dependency installation did not complete within the available time. Run `npm ci`, `npm run typecheck`, and `npm run build` locally before deployment.
