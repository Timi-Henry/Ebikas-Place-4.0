# Screen 01 — homepage review

Reference: [Design bible](DESIGN-BIBLE.md). Status: local review, not approved for Screen 02.

## Chelsea revision — awaiting visual approval

The homepage owns its masthead, search, menu drawer, merchandise cards, deal rail and footer. It no longer renders Nav, ProductCard, ProductCarousel or Footer. Other pages retain those components until separately approved. Shared services include Clerk, product data, taxonomy, theme, wishlist and shopping drawers. Keep catalogue image corrections and production authentication configuration separate from layout changes.

- B means the dark Chelsea campaign, EP wordmark, announcement, six navigation labels, outlined controls and collection sidebar. C means the lighter Off Duty cards only. The Lagos Edit is excluded. This supersedes the initial Fresh Kicks direction.
- A single campaign area has a manual next button, no timed rotation. Product cards use real inventory and photos, never campaign art as a substitute. Keep display-only products separate.
- [Nike](https://www.nike.com/za/) grouped links under Men on hover in Edge. [ASOS](https://www.asos.com/men/) and [Farfetch](https://www.farfetch.com/gh/shopping/women/items.aspx) provided navigation structure references only. Use local taxonomy, prioritize the selected family, retain audience where applicable, and keep all departments accessible. Allow 100 ms hover intent and 200 ms exit grace, ArrowDown to enter, Escape to close, expandable sections on phones.
- Campaign asset: public/chelsea.png, generated with imagegen using the approved concept as input. Prompt: Use case: image edit, asset for ecommerce campaign. The reference image is a layout mockup. Recreate ONLY the studio product photograph of the single floating brown Chelsea boot that is in the top desktop banner. Output ONE isolated standalone photorealistic premium fashion photograph 3:2 landscape. Reframe on the boot, not the whole wide banner: exactly one beautifully lit full cognac pebble-grain leather boot with dark brown elastic gusset, brown leather pull tab, and black treaded outsole angled exactly like reference (toe pointing to lower left, heel higher on right) hovering over the edge of the same black stone plinth, warm rim light, very subtle smoky near-black background fading to pure black at left edge and top. The boot centered in frame takes up about 78% width and 84% height, full pull tab visible with a little black margin, complete sole inside frame. Keep shot identical in spirit and proportions. Remove every graphic element: NO words, letters, marks, arrows, lines, text, icons, UI or borders. No other objects or people. No website, no screenshots, no split panels or mobile.

## Earlier iteration evidence (before Chelsea)

- Edge, signed out: recorded 320, 390, 768, 1024, 1440 and 2037px widths in both themes. No horizontal document overflow. The first product section started at y=348, 367, 436, 493, 622 and 600px respectively. The 2037 × 883 campaign was about 424px tall. The discovery strip scrolls independently.
- Phone and desktop search received input focus and Escape returned it to the trigger. Opened the phone menu and checked account, orders, wishlist, cart, appearance and departments.
- Two orderable items appeared once each. Desktop uses side-by-side image and price within each card; phone uses square images above the price. Samples carry Display only labels in a separate section. A failed catalogue request showed a notice instead of invented stock. An image timeout displayed Photo unavailable.
- The loading shell now includes the header and campaign. Rechecked the narrow layout and pickup wording after the initial captures. The jewelry promotion requires relevant inventory; the price shortcut can still appear for other affordable items.
- See tests/home-collections.test.ts for deduplication, sold-out and invalid price exclusion, sale boundaries, sample isolation, small assortments and collection limits.

## Still open

- Replace the artwork assigned to Black Shirt with a verified product photo through the catalogue. One display-only belt photo timed out. No catalogue records were edited.
- Before launch: verify actual touch input, 200% text zoom, reduced motion, long seasonal copy, carousel pause/resume with deeper sale inventory, and a full link-by-link listing and history pass. Measure production performance separately. Desktop still uses the existing category links, not an animated mega-menu.
- Get homepage approval before starting discovery and search.
