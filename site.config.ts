/**
 * Единый конфиг сайта: контакты, персональные данные, цены.
 * Всё, что помечено `TODO`, — заглушки. Проверить, что осталось заполнить:
 *   npm run check:config
 */

export const siteConfig = {
  /** Боевой адрес сайта без слеша в конце. Можно переопределить через NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.kz", // TODO: домен

  name: "Ais",
  /** Полное имя для schema.org и подписи в статьях. */
  fullName: "Ais",
  role: "Дизайнер и веб-разработчик",
  /** Короткий бренд в логотипе. */
  brand: "ais",

  city: "Ерейментау",
  region: "Акмолинская область",
  country: "KZ",
  workArea: "по всему Казахстану и удалённо",
  experienceYears: 1,

  contacts: {
    /** Телефон в формате E.164, без пробелов — используется в ссылке tel: */
    phone: "+77022819227",
    /** Как телефон показывается на сайте. */
    phoneDisplay: "+7 702 281 92 27",
    /** Номер WhatsApp только цифрами, без «+», для ссылки wa.me */
    whatsapp: "77022819227",
    /** Ник в Telegram без «@». Пустая строка — блок не выводится. */
    telegram: "saqBro",
    /** Почта. Пустая строка — блок не выводится. */
    email: "", // TODO (опционально): почта
  },

  /** График для страницы контактов и schema.org (openingHours). */
  schedule: [
    { days: "Пн — Пт", hours: "10:00 — 19:00", schema: "Mo-Fr 10:00-19:00" },
    { days: "Сб", hours: "11:00 — 16:00", schema: "Sa 11:00-16:00" },
    { days: "Вс", hours: "выходной", schema: null },
  ], // TODO: проверить график
  /** Через сколько обычно отвечаете в рабочее время. */
  responseTime: "в течение часа", // TODO: проверить

  /** Текст, который подставляется в WhatsApp по умолчанию. */
  whatsappMessage: "Здравствуйте! Хочу обсудить сайт",

  /**
   * Цены «от», в тенге. null — на сайте выводится «по запросу».
   * Ключи совпадают со slug услуг в content/services.ts.
   */
  prices: {
    landing: 15000,
    multipage: null, // цену называете в WhatsApp
    redesign: null, // цену называете в WhatsApp
    support: null, // цену называете в WhatsApp
  } satisfies Record<string, number | null>,

  /** Фото для блока «Обо мне». Положите файл в /public и укажите путь, например "/me.jpg". */
  photo: null as string | null, // TODO: фото

  social: {
    /** Ссылки для schema.org sameAs. */
    instagram: "", // TODO (опционально)
    github: "", // TODO (опционально)
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Ваши работы. Пока список пуст, блок «Работы» на сайте не показывается.
 * Пример:
 *   { title: "Лендинг кофейни", url: "https://...", image: "/works/coffee.jpg",
 *     text: "Одна страница под рекламу в Instagram", result: "Запуск за 3 дня" }
 * Картинки кладите в public/works, лучше 1600×1000.
 */
export const works: { title: string; url?: string; image: string; text: string; result?: string }[] = []; // TODO: ваши работы

/**
 * Отзывы клиентов — только настоящие. Пока список пуст, блок не показывается.
 * Пример: { name: "Айгерим", business: "Салон красоты, Астана", text: "..." }
 */
export const reviews: { name: string; business: string; text: string }[] = []; // TODO: отзывы клиентов
