# Ebika’s Place | Design bible

**Working rule:** Read this before each screen. Build a single screen, check its implementation against the relevant criteria below, record evidence and deviations, give the user a local preview, then wait for explicit approval. Do not treat passing tests or publishing a commit as visual sign-off.

## Review sequence

Replace each screen in place. Remove its old markup, styles and variant switches instead of hiding them under new selectors. Keep other routes working until their own migration. Share data models, authentication, commerce actions and accessibility behavior, not the retired page layout. Test direct load, navigation away and back, mobile and desktop, and both themes. Homepage reference: Chelsea header and campaign, Off Duty cards.

1. Homepage: campaign → orderable inventory → departments → relevant editorial/deals → clearly marked samples → service and footer. A second campaign needs separate approval.
2. Discovery: category listing, search, sort, filters and no results.
3. Product: gallery, variants, rating, out of stock and display-only states.
4. Wishlist, bag, pickup, delivery and payment states.
5. Account, orders, addresses, admin and recovery screens.

For each screen, capture desktop and phone in both themes. Record sizes, input tests, failing states and deliberate departures. Keep a change local until it is ready for review. Treat real product and fulfilment data as more important than filling space in a layout. Preserve checkout protections. This document incorporates the reference study, including the limits of what was measured.

## Decision
Keep the energy of Fresh Kicks. Change what happens after the first glance. The homepage should answer three questions in sequence: **What can I wear? Is it available in my size? How do I get it in Lagos?** Use the imagery to sell a look, then let shoppers get from that look to something they can actually order. Do not build six competing navigation systems.

### How to read this
I identified the six original reference tabs in the non-streaming Edge window, selected each, and used a separate Edge profile for repeatable interactions and responsive checks. Public first-party pages supplement restricted views. No submitted forms, orders or account actions. All measurements are CSS pixels; a resized 390px desktop browser tests responsive layout, not a physical touch device. Measurements are snapshots of a particular region, viewport and state. “Declared” means a computed CSS transition, not a recording of the entire interaction. No credible end-to-end route easing was observable. Timings in the build specification are **proposals**, not attributed to a reference.

| Reference and screen | Evidence obtained | What remains unverified |
|---|---|---|
| Zellerfeld home + Kugun V2 | Desktop and 390 layout, scroll, menu, product page, transition declarations | Card hover obstructed by overlay; no confirmed homepage-to-product animation |
| Nike ZA Air Max | Search, collapsed filter rail, scroll, image sizes at two widths | Mobile grid measured under location prompt; no submitted search, applied facet or verified hover swap |
| Farfetch GH Kate | Original Edge product page, opened size list, dismissed without selection | Separate test session denied; no narrow render or animation measurement |
| Klarna US | Confirmed network restriction; public shopping, store and brand documentation | Exact directory, live interactions and mobile not observable |
| Tesla US | Original Edge page structure, changing campaign, Vehicles menu | Second session denied; after Page Down original window capture failed. Scroll snapping, mobile and timing not verified |
| ASOS Men | Original Edge navigation, promotion, carousel structure; public menu | Independent session denied; no confirmed hover, live search, filter or mobile behavior |
| Ebika local | Desktop and phone layouts, search focus, hover styles, inventory counts and earlier four theme captures | Development loading variability is not a production benchmark |

## Comparison matrix
| Site | Primary job | Signature decision | Use at Ebika’s | Leave behind |
|---|---|---|---|---|
| [Zellerfeld](https://www.zellerfeld.com/) | Discover unfamiliar footwear | Product silhouettes, named colourways, fit assurance | Wide footwear feature; generous tap targets; size help | Intercepting overlays; custom-fit promises |
| [Nike ZA](https://www.nike.com/za/w/air-max-shoes-a6d8hzy7ok) | Narrow a large range | Search suggestions and grid that reclaims filter space | Shop, search and results | Full taxonomy on a tiny catalogue |
| [Farfetch GH](https://www.farfetch.com/gh/shopping/women/christian-louboutin-kate-pumps-item-14089895.aspx) | Reduce hesitation | Variant price and scarcity where size is chosen | Product and cart | Unexplained price jumps and unverified urgency |
| [Klarna](https://www.klarna.com/us/shopping/) | Find value across sellers | Search and multiple routes to deals | Price shortcuts and accurate savings | Financing language or marketplace complexity |
| [Tesla](https://www.tesla.com/) | Present one campaign | One subject, short proposition, paired paths | Hero and seasonal feature | Forced full-screen slides or autoplay video |
| [ASOS Men](https://www.asos.com/men/) | Browse fashion by intent | Editorial entry followed by shoppable curation | New-in, occasions and seasonal collections | Repeated sale strips and sprawling menus |
| [Ebika’s Place](http://localhost:3023/) | Move from discovery to local fulfilment | EP mark, orange shoe story, real pickup address | Preserve these anchors | Repeated demos, dead-end promotions and excess badges |

## Reference notes
### 01 · Zellerfeld — show the shape before the specification
**Visual language.** White lettering, coral action colour (rgb 255 94 62), dark surfaces and a distinctive mix of wide display lettering and compact technical labels. At 1440, New In had a 1345 × 36 heading box with 30px Lateral Zeller TM. The 14px Phonic header actions measured 116 × 36 and 114 × 36. The navigation trigger was 36 square and the input 451 × 36. Product imagery measured 298 × 168, with a 14px model link. At 390 the image was still 294 × 166: the product keeps its visual weight instead of shrinking into a tiny tile.

**Journey.** The fit guarantee precedes discovery. Newness, demand, use case and price are distinct browsing reasons. A named model, maker and colour choices communicate more than a sales badge. On [Kugun V2](https://www.zellerfeld.com/products/kugun-v2), the 390 layout had 310 × 302 media, a 213 × 56 primary action and 56 square save control. The gallery explains swipe, wheel and keyboard input. That is useful on the detail page, not a reason to put purchase buttons on every card.

**Motion.** The header declares a 150ms transform and the product layer declares 300ms with cubic-bezier(.4,0,.2,1). An overlay intercepted the attempted card hover and click, so the destination was opened independently. Do not infer a 3D effect or page morph. Use a small second-angle reveal only where another real photo exists; never let an invisible overlay intercept the entire row.

### 02 · Nike — give filtering space back to products
**Visual language.** The ZA page uses near-black #111 controls, Helvetica Now Text Medium (16px controls, 24px/31px collection heading) and Helvetica Now Display Medium (32px regional heading). Flat square imagery gives colourways comparable scale. On a 1440 viewport the filter toggle measured 142 × 26, sort 91 × 24, facet rows 188px wide, and a desktop product image expanded from 343 to 430px after hiding filters. Phone images measured 192px square. That is a materially different grid, not simply hidden controls.

**Journey.** Search revealed suggested model terms before typing. The collection combines count, subfamily shortcuts, sorting and facets including gender, price, sale, colour and height. Cards expose the model, category and price, sometimes a single merchandising cue. The declared image opacity transition was 280ms. Location selection initially competed with the shop; don’t put an area prompt in front of Lagos visitors. Ask for delivery area when it matters.

**Adapt.** Search for “boots” should surface a matching category and actual matches. A filter button should state how many filters are active, not merely change colour. At small inventory counts, remove empty facets, retain sort and show the real count.

### 03 · Farfetch — put uncertainty beside the decision
**Visual hierarchy.** The Ghana listing separates brand, model, original price, current price, guide, size control, purchase and fulfilment. Four gallery positions cover the neutral patent pump. The product’s blush finish and red sole should provide the colour, not a panel full of badges. Use restrained sans-serif and white space as the interpretation; exact fonts, palette and columns were not measured.

**Journey.** Opening Select size in the original window revealed EU sizes and variant prices: 37 and 39 were $493 while 38 was $815. The final available unit was flagged on 40.5. The accordion exposed highlights and material details separately. Delivery timing appeared directly after the purchase action. The [same item on Farfetch](https://www.farfetch.com/shopping/women/christian-louboutin-kate-pumps-item-14089895.aspx) confirms the gallery and specifications; prices vary by market.

**Adapt.** Visible chips make Ebika’s shorter size run faster to scan. If stock is aggregate, show “5 in stock” once, never “last one in L”. A selected size changes price only when the backend actually provides variant prices. No imitation return guarantee. Preserve a visible sold-out message and allow saving.

### 04 · Klarna — make value searchable
The [US directory](https://www.klarna.com/us/store/) and shopping route returned 403 in local Edge. The following is from public first-party material, not an interactive or pixel-level test. [Brand colour rules](https://brand.klarna.com/brand-colors) give pink, white and black different roles from secondary campaign backgrounds. [Typography guidance](https://brand.klarna.com/typography) separates expressive headlines from Klarna Text. The lesson is disciplined contrast, not copying pink.

[Shopping](https://www.klarna.com/us/shopping/) foregrounds product or brand search and short category labels, with daily offers, brand discovery and popular products lower down. The [Nike storefront](https://www.klarna.com/us/store/a873ff40-0eb1-4cd1-aea1-7e9cc0ce883d/Nike/shop/) illustrates filters, discount percentages, current price, instalment information and a viewed-versus-total count. Too many equivalent ways of expressing price distract from the actual cost. At Ebika’s show one NGN selling price, optional former price and one savings signal. Keep “Under ₦20k” dynamic and hide it if no qualifying product can be ordered. Do not infer local Klarna availability or advertise financing.

### 05 · Tesla — one campaign, one decision
The original window’s main campaign changed from Model Y to Model 3 between observations. A short offer sat with the model and two paths: order or research. A driving-feature promotion instead paired demo scheduling with information. Media included pause, sound and full-screen controls. Another carousel exposed six positions. I opened Vehicles and found direct product, inventory and comparison paths. The isolated browser was denied and the desktop accessibility capture later failed after Page Down, so I cannot attest to specific scroll physics, fonts, colour values, hover delays or mobile dimensions.

**Adapt the hierarchy.** Think of the whole campaign as one composition, with photography carrying the mood and a short sans-serif title. For a simple footwear category, use one action. For a complete outfit, offer “Shop the look” plus a lighter “View shoes” only if the routes differ. Keep the first product row visible. An immersive car launch is a poor model for every section of a small clothing shop.

### 06 · ASOS — connect storytelling to inventory
The original Men’s page had a wide timed sale message, then a selling-fast collection with a shop link, product names, original and reduced prices. The carousel exposed a disabled previous control at the start and instructions for moving by controls or pagination. The navigation separated newness, clothing, shoes, accessories, brands and use cases including tailoring and activewear. The [public men’s page](https://www.asos.com/men/) also distinguishes product type, boutique and seasonal edits. A shopper can enter by intention rather than knowing a brand.

**Adapt the composition.** A strong promotion should lead immediately to relevant products. Use a neutral utility band and one high-contrast offer, not several competing banners. A short label over editorial photography can explain what ties a group together. This is a proposed treatment: ASOS’s exact colour values, type metrics and motion were not established. Avoid selling-fast claims without sales data and do not replicate the full multi-level menu before there is inventory to justify it.

### 07 · Ebika’s Place — what breaks the story
At 1440px, the current banner measured 1432 × 490, product frames 247 square and the expanded search input 632px wide. Search took focus, and Escape returned to the navigation. At 390px, banner 382 × 218 and cards 170 square. These fit, but the campaign’s orange art direction drops away immediately into inconsistent supplier photography and repeating rows. The current product image declares 220ms opacity and 360ms transform. The issue is what the effect reveals, not a lack of motion.

| Local row | Cards including offscreen items | Display-only | Height at desktop |
|---|---:|---:|---:|
| Featured | 5 | 4 | 382px |
| Deals | 9 | 8 | 438px |
| New arrivals | 5 | 4 | 382px |
| Customer favourites | 5 | 4 | 382px |

These are **placements**, not 24 unique products. The brown boots led all four rows in the reviewed phone layout. Changing the colour palette cannot fix that. The commercial inventory and a project demonstration need different presentation rules. In the current preview, explicitly labelled demos are fine; never imply availability, reviews or sales they do not have.

## Implementation brief · Lagos wardrobe edits
**Design intent.** A local fashion shop with a recognisable EP signature. Make a short editorial story lead to an orderable look, then switch to a restrained product grid. Keep the EP mark, near-black, warm gold, Lagos delivery, Akowonjo pickup, real NGN prices and light/dark choice. Orange belongs to the shoe campaign, not the global UI. Do not introduce a splash screen, background 3D scene or forced scrolling.

### Foundations — proposed tokens, not reference measurements
| Token | Default | Dark or responsive behaviour |
|---|---|---|
| Canvas / text | #FFFFFF / #141414 | #101010 / #F8F8F8 |
| Quiet surface / secondary text | #F4F4F2 / #545454 | #1D1D1D / #C5C5C5 |
| Divider / focus | #DEDEDB / #1749BA | #343434 / #9FC0FF |
| Action / ink | #F9C80E / #121212 | Same. Never use yellow for small text on white |
| Sale | #A52214 | #FF998E, always accompanied by text or price |
| Type | One locally available sans, 400/600/700. Price numerals tabular | Condensed display reserved for campaign; avoid faux-compressing body text |
| Type scale | Hero 88–136/0.96; H2 30/36; product 16/21; price 17/22; metadata 13/18 | Phone hero 40–60; H2 22/27; product 14/19; price 16/21; metadata 12/16 |
| Spacing | 4, 8, 12, 16, 24, 32, 48, 64 | 32 between phone sections, 48 desktop. 12–16 between title and collection |
| Geometry | Media radius 6; controls 8; pill only for filters/campaign | 44px minimum control target; 20–22px icons; 2px focus ring with 3px offset |

### Screen 01 · build this first, in isolation
1. **Navigation.** One 28px utility strip with “Lagos delivery · Rider pickup” plus track order and support on desktop. Header 68px desktop / 56px phone. Align logo, links and icons to one centreline. Keep theme control icon-only with accessible name. At 320–359px keep EP, menu, search, account and bag; move theme into drawer if space runs out. Search replaces middle navigation, close outside the field; Escape restores focus. Keep orders, addresses and wishlist in the menu. Never remove the cart count.
2. **Hero.** Use a photograph with one strong silhouette, negative space and a real product connection. Put the headline and link in HTML. Height target clamp(260px, min(31vw, 48svh), 460px) on desktop; phone clamp(184px, 52vw, 272px). Dedicated mobile art direction; no shoe under the button, no face cropped off and no stretching. Test 2037 × 883: aim for ~424px instead of filling the screen. One primary “Shop footwear” link. No slider controls for one story.
3. **Discovery.** Replace the current two-line utility link strip on phones with one deliberate horizontal list; show a hint of the next chip, keep focused chips fully visible. Start with “Available now”, “New in”, “Under ₦20k” and the current admin deal label. Omit empty options. Never ship a link without a working predicate on the target listing.
4. **Product row.** Title “Available now”. Sort purchasable, in-stock, relevant products before editorial picks; never rely on badge alone. If one product qualifies, show a single horizontal feature with visible price, stock, available sizes and “View product”, not four copies. With 2–3 use a balanced grid. With 4+ use a grid or scrollable row. Dedupe IDs across all home rows, reserving stock for the most relevant group. If a section has no remaining items omit it. In preview mode keep non-orderable items in one “Explore the collection” section with explicit Display only badges. No changes to payment eligibility.
5. **Editorial rhythm.** Next: six photo-led departments (3 × 2 phone); one “Under ₦20k” story with relevant inventory; deals with original and current price; local service and footer. Only add a second curated story if there is depth. One mobile swipe rail is enough. Never auto-rotate a single promotion. Keep manual controls and pause any automatic deals movement on hover, focus, interaction, hidden tab and reduced motion. Avoid automatic scrolling on phones.
6. **Local trust.** One concise section: pickup address, rider process, WhatsApp and Lagos-only delivery. Say when delivery is billed separately before checkout. Move visit count to a subdued footer slot and hide the count on failure; never show a fabricated number. A small brand mark, two link groups and service details are sufficient. Remove surplus sign-in pitches and redundant contact links.

### Grid, cards and next screens — specification only, no authorisation to build
| Viewport | Layout | Product grid |
|---|---|---|
| 320–599 | 16px inset, 12px gap | 2 columns; 173px at 390 with no scrollbar |
| 600–959 | 24px inset, 16px gap | 3 columns; filters in sheet |
| 960–1279 | 32px inset, 20px gap | 4 across or 3 with 224px filters |
| 1280+ | 4vw inset capped by 1440px content width; 20px gap | Home 5; shop 4 with 248px filters or 5 without. Use 24px rail separation |

- **Card contract.** Entire card links to product; separate, non-nested wishlist control at top right. One status top left; precedence: demo, sold out, discount, new. Square canvas for standard goods; constrain product inside ~88% of the frame unless intentionally editorial. Use consistent backgrounds per row. One real alternate image on hover, no autoplay. Avoid cropping faces or shoes. Use a short curated product title (two lines reserved), price line below, no Buy Now overlay. Show colour count if reliable. Product name and final price must remain available without hover. Never make an item look discounted by comparing against an unrelated variant.
- **Search.** Empty state: up to four stocked category shortcuts and recent searches only if present. On input, 180ms debounce, cancel stale requests; headings for matching categories and products, maximum four products with price and thumbnail. Full results link shows count; no fabricated popular terms. Handle arrow keys, Enter, Escape, Tab, no-match, network failure. Do not log raw queries unnecessarily.
- **Listing.** Changing department resets dependent facets and pagination; URL is the source of truth. Back restores filters and scroll. Category navigation and filters stay separate. Filters: availability, size, price, colour where known; only valid combinations. Desktop controls update immediately; phone sheet holds temporary values until “Show N products”. Clear all restores baseline and leaves category intact. Collapse the rail without changing result order. Show count, active chips and sort above the grid.
- **Product.** Above 960px, gallery and buy panel share one row with 58:42 split and equal outer height. Constrain thumbnails to scroll within it. Phone: media then title, price, availability, size selection, primary action and pickup details. Gallery has labelled positions, keyboard arrows, swipe and zoom. Use a 48–52px order action and distinct save control. Require a size when applicable; show remaining stock numerically, display sold-out status in text. Place rating summary and visible rating stars near the order action. Description, delivery, store support below. Preserve existing sign-in, cart and payment logic.

### Motion contract
Measured precedents: Zellerfeld 150ms action transform, 300ms product transform and 200ms next-arrow opacity with cubic-bezier(0,0,.2,1). Its mobile menu revealed shoe types and creator discovery; the mobile item page combined colour, reviews, fit explanation and delivery. Nike images declared 280ms opacity. Everything below is a proposed implementation target.

| Trigger | Intended response | Timing / curve |
|---|---|---|
| Pointer over department | Underline grows from left; panel fades in and moves up 6px; opening a neighbour replaces content in place | 100ms intent delay then 170ms ease-out; keyboard immediate |
| Search opens | Crossfade middle links into input; reserve control space to avoid shifting logo/bag | 160ms cubic-bezier(.2,0,0,1) |
| Card hover on fine pointer | Crossfade to second angle, otherwise scale photo only to 1.025; title, price and heart stay put | 220ms opacity, 280ms transform cubic-bezier(.4,0,.2,1) |
| Save | Fill heart after confirmation; announce success; restore state on failure | 110ms down to .94, 150ms return |
| Filter rail toggle | Recalculate columns once, animate previous-to-final positions, no per-frame layout | 220ms cubic-bezier(.2,0,0,1) |
| Deals | Manual next advances exactly one card plus gap. Desktop auto only when visible; 6s dwell; user pause persists | 320ms ease-out; no jump from end through every card |
| Drawer | Backdrop fades; side panel moves in from right, mobile filters from bottom. Trap focus, Escape closes, restore trigger | 240ms enter, 170ms exit |
| Page change | Keep header; show reserved-size placeholders only if delayed. No forced wait or full-screen blocking logo | 140ms content fade; no fade on browser Back |
| Reduced motion | Disable zoom, translating entrances, automatic advance and smooth scrolling. Preserve focus and status updates | Immediate |

### Engineering handoff and review gates
1. **Before building:** approve a single desktop and mobile home composition using the actual orderable assortment. Confirm which products belong in campaigns and which photos can be used. A styled prototype is not proof of stock.
2. **Screen 01 only:** organise sections in app/page.tsx, keep layout tokens in app/home.css and navigation changes scoped in components/nav.tsx. Reuse components/product-card.tsx, product-carousel.tsx, footer.tsx and page-visit-counter.tsx. Avoid a second cart, parallel theme state, new animation dependency or database schema change for visual work.
3. **Performance:** serve a correctly sized local hero per viewport; reserve image ratios; prioritise only the first hero; lazy load lower content and alternate photos. Product data should not block the entire chrome. Use a truthful unavailable state rather than dummy inventory when the catalogue request fails. Quality targets at the 75th percentile: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Measure a production build separately; dev server waits are not field metrics.
4. **Acceptance:** capture 320, 390, 768, 1024, 1440 and 2037 widths in light/dark. Test keyboard-only, 200% text zoom, reduced motion, slow images, absent price, zero items, 1/3/10 items, long seasonal label, sold out, signed out. No document overflow, obscured focus or cropped CTA. Check the first product row starts within the 390 × 844 and 1440 × 960 screens. Verify every card and filter lands on its intended result, including sequential category changes without a home visit. Confirm a clear difference between demo, unavailable and orderable. Compare menu, overlay and carousel states, not only static screenshots.
5. **Stop for user approval.** Work on the next screen only when the user approves this one.

### Remaining evidence gaps
The Windows accessibility helper stopped returning state on the reference window after Tesla (“could not capture accessibility state for browser window 66540”). I could not confirm the final scroll position or restore the original tab selection after this last inspection. The independent Edge session was closed. A follow-up on a working device should capture ASOS menu hover, Tesla slide timing, Farfetch mobile gallery, Klarna directory and a real touch scroll. Do not present the proposed animations as reverse-engineered facts.
