import type { Metadata } from "next";
import { ARTIST } from "@/content/site";
import { SoulQuestionnaire } from "@/components/soul-questionnaire";

const TITLE = `Your soul portrait · ${ARTIST.name}`;
const DESCRIPTION = `Ten questions about the places, symbols and colours that hold you. ${ARTIST.name} paints your soul portrait from your answers.`;
const SHARE_IMAGE = { url: "/art/gentle-earthling.jpg", width: 1184, height: 1600, alt: `Gentle Earthling, a soul portrait by ${ARTIST.name}` };

// Hidden page: nothing links here and search engines are asked not to list it.
// Maria sends the link on WhatsApp, where the preview below shows.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
  openGraph: {
    type: "website",
    url: "/your-soul-portrait",
    siteName: ARTIST.studio,
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

export default function SoulPortraitPage() {
  return <SoulQuestionnaire />;
}
