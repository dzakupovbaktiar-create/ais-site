import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/page-intro";
import { Container } from "@/components/ui/container";
import { Glyph, type GlyphName } from "@/components/ui/glyph";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { emailHref, phoneHref, telegramHref, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = pageMetadata({
  title: "Контакты",
  description: `Обсудить сайт или лендинг: WhatsApp, телефон, Telegram. ${siteConfig.city}, работаю ${siteConfig.workArea}.`,
  path: "/contacts",
});

type Method = {
  href: string;
  label: string;
  value: string;
  note: string;
  glyph: GlyphName;
  primary?: boolean;
  external?: boolean;
};

export default function ContactsPage() {
  const { contacts } = siteConfig;
  const methods: Method[] = [
    {
      href: whatsappHref(),
      label: "WhatsApp",
      value: "Написать",
      note: "Самый быстрый способ. Можно голосовым.",
      glyph: "whatsapp",
      primary: true,
      external: true,
    },
    {
      href: phoneHref,
      label: "Телефон",
      value: contacts.phoneDisplay,
      note: "Звоните в рабочее время",
      glyph: "phone",
    },
    ...(telegramHref
      ? [
          {
            href: telegramHref,
            label: "Telegram",
            value: `@${contacts.telegram}`,
            note: "Если удобнее Telegram",
            glyph: "telegram" as const,
            external: true,
          },
        ]
      : []),
    ...(emailHref
      ? [
          {
            href: emailHref,
            label: "Почта",
            value: contacts.email,
            note: "Для ТЗ и документов",
            glyph: "mail" as const,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageIntro
        label="Контакты"
        title="Давайте обсудим ваш проект"
        lead={`Напишите или позвоните — отвечу ${siteConfig.responseTime} в рабочее время. Первая консультация бесплатна и ни к чему не обязывает.`}
      />

      <section aria-label="Способы связи" className="pb-16 md:pb-24">
        <Container>
          <Stagger as="ul" className="grid gap-4 md:grid-cols-2">
            {methods.map((m) => (
              <StaggerItem as="li" key={m.label} className={m.primary ? "md:row-span-2" : undefined}>
                <a
                  href={m.href}
                  {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={
                    "group flex h-full flex-col justify-between gap-10 rounded-[var(--radius-card)] border p-6 transition-[transform,border-color,background-color] duration-500 ease-out-expo hover:-translate-y-1 md:p-8 " +
                    (m.primary
                      ? "border-accent bg-accent text-accent-fg md:min-h-[22rem]"
                      : "border-line bg-surface hover:border-fg")
                  }
                >
                  <span className="flex items-start justify-between">
                    <Glyph
                      name={m.glyph}
                      size={36}
                      className="transition-transform duration-500 ease-out-expo group-hover:-rotate-12"
                    />
                    <Glyph
                      name="arrowUpRight"
                      size={24}
                      className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </span>
                  <span>
                    <span className={"eyebrow block " + (m.primary ? "text-accent-fg/80" : "")}>{m.label}</span>
                    <span
                      className={
                        "mt-2 block font-display font-semibold tracking-tight tabular-nums " +
                        (m.primary ? "text-[clamp(2rem,1.4rem+3vw,3.5rem)] leading-none" : "text-2xl md:text-3xl")
                      }
                    >
                      {m.value}
                    </span>
                    <span className={"mt-3 block " + (m.primary ? "text-accent-fg/85" : "text-muted")}>{m.note}</span>
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <section aria-labelledby="schedule-title" className="border-t border-line py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-10">
          <div>
            <h2 id="schedule-title" className="flex items-center gap-3 font-display text-2xl font-semibold md:text-3xl">
              <Glyph name="calendar" size={28} className="text-accent" />
              График работы
            </h2>
            <dl className="mt-8 border-t border-line">
              {siteConfig.schedule.map((s) => (
                <div key={s.days} className="flex justify-between gap-6 border-b border-line py-4 text-lg">
                  <dt className="text-muted">{s.days}</dt>
                  <dd className="font-semibold tabular-nums">{s.hours}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">Сообщения в нерабочее время читаю утром следующего рабочего дня.</p>
          </div>
          <div>
            <h2 className="flex items-center gap-3 font-display text-2xl font-semibold md:text-3xl">
              <Glyph name="pin" size={28} className="text-accent" />
              География
            </h2>
            <p className="mt-8 text-lg">
              Живу и работаю в {siteConfig.city}, {siteConfig.region}.
            </p>
            <p className="mt-4 text-muted">
              Делаю проекты для клиентов {siteConfig.workArea}: Астана, Алматы, Караганда, Шымкент и другие города.
              Встречи — по видеосвязи, общение — в мессенджерах, результат — по тестовой ссылке в любой момент.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
