import type { ProductCardActionProduct } from "@/components/product-card-actions";
import { getCompareAtPrice, getCurrentPrice, getDiscountPercent } from "@/lib/pricing";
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
};

export function createProductCardModel(product: Product, options: { priority?: boolean } = {}): ProductCardModel {
  const discount = getDiscountPercent(product);
  const compareAt = getCompareAtPrice(product);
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
    priority: options.priority === true
  };
}
