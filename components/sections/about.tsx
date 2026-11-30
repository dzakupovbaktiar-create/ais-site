import Image from "next/image";
import { siteConfig } from "@/site.config";
import { Container } from "../ui/container";
import { Reveal } from "../ui/motion";

const facts = [
  { term: "Город", value: `${siteConfig.city}, работаю ${siteConfig.workArea}` },
  { term: "Опыт", value: `${pluralYears(siteConfig.experienceYears)} коммерческой разработки` },
  { term: "Инструменты", value: "Figma, Next.js, React, TypeScript, Tailwind CSS" },
  { term: "Формат", value: "Договор, этапы, оплата частями" },
];

function pluralYears(n: number) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return `${n} год`;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} года`;
  return `${n} лет`;
}

export function About() {
  return (
    <section aria-labelledby="about-title" className="border-y border-line bg-surface py-20 md:py-32">
      <Container className="grid gap-12 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <figure className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-surface-2">
              {siteConfig.photo ? (
                <Image
                  src={siteConfig.photo}
                  alt={`${siteConfig.fullName} — ${siteConfig.role.toLowerCase()}`}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <PhotoPlaceholder />
              )}
            </div>
            <figcaption className="eyebrow mt-4 flex justify-between">
              <span>{siteConfig.fullName}</span>
              <span>{siteConfig.city}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="md:col-span-7 md:pl-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">04</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span>Обо мне</span>
            </p>
            <h2 id="about-title" className="mt-6 font-display text-h2 font-semibold">
              Привет, я {siteConfig.name}
            </h2>
            <div className="mt-8 space-y-5 text-lead text-muted">
              <p>
                <span className="text-fg">Я делаю сайты целиком — от первого наброска до кнопки «Опубликовать».</span>{" "}
                Мне важно не просто сдать красивый макет, а чтобы сайт работал: открывался за секунду, был понятен с
                телефона и приводил заявки.
              </p>
              <p>
                Я не студия с менеджерами и не фрилансер «на всё сразу». Беру немного проектов одновременно, поэтому
                каждому уделяю полное внимание и всегда на связи.
              </p>
              <p>
                Работаю на современном стеке, на котором делают сайты крупные компании: такие сайты быстрые, безопасные
                и дёшевы в обслуживании.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 border-t border-line">
              {facts.map((f) => (
                <div key={f.term} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="eyebrow pt-0.5">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Аккуратная заглушка под фото: метки обреза и подпись, как в макете. */
function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center" role="img" aria-label="Место для фотографии">
      <svg aria-hidden="true" className="absolute inset-0 size-full text-line-strong" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
      </svg>
      {[
        "top-4 left-4 border-t border-l",
        "top-4 right-4 border-t border-r",
        "bottom-4 left-4 border-b border-l",
        "bottom-4 right-4 border-b border-r",
      ].map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute size-6 border-fg ${pos}`} />
      ))}
      <span className="relative rounded-full bg-bg px-4 py-2 font-mono text-xs text-muted">фото 4:5</span>
    </div>
  );
}
