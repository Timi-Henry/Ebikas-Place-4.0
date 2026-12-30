import { expect, it } from "vitest";
import { homeCollections } from "@/lib/home-collections";
import type { Product } from "@/lib/types";

function item(id: string, changes: Partial<Product> = {}): Product {
  return { id, name: id, category: "footwear", subcategory: "boots", description: "",
    price: 20000, stock: 1, imageUrl: "", featured: false, ...changes };
}

it("omits sold out, missing prices and empty campaigns", () => {
  for (const list of [[], [item("a", { stock: 0 }), item("b", { price: NaN }), item("c", {price: 0})]]) {
    expect(homeCollections(list)).toMatchObject({available: [], samples: [], deals: [], hasSale:false, hasNew:false, hasBudget:false});
  }
});

it("keeps previews out of availability and deal predicates", () => {
  const sample = item("demo", {isProjectDemo:true, salePrice:5000, badges:["new"]});
  expect(homeCollections([sample, item("one"), item("one")])).toMatchObject({
    available:[item("one")], samples:[sample], deals:[], hasShoes:true, hasBudget:false, hasSale:false, hasNew:false
  });
});

it("features a single deal once and uses the current price for the budget link", () => {
  const one = item("one", {salePrice:19999, badges:["new"]});
  expect(homeCollections([one])).toMatchObject({available:[one], deals:[], hasSale:true, hasNew:true, hasBudget:true, hasBudgetJewelry:false});
  const jewelry = item("chain", { category:"accessories", subcategory:"jewelry", price:15000 });
  expect(homeCollections([jewelry]).hasBudgetJewelry).toBe(true);
});

it("preserves small grids and caps distinct collections", () => {
  const regular = Array.from({length:10}, (_, i) => item(String(i)));
  const sales = Array.from({length:12}, (_, i) => item("sale"+i, {salePrice:10000}));
  expect(homeCollections(regular.slice(0,3)).available).toHaveLength(3);
  const {available, deals} = homeCollections([...regular,...sales]);
  expect(available).toEqual(regular.slice(0,5));
  expect(deals).toEqual(sales.slice(0,10));
});
