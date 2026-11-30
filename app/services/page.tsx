import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Glyph } from "@/components/ui/glyph";
import { Reveal } from "@/components/ui/motion";
import { services } from "@/content/services";
import { formatPrice, phoneHref, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Услуги и цены: лендинг, сайт, редизайн, поддержка",
  description:
    "Разработка лендингов и многостраничных сайтов, редизайн и поддержка. Что входит в каждую услугу, сроки и цены — без скрытых платежей.",
  path: "/services",
});

const always = [
  "Договор и фиксированная смета",
  "Тестовая ссылка на каждом этапе",
  "Домен и хостинг оформлены на вас",
  "Все исходники и доступы — ваши",
  "Месяц бесплатного исправления ошибок",
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Услуги"
        title="Сайты под ключ: от идеи до первых заявок"
        lead="Четыре формата работы — выберите подходящий или опишите задачу, и я подскажу, что нужно именно вам. Цена фиксируется после брифа и не растёт в процессе."
      />

      <Container as="nav" aria-label="Услуги на странице" className="pb-12">
        <ul className="flex flex-wrap gap-2">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-sm font-medium transition-colors hover:border-fg hover:bg-fg hover:text-bg"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </Container>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-title`}
          className="scroll-mt-24 border-t border-line py-16 md:py-24"
        >
          <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-fg">
                    <Glyph name={s.glyph} size={28} />
                  </span>
                  <span className="eyebrow">Услуга {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2
                  id={`${s.slug}-title`}
                  className="mt-8 font-display text-[clamp(1.625rem,1.2rem+1.6vw,2.25rem)] leading-[1.1] font-semibold tracking-[-0.03em] hyphens-manual"
                >
                  {s.title}
                </h2>
                <p className="mt-5 text-lead text-muted">{s.forWhom}</p>

                <dl className="mt-8 grid grid-cols-2 border-y border-line">
                  <div className="py-5 pr-4">
                    <dt className="eyebrow">Стоимость</dt>
                    <dd className="mt-2 font-display text-xl font-semibold tracking-tight md:text-2xl">
                      {formatPrice(s.priceFrom)}
                      {s.priceFrom !== null && s.priceSuffix ? (
                        <span className="text-base text-muted"> {s.priceSuffix}</span>
                      ) : null}
                    </dd>
                  </div>
                  <div className="border-l border-line py-5 pl-5">
                    <dt className="eyebrow">Сроки</dt>
                    <dd className="mt-2 font-display text-xl font-semibold tracking-tight md:text-2xl">{s.timeline}</dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
                  <ButtonLink href={whatsappHref(s.whatsappMessage)} icon="whatsapp">
                    {s.cta}
                  </ButtonLink>
                  <ButtonLink href={phoneHref} variant="outline" icon="phone">
                    Позвонить
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.1}>
              <h3 className="eyebrow">Что входит</h3>
              <ul className="mt-4 border-t border-line">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-line py-4 md:py-5">
                    <Glyph name="check" size={20} className="mt-0.5 shrink-0 text-accent" />
                    <span className="md:text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      ))}

      <section aria-labelledby="always-title" className="border-t border-line bg-surface py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 id="always-title" className="font-display text-h2 font-semibold">
              В любой услуге
            </h2>
            <p className="mt-5 text-muted">Правила, которые не меняются от проекта к проекту.</p>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {always.map((item, i) => (
                <li key={item} className="flex items-start gap-4 rounded-2xl border border-line bg-bg p-5">
                  <span className="eyebrow mt-0.5 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <FinalCta
        title="Не знаете, что выбрать?"
        text="Опишите бизнес и задачу в паре предложений — подскажу формат, который окупится, и назову цену. Бесплатно и без навязывания."
        message="Здравствуйте! Помогите выбрать, какой сайт мне нужен"
      />
    </>
  );
}
