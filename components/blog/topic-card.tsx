import { whatsappHref } from "@/lib/links";
import { Glyph } from "../ui/glyph";

/** Заполняет пустую ячейку сетки, пока статей меньше трёх: заодно собирает темы от читателей. */
export function TopicCard() {
  return (
    <a
      href={whatsappHref("Здравствуйте! Предлагаю тему для статьи: ")}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-72 flex-col justify-between rounded-[var(--radius-card)] border border-dashed border-line-strong p-6 transition-colors duration-500 hover:border-accent hover:bg-accent-soft md:p-8"
    >
      <span className="grid size-12 place-items-center rounded-full border border-line-strong text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-90">
        <Glyph name="plus" />
      </span>
      <span>
        <span className="eyebrow block">Скоро новые статьи</span>
        <span className="mt-3 block text-h3 font-bold">Какую тему разобрать следующей?</span>
        <span className="mt-2 block text-muted">
          Напишите вопрос о сайтах — отвечу лично, а&nbsp;самые частые разберу в&nbsp;блоге.
        </span>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-accent">
          Предложить тему
          <Glyph name="arrow" size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </span>
    </a>
  );
}
