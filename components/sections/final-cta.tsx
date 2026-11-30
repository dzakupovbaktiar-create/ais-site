import { phoneHref, whatsappHref } from "@/lib/links";
import { siteConfig } from "@/site.config";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Reveal } from "../ui/motion";

type FinalCtaProps = {
  title?: string;
  text?: string;
  message?: string;
};

/** Финальный призыв: инвертированный блок с двумя главными действиями. */
export function FinalCta({
  title = "Обсудим ваш сайт?",
  text = `Напишите пару слов о задаче — отвечу ${siteConfig.responseTime}, задам уточняющие вопросы и назову цену и срок. Ни к чему не обязывает.`,
  message,
}: FinalCtaProps) {
  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)*1.5)] bg-fg px-6 py-14 text-bg sm:px-10 md:px-16 md:py-20">
            {/* Графический акцент: концентрические кольца, не градиент */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="absolute -top-28 -right-28 size-[17rem] text-accent opacity-70 sm:top-auto sm:-right-24 sm:-bottom-32 sm:size-[26rem] sm:opacity-90 md:-right-10 md:-bottom-40 md:size-[34rem]"
            >
              {[190, 150, 110, 70].map((r) => (
                <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
              ))}
              <circle cx="200" cy="200" r="30" fill="currentColor" />
            </svg>

            <div className="relative max-w-2xl pt-16 sm:pt-0">
              <h2 id="cta-title" className="font-display text-h2 font-semibold">
                {title}
              </h2>
              <p className="mt-5 text-lead text-bg/75">{text}</p>
              <div className="mt-10 flex flex-col gap-3 min-[420px]:flex-row">
                <ButtonLink href={whatsappHref(message)} size="lg" icon="whatsapp">
                  Написать в WhatsApp
                </ButtonLink>
                <ButtonLink
                  href={phoneHref}
                  size="lg"
                  variant="outline"
                  icon="phone"
                  className="border-bg/30 text-bg hover:border-bg hover:bg-bg hover:text-fg"
                >
                  {siteConfig.contacts.phoneDisplay}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
