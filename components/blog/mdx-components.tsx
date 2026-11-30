import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { whatsappHref } from "@/lib/links";
import { ButtonLink } from "../ui/button";

/** Внутренние ссылки — через next/link, внешние — в новой вкладке. */
function A({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...props} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}

function Img({ src, alt = "", width, height }: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string") return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={Number(width) || 1200}
      height={Number(height) || 750}
      sizes="(min-width: 768px) 720px, 100vw"
      className="rounded-2xl border border-line"
    />
  );
}

/** Врезка в тексте статьи: <Callout title="...">...</Callout> */
function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="rounded-2xl border border-line bg-surface p-5 md:p-6 [&>p+p]:mt-3">
      {title ? <p className="eyebrow mb-2 text-accent">{title}</p> : null}
      {children}
    </aside>
  );
}

/** Кнопка WhatsApp внутри статьи: <WhatsAppButton message="...">Текст</WhatsAppButton> */
function WhatsAppButton({ message, children }: { message?: string; children: ReactNode }) {
  return (
    <p>
      <ButtonLink href={whatsappHref(message)} icon="whatsapp" className="no-underline">
        {children}
      </ButtonLink>
    </p>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = { a: A, img: Img, table: Table, Callout, WhatsAppButton };
