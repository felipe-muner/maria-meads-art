import type { MetadataRoute } from "next";
import { ARTIST } from "@/content/site";

// Built once into a plain file, since the site is exported as static files.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: ARTIST.website, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
