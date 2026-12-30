import type { CatalogTaxonomy } from "@/lib/types";
import { primaryCategoryLinks } from "@/lib/business-info";

export const storefrontLinks = [primaryCategoryLinks[1], primaryCategoryLinks[0], ...primaryCategoryLinks.slice(2)];

export function departmentGroups(catalog: CatalogTaxonomy, section: string) {
  const audience = ["men", "women", "kids"].includes(section) ? section : "";
  const priority = audience ? "clothing" : section;
  const families = [...catalog.families].sort((a,b) => Number(b.id === priority) - Number(a.id === priority));

  return families.map(family => {
    const query = new URLSearchParams({department: family.departmentId, family: family.id});
    if (audience && family.departmentId === "fashion") query.set("audience", audience);
    const href = "/shop?" + query;
    return {
      id: family.id,
      label: family.label,
      href,
      links: catalog.productTypes.filter(type => type.familyId === family.id)
        .filter(type => !audience || !["mens-shoes","womens-shoes","kids-shoes"].includes(type.id) ||
          type.id === (audience === "kids" ? "kids" : audience + "s") + "-shoes")
        .map(type => ({label: type.label, href: href + "&type=" + encodeURIComponent(type.id)}))
    };
  });
}
