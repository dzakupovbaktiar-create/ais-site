import { phoneHref, whatsappHref } from "@/lib/links";
import { siteConfig } from "@/site.config";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Reveal } from "../ui/motion";
import { HeroVisual } from "./hero-visual";

const facts = [
  { value: "1", label: "исполнитель — от брифа до запуска" },
  { value: "7–14", label: "дней на лендинг под ключ" },
  { value: "95+", label: "цель Lighthouse на мобильных" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-10 pb-20 md:pt-16 md:pb-28">
      <Container>
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 text-fg">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Принимаю заказы
          </span>
          <span aria-hidden="true">/</span>
          <span>{siteConfig.city} → весь Казахстан</span>
        </p>

        {/* Заголовок без анимации появления: это LCP-элемент, он должен быть виден сразу. */}
        <h1
          id="hero-title"
          className="mt-6 max-w-[15ch] font-display text-display font-semibold hyphens-manual md:mt-8"
        >
          Сайты, которые <span className="mark">приводят клиентов</span>, а не просто висят в интернете
        </h1>

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:items-center lg:gap-10">
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-lead text-muted">
              Я {siteConfig.role.toLowerCase()}. Делаю лендинги и сайты под ключ для малого бизнеса: продумываю
              структуру, пишу тексты, рисую дизайн и сам программирую.{" "}
              <span className="text-fg">Без посредников, испорченного телефона и наценки студии.</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <ButtonLink href={whatsappHref()} size="lg" icon="whatsapp">
                Написать в WhatsApp
              </ButtonLink>
              <ButtonLink href={phoneHref} size="lg" variant="outline" icon="phone">
                Позвонить
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-muted">
              Отвечаю {siteConfig.responseTime} в рабочее время. Консультация бесплатно.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.2} y={40}>
            <HeroVisual />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid grid-cols-1 border-t border-line sm:grid-cols-3 md:mt-20">
            {facts.map((f, i) => (
              <li
                key={f.label}
                className={
                  "flex items-baseline gap-4 border-b border-line py-5 sm:flex-col sm:gap-2 sm:border-b-0 sm:py-6 " +
                  (i > 0 ? "sm:border-l sm:pl-6" : "")
                }
              >
                <span className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{f.value}</span>
                <span className="text-sm text-muted">{f.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
