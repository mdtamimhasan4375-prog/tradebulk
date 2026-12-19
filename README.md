# TradeBulk

A wholesale B2B marketplace connecting buyers with verified manufacturers and trading companies. Static HTML/CSS/JS, ready for GitHub Pages (no build step, no framework, no external requests beyond the bundled photographs).

## Pages

`index` · `catalog` · `product?id=` · `suppliers` · `supplier?id=` · `sell` (become a supplier) · `rfq` (request for quotation) · `logistics` (freight estimator) · `checkout` · `login` · `signup` · `forgot` · `dashboard` · `about` · `contact` · `faq`

Each page is a small HTML shell (`data-page` attribute) rendered by `app.js` with `style.css` — the same house architecture as the other projects in this collection.

## What's inside

- **30 wholesale products** across packaging & cartons, textiles & garments, electronics components, food & beverage bulk, building materials, beauty & personal care and office & stationery, from **8 suppliers** (6 verified; manufacturers and trading companies in China, Bangladesh, Taiwan, Türkiye, Vietnam, South Korea, Malaysia and the UAE). Every product carries SKU, MOQ, pack size, a four-step tier price ladder, lead time, stock, origin, certifications and a specification table.
- **Catalog** with search and filters (category, supplier country, max MOQ, max unit price, verified-only, ready-to-ship), seven sort orders, dense list/grid toggle, wishlist and compare-up-to-3. Tier-price strips on every card show all quantity breaks.
- **Cart grouped by supplier** with MOQ and pack-multiple enforcement (clear messages with the nearest valid quantity), live tier pricing and "add N more to unlock the next tier" hints.
- **Checkout** with promo codes (`TRADE10`, `FIRSTORDER`, `BULK500`), freight mode selection, BulkPoints redemption, PO number field and Net-30 / Net-60 terms alongside card payment (format + checksum validation, never stored). Orders persist with a reference and supplier-grouped lines.
- **RFQ flow:** send one request for a product or category; suppliers in that category reply with unit price, lead time and freight quotes stored in the dashboard; accepting a quote adds it to the cart at the locked price.
- **Suppliers:** directory with country/type/verified filters, storefront pages with ratings and response rates, follow, and messaging with stored replies.
- **Sell:** category commission calculator (4–7%) plus a listing form that publishes straight into the catalog with an auto-generated tier ladder, manageable and delistable from the dashboard.
- **Logistics:** freight estimator (origin, destination region, weight, volume, insurance) quoting sea / air / express / road with transit times; bookings saved to the dashboard.
- **Accounts:** business signup (company, business type, country) / login / forgot-password with reset code / logout. Passwords are stored only as salted iterated hashes in `localStorage`, never in plain text and never sent anywhere.
- **Dashboard tabs:** orders (with quick reorder), RFQs & quotes, wishlist, messages, following, my listings, freight bookings, BulkPoints, profile/settings.
- **BulkPoints:** 500 on signup, 1 point per $1 of merchandise, 1,000 points = $10 at checkout.
- Dark/light theme toggle (persisted), toast notifications, form validation throughout, fully phone-responsive.

All state persists in the browser under the `tradebulk_v1` localStorage key.

## Images

37 photographs from Pexels (free licence), downloaded and resized locally — see `images/SOURCES.md` for file-by-file subjects and photo-page URLs. No hotlinks.

## Design

Industrial B2B: deep navy and slate with amber accents, dense data tables, tier-price strips, verified-supplier badges and a warehouse/logistics feel. Original CSS, system font stacks only.
