import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./motion";

type SectionHeaderProps = {
  index?: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
  action?: ReactNode;
};

/** Шапка секции: номер раздела, заголовок, лид. Номер и линейка — опора сетки. */
export function SectionHeader({ index, label, title, lead, id, className, action }: SectionHeaderProps) {
  return (
    <Reveal className={cn("grid gap-6 md:grid-cols-12 md:gap-10", className)}>
      <p className="eyebrow flex items-center gap-3 self-start md:col-span-3 md:pt-4">
        {index ? <span className="text-accent">{index}</span> : null}
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span>{label}</span>
      </p>
      <div className="md:col-span-9">
        <h2 id={id} className="font-display text-h2 font-semibold">
          {title}
        </h2>
        {lead || action ? (
          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            {lead ? <p className="max-w-2xl text-lead text-muted">{lead}</p> : <span />}
            {action ? <div className="shrink-0">{action}</div> : null}
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
