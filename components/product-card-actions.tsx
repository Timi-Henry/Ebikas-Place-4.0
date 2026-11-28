"use client";

import { Heart, Plus } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import type { Product, ProductSize } from "@/lib/types";

export type ProductCardActionProduct = Pick<Product, "id" | "name" | "imageUrl" | "price" | "stock" | "isProjectDemo"> & {
  salePrice?: number;
  sizes?: ProductSize[];
};

function toCartProduct(product: ProductCardActionProduct): Product {
  return {
    ...product,
    description: "",
    category: "",
    subcategory: "",
    featured: false
  };
}

export function ProductCardActions({ product }: { product: ProductCardActionProduct }) {
  const { addItem, isWishlisted, toggleWishlist } = useCart();
  const wishlisted = isWishlisted(product.id);
  const needsSize = Boolean(product.sizes?.length);
  const canPurchase = product.stock > 0 && !product.isProjectDemo;

  return (
    <>
      <button
        className={`product-fav ${wishlisted ? "active" : ""}`}
        type="button"
        onClick={() => toggleWishlist(toCartProduct(product))}
        aria-label={`${wishlisted ? "Remove" : "Save"} ${product.name} ${wishlisted ? "from" : "to"} wishlist`}
      >
        <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
      </button>
      {canPurchase ? (
        needsSize ? (
          <Link className="retail-card-action" href={`/products/${product.id}#purchase`} aria-label={`Choose a size for ${product.name}`}>
            Choose size
          </Link>
        ) : (
          <button
            className="retail-card-action"
            type="button"
            onClick={() => addItem(toCartProduct(product))}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={15} aria-hidden="true" /> Add to bag
          </button>
        )
      ) : null}
    </>
  );
}
