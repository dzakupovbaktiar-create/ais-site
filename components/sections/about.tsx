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

export function About({ index }: { index: string }) {
  return (
    <section aria-labelledby="about-title" className="border-y border-line bg-surface py-20 md:py-28">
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
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span>Обо мне</span>
            </p>
            <h2 id="about-title" className="mt-6 font-display text-h2 font-semibold">
              Привет, я {siteConfig.name}
            </h2>
            <div className="mt-8 space-y-5 text-lead text-muted">
              <p>
                <span className="text-fg">Я делаю сайты целиком — от первого наброска до кнопки «Опубликовать».</span>{" "}
                Мне важно не просто сдать красивый макет, а чтобы сайт работал: открывался за секунду, был понятен с
                телефона и приводил заявки.
              </p>
              <p>
                Я не студия с менеджерами и не фрилансер «на всё сразу». Беру немного проектов одновременно, поэтому
                каждому уделяю полное внимание и всегда на связи.
              </p>
              <p>
                Работаю на современном стеке, на котором делают сайты крупные компании: такие сайты быстрые, безопасные
                и дёшевы в обслуживании.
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

/** Заглушка под фото: монограмма и кольца в стиле сайта, пока нет настоящего снимка. */
function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-fg" role="img" aria-label="Место для фотографии">
      <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute -right-24 -bottom-24 size-[85%] text-accent">
        {[190, 150, 110, 70].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
        ))}
        <circle cx="200" cy="200" r="30" fill="currentColor" />
      </svg>
      <span
        aria-hidden="true"
        className="absolute top-6 left-6 font-display text-[clamp(7rem,22vw,11rem)] leading-none font-semibold tracking-tighter text-bg md:top-8 md:left-8"
      >
        {siteConfig.name.charAt(0)}
        <span className="text-accent">.</span>
      </span>
    </div>
  );
}
