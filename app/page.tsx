import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CatalogUnavailableNotice } from "@/components/catalog-unavailable-notice";

import { Campaign } from "@/components/home-campaign";
import { HomeHeader } from "@/components/home-header";
import { PageVisitCounter } from "@/components/page-visit-counter";
import { createProductCardModel } from "@/lib/product-card-model";
import { HomeCard, DealRail } from "@/components/home-card";

import { primaryCategoryLinks, businessInfo } from "@/lib/business-info";
import { homeCollections } from "@/lib/home-collections";
import { storefrontLinks } from "@/lib/department-menu";

import { getProductsResult } from "@/lib/server/products";
import { getHomepageDealLabel } from "@/lib/server/storefront-settings";
import "./home.css";

export const revalidate = 60;

const shop = "/shop?department=fashion";
const inStock = shop + "&filter=in-stock";
const sale = shop + "&filter=discounted";
const budget = inStock + "&price=under-20000";

export default function HomePage() {
  return (
    <main className="ep-home" id="main-content" tabIndex={-1}>
      <HomeHeader />
      <Campaign />
      <Suspense fallback={<div className="ep-block ep-loading" role="status">Loading products…</div>}>
        <Merchandise />
      </Suspense>
      <section className="ep-local ep-block" id="about">
        <div><h2>Pickup in Akowonjo</h2><p>{businessInfo.pickupAddress}</p>
          <p>Collect in person or send your rider. Delivery is within Lagos State only and billed separately.</p>
        </div>
        <a href={businessInfo.whatsappHref}>Chat on WhatsApp <ArrowUpRight size={16} /></a>
      </section>
      <footer className="ep-end">
        <div>
          <strong>Ebika’s Place</strong>
          <p>{businessInfo.tagline}</p>
          <a href={businessInfo.phoneHref}>{businessInfo.phone}</a>
        </div>
        <nav aria-label="Shop departments">
          <Link href="/shop">All products</Link>
          {storefrontLinks.map(link => <Link key={link.value} href={link.href}>{link.label}</Link>)}
        </nav>
        <nav aria-label="Customer care">
          <Link href="/addresses">Saved addresses</Link>
          <a href="#featured">Featured styles</a>
          <a href="#about">Delivery &amp; pickup</a>
          <a href={businessInfo.whatsappHref}>WhatsApp support</a>
        </nav>
        <PageVisitCounter />
        <small>© {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</small>
      </footer>
    </main>
  );
}

async function Merchandise() {
  const [catalog, homepageDealLabel] = await Promise.all([
    getProductsResult(),
    getHomepageDealLabel()
  ]);
  const { available, samples, deals, hasSale, hasNew, hasBudget, hasBudgetJewelry } =
    homeCollections(catalog.ok ? catalog.value : []);
  const links = [
    ["All products", "/shop"],
    ...(available.length ? [["Available now", inStock]] : []),
    ...(hasNew ? [["New in", shop + "&filter=new"]] : []),
    ...(hasBudget ? [["Under ₦20k", budget]] : []),
    ...(hasSale ? [[homepageDealLabel, sale]] : [])
  ];

  function collection(id: string, title: string, href: string, selection: typeof available) {
    if (!selection.length) return null;
    const cards = selection.map(product => (
      <HomeCard key={product.id} product={createProductCardModel(product)}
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
            <DealRail>{cards}</DealRail>
          ) : cards}
        </div>
      </section>
    );
  }

  return (
    <>
      {!catalog.ok && <CatalogUnavailableNotice framed />}
      <section className="ep-collection ep-block" id="featured" aria-labelledby="collection-title">
        <nav aria-label="Shop the collection">
          <h2 id="collection-title">Shop the collection</h2>
          <div>
            {storefrontLinks.map(({value, label, href}) => <Link key={value} href={href}>{label}</Link>)}
          </div>
        </nav>
        <div className="ep-products" data-count={Math.min(available.length, 3)}>
          {available.slice(0, 3).map(product => (
            <HomeCard key={product.id} product={createProductCardModel(product)}
              sizes="(max-width:680px) 46vw, (max-width:1560px) 32vw, 420px" />
          ))}
          {catalog.ok && !available.length && <p>No products are available to order right now.</p>}
        </div>
      </section>
      <nav className="ep-strip" aria-label="Collections">
        {links.map(([label, href]) => (
          <Link href={href} key={href}>{label}<ArrowUpRight size={15} /></Link>
        ))}
      </nav>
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
