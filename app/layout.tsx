import type { Metadata } from "next";
import { Analytics } from "@/components/analytics";
import { ARTIST } from "@/content/site";
import "./globals.css";

const TITLE = `${ARTIST.studio} · visionary paintings, soul portraits and wearable art`;
const DESCRIPTION = `${ARTIST.tagline}. Paintings, soul portraits, prints and hand-painted denim by ${ARTIST.name}.`;
const SHARE_IMAGE = { url: "/art/resonance.jpg", width: 1280, height: 1600, alt: `Resonance, a painting by ${ARTIST.name}` };

export const metadata: Metadata = {
  metadataBase: new URL(ARTIST.website),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: ARTIST.studio,
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

/** Tells search engines who the site is about, and where else she is (Instagram, Etsy). */
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: ARTIST.name,
  jobTitle: "Visionary painter",
  description: ARTIST.tagline,
  url: ARTIST.website,
  image: new URL(SHARE_IMAGE.url, ARTIST.website).toString(),
  sameAs: [ARTIST.instagram, ARTIST.etsy],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
