import { siteConfig } from "@/site.config";

const { contacts } = siteConfig;

/** Ссылка на WhatsApp с предзаполненным сообщением. */
export function whatsappHref(message: string = siteConfig.whatsappMessage): string {
  return `https://wa.me/${contacts.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const phoneHref = `tel:${contacts.phone}`;

export const telegramHref = contacts.telegram ? `https://t.me/${contacts.telegram}` : null;

export const emailHref = contacts.email ? `mailto:${contacts.email}` : null;

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.url).toString();
}

const priceFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(value: number | null): string {
  return value === null ? "по запросу" : `от ${priceFormatter.format(value)} ₸`;
}
