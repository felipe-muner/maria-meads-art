import { ARTIST } from "@/content/site";

/** Maria's WhatsApp number as digits only, the way wa.me links need it. Empty when not set. */
export const WHATSAPP_NUMBER = ARTIST.whatsapp.replace(/\D/g, "");

/** A link that opens a WhatsApp chat with Maria, with the message already typed if one is given. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
