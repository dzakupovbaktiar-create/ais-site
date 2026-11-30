import { processSteps } from "@/content/home";
import { Container } from "../ui/container";
import { Stagger, StaggerItem } from "../ui/motion";
import { SectionHeader } from "../ui/section-header";

export function Process({ index }: { index: string }) {
  return (
    <section aria-labelledby="process-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeader
          id="process-title"
          index={index}
          label="Процесс"
          title="Пять шагов от идеи до заявок"
          lead="Прозрачно на каждом этапе: вы всегда знаете, что происходит, сколько осталось и что нужно от вас."
        />

        <Stagger as="ol" className="mt-12 grid gap-0 md:mt-16 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((step, i) => (
            <StaggerItem
              as="li"
              key={step.title}
              className="group relative grid grid-cols-[3rem_1fr] gap-x-4 pb-10 last:pb-0 lg:block lg:pb-0"
            >
              {/* Вертикальная линия на мобильных, горизонтальная — на десктопе */}
              <span
                aria-hidden="true"
                className="absolute top-12 bottom-0 left-6 w-px bg-line group-last:hidden lg:top-6 lg:right-0 lg:bottom-auto lg:left-14 lg:h-px lg:w-auto lg:group-last:hidden"
              />
              <span className="relative z-10 grid size-12 place-items-center rounded-full border border-line-strong bg-bg font-mono text-sm transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="lg:mt-8">
                <h3 className="text-h3 font-bold">{step.title}</h3>
                <p className="eyebrow mt-1.5">{step.duration}</p>
                <p className="mt-3 text-muted">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
