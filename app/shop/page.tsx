import type { Metadata } from "next";
import Link from "next/link";
import { CatalogUnavailableNotice } from "@/components/catalog-unavailable-notice";
import { ChevronRight } from "lucide-react";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { ProductBrowser } from "@/components/product-browser";
import { StoreEffects } from "@/components/store-effects";
import { primaryCategoryLinks } from "@/lib/business-info";
import { getProductsResult } from "@/lib/server/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse clothing, shoes, bags, and accessories from Ebika’s Place in Lagos."
};

export default async function ShopPage({
  searchParams
}: {
  searchParams: Promise<{
    department?: string;
    family?: string;
    type?: string;
    audience?: string;
    category?: string;
    subcategory?: string;
    search?: string;
    filter?: string;
    price?: string;
    size?: string;
    sort?: string;
  }>;
}) {
  const [catalog, params] = await Promise.all([getProductsResult(), searchParams]);
  const products = catalog.ok ? catalog.value : [];
  const browserStateKey = [
    params.department,
    params.family,
    params.type,
    params.audience,
    params.category,
    params.subcategory,
    params.search,
    params.filter,
    params.price,
    params.size,
    params.sort
  ].map((value) => value || "").join("|");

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
        <section className="shop-hero retail-shop-hero section-frame">
          <nav className="store-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <span>Shop</span>
          </nav>
          <h1>Shop the collection</h1>
          <nav className="shop-category-links" aria-label="Popular categories">
            {primaryCategoryLinks.map((link) => (
              <Link href={link.href} key={link.value}>{link.label}</Link>
            ))}
          </nav>
        </section>
        <div className="shop-page">
          {catalog.ok ? (
            <ProductBrowser
              key={browserStateKey}
              products={products}
              title="Products"
              eyebrow=""
              initialDepartment={params.department || "all"}
              initialCategory={params.family || params.category || "all"}
              initialSubcategory={params.type || params.subcategory || "all"}
              initialAudience={params.audience || "all"}
              initialSearch={params.search || ""}
              initialStockFilter={(params.filter as never) || "all"}
              initialPriceFilter={(params.price as never) || "all"}
              initialSizeFilter={(params.size as never) || "all"}
              initialSort={(params.sort as never) || "popular"}
              fullCatalog
            />
          ) : null}
        </div>
        <Footer />
    </main>
  );
}
