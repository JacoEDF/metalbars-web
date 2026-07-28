const WHATSAPP_BASE_URL = "https://wa.me/message/QEDE6FHQUFGUJ1";

export function buildWhatsAppLink(message?: string): string {
  if (!message) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
