import type { MetadataRoute } from "next";
import { ARTIST } from "@/content/site";

// Built once into a plain file, since the site is exported as static files.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${ARTIST.website}/sitemap.xml` };
}
