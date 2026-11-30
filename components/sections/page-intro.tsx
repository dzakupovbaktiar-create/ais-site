import type { ReactNode } from "react";
import { Container } from "../ui/container";
import { Reveal } from "../ui/motion";

/** Шапка внутренней страницы: метка раздела, крупный заголовок, лид. */
export function PageIntro({
  label,
  title,
  lead,
  children,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pt-12 pb-14 md:pt-20 md:pb-20">
      <Container>
        <p className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {label}
        </p>
        <h1 className="mt-6 max-w-[18ch] font-display text-display font-semibold">{title}</h1>
        {lead || children ? (
          <Reveal delay={0.05} className="mt-8 max-w-2xl">
            {lead ? <p className="text-lead text-muted">{lead}</p> : null}
            {children}
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}
