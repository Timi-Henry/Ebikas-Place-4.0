import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CatalogUnavailableNotice } from "@/components/catalog-unavailable-notice";
import { Footer } from "@/components/footer";
import { ProductPhoto } from "@/components/product-photo";
import { ProductCardActions } from "@/components/product-card-actions";
import { Nav } from "@/components/nav";
import { PageVisitCounter } from "@/components/page-visit-counter";
import { createProductCardModel, ProductCard } from "@/components/product-card";
import { ProductCarousel } from "@/components/product-carousel";
import { primaryCategoryLinks, businessInfo } from "@/lib/business-info";
import { homeCollections } from "@/lib/home-collections";
import { formatPrice } from "@/lib/pricing";
import { getProductsResult } from "@/lib/server/products";
import { getHomepageDealLabel } from "@/lib/server/storefront-settings";
import "./home.css";

export const revalidate = 60;

const shop = "/shop?department=fashion";
const inStock = shop + "&filter=in-stock";
const sale = shop + "&filter=discounted";
const budget = inStock + "&price=under-20000";

function Campaign({ hasShoes }: { hasShoes?: boolean }) {
  return (
    <h1 id="home">
      <Link className="ep-campaign" href={hasShoes === false ? "#categories" : (hasShoes ? inStock : shop) + "&family=footwear"}>
        <Image src="/campaign.png" fill priority sizes="100vw" alt="" />
        <span className="ep-message">
          <em>{hasShoes === false ? <>Style<br />Edit</> : <>Fresh<br />Kicks</>}</em>
          <span>{hasShoes === false ? "Shop by category" : "Shop footwear"} <ArrowUpRight size={19} /></span>
        </span>
      </Link>
    </h1>
  );
}

export default function HomePage() {
  return (
    <main className="ep-home" id="main-content" tabIndex={-1}>
      <Nav homepage />
      <Suspense fallback={<><Campaign /><div className="ep-block ep-loading" role="status">Loading products…</div></>}>
        <Merchandise />
      </Suspense>
      <section className="ep-local ep-block" id="about">
        <div><h2>Pickup in Akowonjo</h2><p>{businessInfo.pickupAddress}</p>
          <p>Collect in person or send your rider. Delivery is within Lagos State only and billed separately.</p>
        </div>
        <a href={businessInfo.whatsappHref}>Chat on WhatsApp <ArrowUpRight size={16} /></a>
      </section>
      <Footer><PageVisitCounter /></Footer>
    </main>
  );
}

async function Merchandise() {
  const [catalog, homepageDealLabel] = await Promise.all([
    getProductsResult(),
    getHomepageDealLabel()
  ]);
  const { available, samples, deals, hasSale, hasNew, hasBudget, hasBudgetJewelry, hasShoes } =
    homeCollections(catalog.ok ? catalog.value : []);
  const single = available.length === 1 ? available[0] : null;
  const model = single && createProductCardModel(single);
  const links = [
    ["All products", shop],
    ...(available.length ? [["Available now", inStock]] : []),
    ...(hasNew ? [["New in", shop + "&filter=new"]] : []),
    ...(hasBudget ? [["Under ₦20k", budget]] : []),
    ...(hasSale ? [[homepageDealLabel, sale]] : [])
  ];

  function collection(id: string, title: string, href: string, selection: typeof available) {
    if (!selection.length) return null;
    const cards = selection.map(product => (
      <ProductCard key={product.id} product={createProductCardModel(product)}
        sizes="(max-width: 680px) 46vw, (max-width: 1100px) 32vw, 30vw" />
    ));
    return (
      <section id={id} className="ep-block">
        <div className="ep-heading">
          <h2>{title}</h2>
          {href && <Link href={href} aria-label={"View all: " + title}>View all <ArrowRight size={16} /></Link>}
        </div>
        <div className="ep-products" data-count={cards.length}>
          {cards.length > 5 ? (
            <ProductCarousel itemCount={cards.length} label="deals" intervalMs={6000}>{cards}</ProductCarousel>
          ) : cards}
        </div>
      </section>
    );
  }

  return (
    <>
      <Campaign hasShoes={hasShoes} />
      {!catalog.ok && <CatalogUnavailableNotice framed />}
      <nav className="ep-strip" id={available.length ? undefined : "featured"} aria-label="Collections">
        {links.map(([label, href]) => (
          <Link href={href} key={href}>{label}<ArrowUpRight size={15} /></Link>
        ))}
      </nav>
      {single && model ? (
        <article className="ep-feature ep-block" id="featured">
          <Link href={`/products/${single.id}`}>
            <span className="ep-feature-image">
              <ProductPhoto src={single.imageUrl} alt="" fill sizes="(max-width:680px) 38vw, 42vw" />
            </span>
            <div className="ep-details">
              <small>Available now</small>
              <h2>{single.name}</h2>
              <div className="ep-price">
                <strong>{formatPrice(model.currentPrice)}</strong>
                {model.compareAt && <del>{formatPrice(model.compareAt)}</del>}
              </div>
              <span>{single.stock} in stock{single.sizes?.length ? " · Sizes " + single.sizes.join(", ") : ""}</span>
              <b>View product <ArrowUpRight size={16} /></b>
            </div>
          </Link>
          <ProductCardActions product={model.actionProduct} />
        </article>
      ) : collection("featured", "Available now", inStock, available)}
      <section id="categories" className="ep-block">
        <div className="ep-heading"><h2>Shop by category</h2><Link href="/shop">View all <ArrowRight size={16} /></Link></div>
        <div className="ep-categories">
          {primaryCategoryLinks.map(({ label, href, value }, index) => {
            return (
              <Link key={value} href={href}>
                <span><Image src="/departments.png" fill alt="" sizes="(max-width: 680px) 100vw, 720px"
                  style={{objectPosition: `${(index % 3) * 50}% ${index < 3 ? 0 : 100}%`}} /></span>
                {label} <ArrowUpRight size={15} />
              </Link>
            );
          })}
        </div>
      </section>
      {hasBudgetJewelry && (
        <Link href={budget} className="ep-story ep-block">
          <span><Image src="/gold-edit.png" alt="" fill sizes="(max-width:680px) 92vw, 720px" /></span>
          <div><small>The budget edit</small><h2>Under ₦20k</h2><b>Shop the edit <ArrowRight size={17} /></b></div>
        </Link>
      )}
      {collection("sale", homepageDealLabel, sale, deals)}
      {collection("preview", "Explore the collection", "", samples)}
    </>
  );
}
