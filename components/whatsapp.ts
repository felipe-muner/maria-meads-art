import { ARTIST } from "@/content/site";

/** Maria's WhatsApp number as digits only, the way WhatsApp links need it. Empty when not set. */
export const WHATSAPP_NUMBER = ARTIST.whatsapp.replace(/\D/g, "");

/**
 * A link that opens a WhatsApp chat with Maria, with the message already typed if one is given.
 *
 * It points at api.whatsapp.com/send rather than wa.me: wa.me's redirect garbles emoji in the
 * message (✨ arrives as �), and api.whatsapp.com opens the app on phones just the same.
 */
export function whatsappLink(message?: string): string {
  const params = new URLSearchParams({ phone: WHATSAPP_NUMBER });
  if (message) params.set("text", message);
  return `https://api.whatsapp.com/send?${params.toString().replace(/\+/g, "%20")}`;
}
