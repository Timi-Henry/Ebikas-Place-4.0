import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  MapPin,
  ShieldCheck
} from "lucide-react";
import { CatalogUnavailableNotice } from "@/components/catalog-unavailable-notice";
import { Footer } from "@/components/footer";
import { MarketTicker } from "@/components/market-ticker";
import { MemberCta } from "@/components/member-cta";
import { Nav } from "@/components/nav";
import { PageVisitCounter } from "@/components/page-visit-counter";
import { createProductCardModel } from "@/components/product-card";
import { ProductPhoto } from "@/components/product-photo";
import { ProductRail } from "@/components/product-rail";
import { StoreEffects } from "@/components/store-effects";
import { businessInfo } from "@/lib/business-info";
import { formatTaxonomyLabel, matchesProductFacets } from "@/lib/product-taxonomy";
import { formatPrice, getCurrentPrice, getDiscountPercent } from "@/lib/pricing";
import { getProductsResult } from "@/lib/server/products";
import { getHomepageDealLabel } from "@/lib/server/storefront-settings";

// Refresh the database-backed homepage merchandising at most once per minute.
export const revalidate = 60;

const categoryStories = [
  { value: "women", familyId: "clothing", audienceId: "women", href: "/shop?family=clothing&audience=women", shortLabel: "Women", copy: "Everyday polish and occasion-ready products.", tone: "peach" },
  { value: "men", familyId: "clothing", audienceId: "men", href: "/shop?family=clothing&audience=men", shortLabel: "Men", copy: "Sharp essentials built for work and weekends.", tone: "blue" },
  { value: "kids", familyId: "clothing", audienceId: "kids", href: "/shop?family=clothing&audience=kids", shortLabel: "Kids", copy: "Comfortable looks made for busy little people.", tone: "yellow" },
  { value: "footwear", familyId: "footwear", href: "/shop?family=footwear", shortLabel: "Shoes", copy: "The pairs that pull every outfit together.", tone: "lilac" },
  { value: "bags", familyId: "bags", href: "/shop?family=bags", shortLabel: "Bags", copy: "Roomy, compact, casual, and event-ready.", tone: "mint" },
  { value: "accessories", familyId: "accessories", href: "/shop?family=accessories", shortLabel: "Accessories", copy: "Small details with a big finishing effect.", tone: "rose" }
] as const;

export default async function HomePage() {
  const [catalog, homepageDealLabel] = await Promise.all([
    getProductsResult(),
    getHomepageDealLabel()
  ]);
  const products = catalog.ok ? catalog.value : [];
  const featuredProducts = products.filter((product) => product.featured);
  const heroProduct = [...featuredProducts, ...products].find((product) => matchesProductFacets(product, { familyId: "clothing" })) ?? products[0];
  const taggedNew = products.filter((product) => product.badges?.includes("new"));
  const taggedBest = products.filter((product) => product.badges?.includes("best-seller") || (product.reviewCount || 0) > 20);
  const newArrivals = (taggedNew.length ? taggedNew : products.slice(4)).slice(0, 10);
  const bestSellers = (taggedBest.length ? taggedBest : [...products].sort((a, b) => Number(b.featured) - Number(a.featured))).slice(0, 10);
  const discountedProducts = products
    .filter((product) => product.stock > 0 && getDiscountPercent(product) > 0)
    .sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a))
    .slice(0, 10);
  const spotlight = products.find((product) => getCurrentPrice(product) < 20000) || products[0];
  const productCardsById = new Map(
    products.map((product) => [
      product.id,
      createProductCardModel(product)
    ])
  );
  const cardsFor = (selection: typeof products) => selection.flatMap((product) => {
    const card = productCardsById.get(product.id);
    return card ? [card] : [];
  });

  return (
    <main className="shell storefront-shell" id="main-content" tabIndex={-1}>
        <div className="bg-aurora" aria-hidden="true">
          <span className="aurora aurora-1" />
          <span className="aurora aurora-2" />
          <span className="aurora aurora-3" />
          <span className="aurora aurora-4" />
        </div>
        <div className="noise-overlay" aria-hidden="true" />
        <StoreEffects />
        <Nav />

        {!catalog.ok ? <CatalogUnavailableNotice framed /> : null}

        <MarketTicker />

        <section className="market-hero retail-hero section-frame" id="home">
          <div className="market-hero-copy">
            <div className="hero-kicker reveal">
              {businessInfo.tagline}
            </div>
            <h1 className="reveal">
              The Lagos <em>Edit.</em>
            </h1>
            <p className="reveal">
              Everyday essentials and standout styles, with delivery across Lagos or pickup by your rider.
            </p>
            <div className="hero-actions reveal">
              <Link className="btn-primary btn-primary-large" href="/shop?department=fashion">
                Shop the collection
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {heroProduct ? (
            <div className="storefront-window retail-hero-photo">
              <Link className="window-main" href={"/products/" + heroProduct.id}>
                <ProductPhoto
                  src={heroProduct.imageUrl}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 900px) 92vw, 36vw"
                />
                <span className="window-shade" />
                <span className="window-copy">
                  <strong>{heroProduct.name}</strong>
                  <span>{formatPrice(getCurrentPrice(heroProduct))}</span>
                </span>
              </Link>
            </div>
          ) : null}
        </section>

        <section className="commerce-assurance section-frame" aria-label="Why shop with us">
          {[
            { icon: BadgeCheck, title: "Easy ordering", copy: "Clear prices, saved favorites, and a simple checkout." },
            { icon: MapPin, title: "Flexible fulfillment", copy: "Choose delivery or send your preferred rider at checkout." },
            { icon: ShieldCheck, title: "Secure account", copy: "Save addresses, wishlists, and order history safely." },
            { icon: Headphones, title: "Real store support", copy: "Call or WhatsApp us when you need help ordering." }
          ].map((item) => (
            <article className="assurance-item reveal" key={item.title}>
              <span><item.icon size={21} /></span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </div>
            </article>
          ))}
        </section>

        <section className="category-market section-frame" id="categories">
          <div className="market-section-heading">
            <div>
              <span className="eyebrow reveal">Find your department</span>
              <h2 className="reveal">Shop by category</h2>
              <p className="reveal">Shop fashion for women, men and children by category.</p>
            </div>
            <Link className="inline-link reveal" href="/shop">
              View everything <ArrowRight size={17} />
            </Link>
          </div>
          <div className="department-grid">
            {categoryStories.map((category) => {
              const audienceId = "audienceId" in category ? category.audienceId : undefined;
              const product = products.find((item) => matchesProductFacets(item, { familyId: category.familyId, audienceId }));
              const label = category.shortLabel;
              return (
                <Link
                  className={"department-card department-" + category.tone + " reveal"}
                  href={category.href}
                  key={category.value}
                >
                  <span className="department-copy">
                    <strong>{label}</strong>
                    <span>{category.copy}</span>
                    <b>Shop now <ArrowRight size={15} /></b>
                  </span>
                  {product ? (
                    <span className="department-image">
                      <Image src={product.imageUrl} alt="" fill sizes="(max-width: 700px) 50vw, 18vw" />
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </section>

        {catalog.ok ? (
          <ProductRail
            products={cardsFor(featuredProducts.length ? featuredProducts : products.slice(0, 10))}
            title="Featured products"
            eyebrow="Featured collection"
            autoScroll
            sectionId="featured"
            ctaHref="/shop?filter=featured"
            ctaLabel="See all featured"
          />
        ) : null}

        {catalog.ok && discountedProducts.length > 0 ? (
          <ProductRail
            products={cardsFor(discountedProducts)}
            title="Deals"
            eyebrow=""
            statusLabel={homepageDealLabel}
            autoScroll
            carouselLabel="discounted products"
            sectionId="sale"
            variant="sale"
            ctaHref="/shop?filter=discounted"
            ctaLabel="Shop deals"
          />
        ) : null}

        {spotlight ? (
          <section className="price-spotlight section-frame reveal">
            <div className="price-spotlight-copy">
              <span className="eyebrow">Smart style, sensible spend</span>
              <h2>Good finds under NGN 20k</h2>
              <p>Easy additions for everyday outfits, gifting, and the finishing touches your wardrobe needs.</p>
              <Link className="btn-primary" href="/shop?price=under-20000">
                Shop under NGN 20k <ArrowRight size={17} />
              </Link>
            </div>
            <Link className="spotlight-product" href={"/products/" + spotlight.id}>
              <span className="spotlight-image">
                <Image src={spotlight.imageUrl} alt={spotlight.name} fill sizes="(max-width: 760px) 80vw, 30vw" />
              </span>
              <span className="spotlight-card-copy">
                <small>{formatTaxonomyLabel(spotlight.category)}</small>
                <strong>{spotlight.name}</strong>
                <b>{formatPrice(getCurrentPrice(spotlight))}</b>
              </span>
            </Link>
          </section>
        ) : null}

        {catalog.ok ? (
          <>
            <ProductRail
              products={cardsFor(newArrivals)}
              title="New arrivals"
              eyebrow="New to the store"
              compact
              sectionId="new-arrivals"
              ctaHref="/shop?filter=new"
              ctaLabel="Shop new arrivals"
            />
            <ProductRail
              products={cardsFor(bestSellers)}
              title="Customer favourites"
              eyebrow="Customer favorites"
              compact
              sectionId="best-sellers"
              ctaHref="/shop?filter=best-seller"
              ctaLabel="Shop popular picks"
            />
          </>
        ) : null}

        <section className="service-story section-frame" id="about">
          <div className="service-story-copy reveal">
            <span className="eyebrow">The Ebika’s Place difference</span>
            <h2>Online convenience with a real store behind it.</h2>
            <p>
              We make fashion shopping feel straightforward: clear product details, local fulfillment options,
              helpful account tools, and a real person to call when you need one.
            </p>
            <a className="inline-link" href={businessInfo.whatsappHref}>
              Chat with us on WhatsApp <ArrowRight size={17} />
            </a>
          </div>
          <div className="service-steps">
            {[
              ["01", "Discover", "Browse a curated multi-category catalog and save your favorites."],
              ["02", "Choose", "Pick your size, add it to your bag, and choose how to receive it."],
              ["03", "Stay updated", "Track order progress and buy previous items again from your account."]
            ].map(([number, title, copy]) => (
              <article className="service-step reveal" key={number}>
                <span>{number}</span>
                <div><strong>{title}</strong><p>{copy}</p></div>
              </article>
            ))}
          </div>
        </section>

        <MemberCta />
        <PageVisitCounter />
        <Footer />
    </main>
  );
}
