import { advantages } from "@/content/home";
import { whatsappHref } from "@/lib/links";
import { ButtonLink } from "../ui/button";
import { Container } from "../ui/container";
import { Glyph } from "../ui/glyph";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";

export function Advantages({ index }: { index: string }) {
  return (
    <section aria-labelledby="advantages-title" className="py-20 md:py-28">
      <Container>
        <SectionHeader
          id="advantages-title"
          index={index}
          label="Почему я"
          title="Сайт, за который не придётся краснеть перед клиентами"
          lead="Вы получаете результат студийного уровня, но общаетесь напрямую с тем, кто делает работу."
        />

        <Stagger
          as="ul"
          className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:mt-16 md:grid-cols-2 lg:grid-cols-3"
        >
          {advantages.map((a, i) => (
            <StaggerItem
              as="li"
              key={a.title}
              className="group relative flex flex-col bg-bg p-6 transition-colors duration-500 hover:bg-surface md:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-full border border-line-strong text-accent transition-[transform,background-color,color,border-color] duration-500 ease-out-expo group-hover:-rotate-6 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <Glyph name={a.glyph} />
                </span>
                <span className="eyebrow">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 text-h3 font-bold">{a.title}</h3>
              <p className="mt-3 text-muted">{a.text}</p>
            </StaggerItem>
          ))}
          <StaggerItem as="li" className="flex flex-col justify-between gap-8 bg-accent p-6 text-accent-fg md:p-8">
            <div>
              <p className="eyebrow text-accent-fg/75">Бесплатно</p>
              <p className="mt-3 text-2xl leading-snug font-bold tracking-tight">
                Расскажите о задаче — подскажу решение, даже если не будем работать вместе
              </p>
            </div>
            <ButtonLink href={whatsappHref()} variant="inverse" icon="whatsapp" className="self-start">
              Обсудить в WhatsApp
            </ButtonLink>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
