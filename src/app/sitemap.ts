import { getGroups } from "@/components/notebook/projects/data";
import { SITE } from "@/lib/seo";
import type { MetadataRoute } from "next";

/** No dates here: a wrong date is worse than no date. Privacy is not in the list, because it is not for search results. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/work", "/projects", "/contact"].map((path) => ({ url: SITE + path }));
  const stories = getGroups().flatMap((g) => g.items).map((p) => ({ url: `${SITE}/projects/${p.slug}`, images: p.pictures.map((i) => SITE + i.src) }));
  return [...pages, ...stories];
}
