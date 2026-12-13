import type { Metadata } from "next";
import { ARTIST, SOUL_PORTRAITS, type SoulPortraitKind } from "@/content/site";

/**
 * Page details for a hidden question page: nothing links here and search engines are asked not to list it.
 * Maria sends the link on WhatsApp, where the title, preview text and painting below show.
 */
export function soulPortraitMetadata(kind: SoulPortraitKind): Metadata {
  const form = SOUL_PORTRAITS[kind];
  const title = `${form.label} · ${ARTIST.name}`;
  const image = { url: form.image.src, width: form.image.width, height: form.image.height, alt: `${form.image.alt}, by ${ARTIST.name}` };
  return {
    title,
    description: form.preview,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: { canonical: null },
    openGraph: { type: "website", url: form.path, siteName: ARTIST.studio, title, description: form.preview, images: [image] },
    twitter: { card: "summary_large_image", title, description: form.preview, images: [image.url] },
  };
}
