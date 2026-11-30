import { faq } from "@/content/home";
import { whatsappHref } from "@/lib/links";
import { Accordion } from "../ui/accordion";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Reveal } from "../ui/motion";

export function Faq({ index }: { index: string }) {
  return (
    <section aria-labelledby="faq-title" className="py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-accent">{index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
              <span>Вопросы</span>
            </p>
            <h2 id="faq-title" className="mt-6 font-display text-h2 font-semibold">
              Частые вопросы
            </h2>
            <p className="mt-5 text-muted">
              Не нашли ответ? Спросите напрямую — отвечу честно, даже если ответ «вам это не нужно».
            </p>
            <ButtonLink
              href={whatsappHref("Здравствуйте! У меня вопрос по сайту")}
              variant="outline"
              icon="whatsapp"
              className="mt-8"
            >
              Задать вопрос
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <Accordion items={faq} />
        </Reveal>
      </Container>
    </section>
  );
}
