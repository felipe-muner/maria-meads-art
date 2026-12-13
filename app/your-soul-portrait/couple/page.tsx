import { SoulQuestionnaire } from "@/components/soul-questionnaire";
import { soulPortraitMetadata } from "@/components/soul-portrait-page";

export const metadata = soulPortraitMetadata("couple");

export default function CoupleSoulPortraitPage() {
  return <SoulQuestionnaire kind="couple" />;
}
