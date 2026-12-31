"use client";

import { Heart } from "lucide-react";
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

export function ProductCardActions({ product, className = "product-fav" }: { product: ProductCardActionProduct; className?: string }) {
  const { isWishlisted, toggleWishlist } = useCart();
  const wishlisted = isWishlisted(product.id);

  return (
    <>
      <button
        className={className + (wishlisted ? " active" : "")}
        aria-pressed={wishlisted}
        type="button"
        onClick={() => toggleWishlist(toCartProduct(product))}
        aria-label={`${wishlisted ? "Remove" : "Save"} ${product.name} ${wishlisted ? "from" : "to"} wishlist`}
      >
        <Heart size={16} fill={wishlisted ? "currentColor" : "none"} />
      </button>
    </>
  );
}
