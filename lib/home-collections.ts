import { getCurrentPrice, getDiscountPercent } from "@/lib/pricing";
import { matchesProductFacets } from "@/lib/product-taxonomy";
import type { Product } from "@/lib/types";

export function homeCollections(products: Product[]) {
  const fashion = [...new Map(products.map(item => [item.id, item])).values()]
    .filter(item => Number.isFinite(item.price) && item.price > 0 &&
      matchesProductFacets(item, { departmentId: "fashion" }));
  const live = fashion.filter(item => !item.isProjectDemo && item.stock > 0);
  const discounted = live.filter(item => getDiscountPercent(item) > 0)
    .sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
  // Keep one primary selection. Only split out a sale rail when both groups have depth.
  const regular = live.filter(item => getDiscountPercent(item) === 0);
  const separateSale = regular.length >= 2 && discounted.length >= 2;
  const available = (separateSale ? regular : live)
    .sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 5);
  const samples = fashion.filter(item => item.isProjectDemo && item.stock > 0).slice(0, 5);
  return {
    available,
    samples,
    deals: separateSale ? discounted.slice(0, 10) : [],
    hasSale: discounted.length > 0,
    hasNew: live.some(item => item.badges?.includes("new")),
    hasBudget: live.some(item => getCurrentPrice(item) < 20000),
    hasBudgetJewelry: live.some(item => item.subcategory === "jewelry" && getCurrentPrice(item) < 20000),
    hasShoes: live.some(item => matchesProductFacets(item, {familyId: "footwear"}))
  };
}
