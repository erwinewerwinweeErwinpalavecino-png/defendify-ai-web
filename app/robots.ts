import type { MetadataRoute } from "next";
import { productionOrigin } from "./site";

export default function robots(): MetadataRoute.Robots {
  const origin = productionOrigin();
  return origin
    ? { rules: { userAgent: "*", allow: "/", disallow: ["/signin", "/signup", "/reset-password", "/api/"] }, sitemap: `${origin}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
