import { Star } from "lucide-react";
import Link from "next/link";
import { ProductCardActions } from "@/components/product-card-actions";
import { ProductPhoto } from "@/components/product-photo";
import { formatPrice } from "@/lib/pricing";
import type { ProductCardModel } from "@/lib/product-card-model";

export { createProductCardModel, type ProductCardModel } from "@/lib/product-card-model";

export function ProductCard({ product, sizes }: { product: ProductCardModel; sizes?: string }) {
  const { actionProduct, badge, rating } = product;

  return (
    <article className="product-card retail-card">
      <div className="product-image retail-card-photo">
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
      <Link className="product-link retail-card-link" href={`/products/${actionProduct.id}`}>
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
