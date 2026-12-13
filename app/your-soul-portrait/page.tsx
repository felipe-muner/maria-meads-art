import { SoulQuestionnaire } from "@/components/soul-questionnaire";
import { soulPortraitMetadata } from "@/components/soul-portrait-page";

export const metadata = soulPortraitMetadata("self");

export default function SoulPortraitPage() {
  return <SoulQuestionnaire kind="self" />;
}
