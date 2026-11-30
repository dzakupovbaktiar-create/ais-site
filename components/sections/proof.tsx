import { guarantees, lighthouseScores, scoreMeaning } from "@/content/proof";
import { Container } from "../ui/container";
import { Glyph } from "../ui/glyph";
import { Reveal, Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";
import { PageSpeedLink } from "./pagespeed-link";
import { ScoreRing } from "./score-ring";

/** «Не воздух»: проверяемые факты о качестве и понятные гарантии для заказчика. */
export function Proof({ index }: { index: string }) {
  return (
    <section aria-labelledby="proof-title" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          id="proof-title"
          index={index}
          label="Гарантии"
          title="Не обещания, а то, что можно проверить"
          lead="Не верьте на слово — проверьте сами. А всё, что касается денег и сроков, закрепляю в договоре."
        />

        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-6 md:p-8">
              <p className="eyebrow">Живой пример</p>
              <h3 className="mt-3 text-h3 font-bold">Этот сайт сделан мной от начала до конца</h3>
              <p className="mt-3 text-muted">
                Дизайн, тексты, код и SEO. Вот его оценки в Google Lighthouse на телефоне — по такому же стандарту делаю
                сайты клиентам.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-y-6 sm:grid-cols-4">
                {lighthouseScores.map((s) => (
                  <ScoreRing key={s.label} value={s.value} label={s.label} />
                ))}
              </div>

              <ul className="mt-8 space-y-3 border-t border-line pt-6">
                {scoreMeaning.map((t) => (
                  <li key={t} className="flex gap-3 text-[0.9375rem]">
                    <Glyph name="arrow" size={18} className="mt-0.5 shrink-0 text-accent" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <PageSpeedLink className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-line-strong px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg">
                  Проверить в Google
                  <Glyph
                    name="arrowUpRight"
                    size={18}
                    className="transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </PageSpeedLink>
                <p className="mt-3 text-sm text-muted">Откроется сервис Google — он проверит сайт прямо сейчас.</p>
              </div>
            </div>
          </Reveal>

          <Stagger
            as="ol"
            className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:col-span-6"
          >
            {guarantees.map((g, i) => (
              <StaggerItem as="li" key={g.title} className="flex gap-4 bg-surface p-5 md:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Glyph name="check" size={20} />
                </span>
                <div>
                  <h3 className="font-bold">
                    <span className="sr-only">{i + 1}. </span>
                    {g.title}
                  </h3>
                  <p className="mt-1 text-muted">{g.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
