import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CatalogUnavailableNotice } from "@/components/catalog-unavailable-notice";
import { Footer } from "@/components/footer";
import { MemberCta } from "@/components/member-cta";
import { Nav } from "@/components/nav";
import { PageVisitCounter } from "@/components/page-visit-counter";
import { createProductCardModel, ProductCard } from "@/components/product-card";
import { ProductCarousel } from "@/components/product-carousel";
import { primaryCategoryLinks, businessInfo } from "@/lib/business-info";
import { matchesProductFacets } from "@/lib/product-taxonomy";
import { getCurrentPrice, getDiscountPercent } from "@/lib/pricing";
import { getProductsResult } from "@/lib/server/products";
import { getHomepageDealLabel } from "@/lib/server/storefront-settings";
import "./home.css";

export const revalidate = 60;

const links = [
  ["All products", "/shop"],
  ["New arrivals", "/shop?filter=new"],
  ["Popular", "/shop?filter=best-seller"],
  ["Under ₦20k", "/shop?price=under-20000"],
];

export default async function HomePage() {
  const [catalog, homepageDealLabel] = await Promise.all([
    getProductsResult(),
    getHomepageDealLabel()
  ]);
  const priority = (item: {stock: number; isProjectDemo?: boolean}) =>
    item.stock <= 0 ? 2 : item.isProjectDemo ? 1 : 0;
  const products = catalog.ok ? catalog.value
    .filter(item => matchesProductFacets(item, { departmentId: "fashion" }))
    .sort((a, b) => priority(a) - priority(b)) : [];
  const featuredProducts = products.filter((product) => product.featured);
  const taggedNew = products.filter((product) => product.badges?.includes("new"));
  const taggedBest = products.filter((product) => product.badges?.includes("best-seller") || (product.reviewCount || 0) > 20);
  const newArrivals = (taggedNew.length ? taggedNew : products).slice(0, 10);
  const bestSellers = (taggedBest.length ? taggedBest : [...products].sort((a, b) => Number(b.featured) - Number(a.featured))).slice(0, 10);
  const discountedProducts = products
    .filter((product) => product.stock > 0 && getDiscountPercent(product) > 0)
    .sort((a, b) => priority(a) - priority(b) || getDiscountPercent(b) - getDiscountPercent(a))
    .slice(0, 10);
  const spotlight = products.find((product) => getCurrentPrice(product) < 20000);

  function collection(id: string, title: string, href: string, selection: typeof products) {
    if (!selection.length) return null;
    const cards = selection.slice(0, id === "sale" ? 10 : 5).map(product => (
      <ProductCard key={product.id} product={createProductCardModel(product)}
        sizes="(max-width: 680px) 45vw, (max-width: 1100px) 30vw, (max-width: 1560px) 19vw, 284px" />
    ));
    return (
      <section id={id} className="ep-block">
        <div className="ep-heading">
          <h2>{title}</h2>
          <Link href={href} aria-label={"View all: " + title}>View all <ArrowRight size={16} /></Link>
        </div>
        <div className="ep-products">
          {id === "sale" ? (
            <ProductCarousel itemCount={cards.length} label="deals" intervalMs={5000}>{cards}</ProductCarousel>
          ) : cards}
        </div>
      </section>
    );
  }

  return (
    <main className="ep-home" id="main-content" tabIndex={-1}>
      <Nav homepage />
      {!catalog.ok && <CatalogUnavailableNotice framed />}
      <h1 id="home">
        <Link className="ep-campaign" href="/shop?family=footwear" aria-label="Fresh Kicks — shop footwear">
          <Image src="/campaign.png" fill priority sizes="100vw" alt="" />
          <span className="ep-message">
            <em>Fresh<br />Kicks</em>
            <span>Shop footwear <ArrowUpRight size={19} /></span>
          </span>
        </Link>
      </h1>
      <nav className="ep-strip" aria-label="Collections">
        {[...links, [homepageDealLabel, "/shop?filter=discounted"]].map(([label, href]) => (
          <Link href={href} key={href}>{label}<ArrowUpRight size={15} /></Link>
        ))}
      </nav>
      {collection("featured", "Featured products", featuredProducts.length ? "/shop?filter=featured" : "/shop", featuredProducts.length ? featuredProducts : products)}
      {collection("sale", homepageDealLabel, "/shop?filter=discounted", discountedProducts)}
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
      {collection("new-arrivals", "New arrivals", "/shop?filter=new", newArrivals)}
      {spotlight && (
        <Link href="/shop?price=under-20000" className="ep-story ep-block">
          <span><Image src="/gold-edit.png" alt="" fill sizes="(max-width:680px) 92vw, 720px" /></span>
          <div><small>The budget edit</small><h2>Under ₦20k</h2><b>Shop the edit <ArrowRight size={17} /></b></div>
        </Link>
      )}
      {collection("best-sellers", "Customer favourites", "/shop?filter=best-seller", bestSellers)}
      <section className="ep-local ep-block" id="about">
        <div><h3>Find us in Akowonjo</h3><a href={businessInfo.whatsappHref}>Shop in store or send your rider for pickup.</a></div>
        <MemberCta />
        <PageVisitCounter />
      </section>
      <Footer />
    </main>
  );
}
