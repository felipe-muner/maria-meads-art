import { SoulQuestionnaire } from "@/components/soul-questionnaire";
import { soulPortraitMetadata } from "@/components/soul-portrait-page";

export const metadata = soulPortraitMetadata("gift");

export default function GiftSoulPortraitPage() {
  return <SoulQuestionnaire kind="gift" />;
}
