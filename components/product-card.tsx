import { Star } from "lucide-react";
import Link from "next/link";
import { ProductCardActions, type ProductCardActionProduct } from "@/components/product-card-actions";
import { ProductPhoto } from "@/components/product-photo";
import { getCompareAtPrice, getCurrentPrice, getDiscountPercent, formatPrice } from "@/lib/pricing";
import { hydrateProductTaxonomy } from "@/lib/product-taxonomy";
import type { Product } from "@/lib/types";

export type ProductCardModel = {
  id: string;
  actionProduct: ProductCardActionProduct;
  currentPrice: number;
  compareAt?: number;
  badge?: { label: string; tone: "sale" | "sold" | "new" | "sample" };
  detail?: string;
  rating?: { average: number; count: number };
  priority: boolean;
  containPhoto: boolean;
};

export function createProductCardModel(product: Product, options: { priority?: boolean } = {}): ProductCardModel {
  const discount = getDiscountPercent(product);
  const compareAt = getCompareAtPrice(product);
  const taxonomy = hydrateProductTaxonomy(product);
  const badge: ProductCardModel["badge"] = product.isProjectDemo
    ? { label: "Display only", tone: "sample" }
    : product.stock <= 0
      ? { label: "Sold out", tone: "sold" }
      : discount > 0
        ? { label: `−${discount}%`, tone: "sale" }
        : product.badges?.includes("new")
          ? { label: "New", tone: "new" }
          : undefined;

  let detail: string | undefined;
  if (!product.isProjectDemo && product.stock > 0) {
    if (product.stock <= 3) detail = `Only ${product.stock} left`;
    else if (product.sizes?.length) detail = product.sizes.join(" · ");
  }
  const rating = !product.isProjectDemo && product.reviewCount && product.ratingAverage
    ? { average: product.ratingAverage, count: product.reviewCount }
    : undefined;

  return {
    id: product.id,
    actionProduct: {
      id: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      price: product.price,
      stock: product.stock,
      ...(product.isProjectDemo ? { isProjectDemo: true } : {}),
      ...(product.salePrice ? { salePrice: product.salePrice } : {}),
      ...(product.sizes?.length ? { sizes: product.sizes } : {})
    },
    currentPrice: getCurrentPrice(product),
    compareAt,
    badge,
    detail,
    rating,
    priority: options.priority === true,
    containPhoto: taxonomy.familyId !== "clothing"
  };
}

export function ProductCard({ product, sizes }: { product: ProductCardModel; sizes?: string }) {
  const { actionProduct, badge, rating } = product;

  return (
    <article className="product-card retail-card">
      <Link className="product-link retail-card-link" href={`/products/${actionProduct.id}`}>
        <div className={`product-image retail-card-photo${product.containPhoto ? " retail-card-photo-contained" : ""}`}>
          <ProductPhoto
            className="product-primary-image"
            src={actionProduct.imageUrl}
            alt=""
            fill
            priority={product.priority}
            sizes={sizes || "(max-width: 760px) 64vw, (max-width: 1020px) 25vw, 20vw"}
          />
          {badge ? <span className={`retail-card-badge retail-card-badge-${badge.tone}`}>{badge.label}</span> : null}
        </div>
        <div className="product-content retail-card-content">
          <h3 className="product-title">{actionProduct.name}</h3>
          <span className="retail-card-prices">
            <strong>{formatPrice(product.currentPrice)}</strong>
            {product.compareAt ? <del>{formatPrice(product.compareAt)}</del> : null}
          </span>
          {product.detail || rating ? (
            <div className="retail-card-detail">
              {product.detail ? <span>{product.detail}</span> : null}
              {rating ? (
                <span className="retail-card-rating" role="img" aria-label={`${rating.average.toFixed(1)} out of 5, ${rating.count} ratings`}>
                  <Star size={13} fill="currentColor" aria-hidden="true" /> {rating.average.toFixed(1)} ({rating.count})
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </Link>
      <ProductCardActions product={actionProduct} />
    </article>
  );
}
