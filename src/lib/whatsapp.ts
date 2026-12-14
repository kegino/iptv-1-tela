/**
 * Link oficial de WhatsApp com palavra-chave dinâmica para IPTV 1 Tela
 * e checkout oficial com código promocional.
 */
export const WHATSAPP_PHONE = "5562982658713";
export const WHATSAPP_DISPLAY = "+55 62 98265-8713";

export const CHECKOUT_URL =
  "https://cliente.connectword.online/assinar?codigo=PROMO35-M4Z8Q3&ref=gabriel&site=iptv1tela";

export function whatsappUrl(keyword: string = "IPTV 1 Tela"): string {
  const message = `Olá, gostaria de falar sobre ${keyword}`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}
