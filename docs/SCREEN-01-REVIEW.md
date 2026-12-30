# Screen 01 — homepage review

Reference: [Design bible](DESIGN-BIBLE.md). Status: local review, not approved for Screen 02.

## Evidence

- Edge, signed out: recorded 320, 390, 768, 1024, 1440 and 2037px widths in both themes. No horizontal document overflow. The first product section started at y=348, 367, 436, 493, 622 and 600px respectively. The 2037 × 883 campaign was about 424px tall. The discovery strip scrolls independently.
- Phone and desktop search received input focus and Escape returned it to the trigger. Opened the phone menu and checked account, orders, wishlist, cart, appearance and departments.
- Two orderable items appeared once each. Desktop uses side-by-side image and price within each card; phone uses square images above the price. Samples carry Display only labels in a separate section. A failed catalogue request showed a notice instead of invented stock. An image timeout displayed Photo unavailable.
- The loading shell now includes the header and campaign. Rechecked the narrow layout and pickup wording after the initial captures. The jewelry promotion requires relevant inventory; the price shortcut can still appear for other affordable items.
- See tests/home-collections.test.ts for deduplication, sold-out and invalid price exclusion, sale boundaries, sample isolation, small assortments and collection limits.

## Still open

- Replace the artwork assigned to Black Shirt with a verified product photo through the catalogue. One display-only belt photo timed out. No catalogue records were edited.
- Before launch: verify actual touch input, 200% text zoom, reduced motion, long seasonal copy, carousel pause/resume with deeper sale inventory, and a full link-by-link listing and history pass. Measure production performance separately. Desktop still uses the existing category links, not an animated mega-menu.
- Get homepage approval before starting discovery and search.
