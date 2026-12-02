// How teachers reach the platform's owner (support): WhatsApp and Telegram.
export const SUPPORT_WHATSAPP = "https://wa.me/77003048755";
export const SUPPORT_TELEGRAM = "https://t.me/Dal3lll";

/** A WhatsApp link that opens the chat with a first line already typed. */
export const whatsappWithText = (text: string) => `${SUPPORT_WHATSAPP}?text=${encodeURIComponent(text)}`;
