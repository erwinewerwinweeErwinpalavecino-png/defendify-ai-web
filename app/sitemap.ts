import type { MetadataRoute } from "next";
import { productionOrigin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = productionOrigin();
  return origin ? [{ url: origin }] : [];
}
