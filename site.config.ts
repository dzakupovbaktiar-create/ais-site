/**
 * Единый конфиг сайта: контакты, персональные данные, цены.
 * Всё, что помечено `TODO`, — заглушки. Проверить, что осталось заполнить:
 *   npm run check:config
 */

export const siteConfig = {
  /** Боевой адрес сайта без слеша в конце. Можно переопределить через NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.kz", // TODO: домен

  name: "Ais",
  /** Полное имя для schema.org и подписи в статьях. */
  fullName: "Ais", // TODO: имя и фамилия
  role: "Дизайнер и веб-разработчик",
  /** Короткий бренд в логотипе. */
  brand: "ais",

  city: "Ерейментау",
  region: "Акмолинская область",
  country: "KZ",
  workArea: "по всему Казахстану и удалённо",
  experienceYears: 1,

  contacts: {
    /** Телефон в формате E.164, без пробелов — используется в ссылке tel: */
    phone: "+77000000000", // TODO: телефон
    /** Как телефон показывается на сайте. */
    phoneDisplay: "+7 700 000 00 00", // TODO: телефон для показа
    /** Номер WhatsApp только цифрами, без «+», для ссылки wa.me */
    whatsapp: "77XXXXXXXXX", // TODO: WhatsApp
    /** Ник в Telegram без «@». Пустая строка — блок не выводится. */
    telegram: "saqBro",
    /** Почта. Пустая строка — блок не выводится. */
    email: "", // TODO (опционально): почта
  },

  /** График для страницы контактов и schema.org (openingHours). */
  schedule: [
    { days: "Пн — Пт", hours: "10:00 — 19:00", schema: "Mo-Fr 10:00-19:00" },
    { days: "Сб", hours: "11:00 — 16:00", schema: "Sa 11:00-16:00" },
    { days: "Вс", hours: "выходной", schema: null },
  ], // TODO: проверить график
  /** Через сколько обычно отвечаете в рабочее время. */
  responseTime: "в течение часа", // TODO: проверить

  /** Текст, который подставляется в WhatsApp по умолчанию. */
  whatsappMessage: "Здравствуйте! Хочу обсудить сайт",

  /**
   * Цены «от», в тенге. null — на сайте выводится «по запросу».
   * Ключи совпадают со slug услуг в content/services.ts.
   */
  prices: {
    landing: null, // TODO: цена лендинга, например 150000
    multipage: null, // TODO: цена многостраничного сайта
    redesign: null, // TODO: цена редизайна
    support: null, // TODO: цена поддержки в месяц
  } satisfies Record<string, number | null>,

  /** Фото для блока «Обо мне». Положите файл в /public и укажите путь, например "/me.jpg". */
  photo: null as string | null, // TODO: фото

  social: {
    /** Ссылки для schema.org sameAs. */
    instagram: "", // TODO (опционально)
    github: "", // TODO (опционально)
  },
} as const;

export type SiteConfig = typeof siteConfig;
