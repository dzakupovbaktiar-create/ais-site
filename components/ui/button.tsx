import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Glyph, type GlyphName } from "./glyph";

type Variant = "primary" | "inverse" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-out-expo select-none active:scale-[0.97]";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent-hover hover:shadow-[0_10px_30px_-12px_var(--accent)]",
  inverse: "bg-bg text-fg hover:bg-surface hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)]",
  outline: "border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg",
  ghost: "text-fg hover:bg-surface-2",
};

const sizes: Record<Size, string> = {
  md: "px-5 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-base",
};

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: Variant;
  size?: Size;
  icon?: GlyphName;
  /** Стрелка справа, которая сдвигается при наведении. */
  arrow?: boolean;
  children: ReactNode;
};

/**
 * Кнопка-ссылка. Внутренние пути идут через next/link, внешние
 * (wa.me, tel:, mailto:) — обычным <a>, внешние сайты открываются в новой вкладке.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  arrow,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon ? (
        <Glyph
          name={icon}
          size={20}
          className="btn-icon shrink-0 transition-transform duration-500 ease-out-expo group-hover/btn:-rotate-12"
        />
      ) : null}
      <span>{children}</span>
      {arrow ? (
        <Glyph
          name="arrow"
          size={18}
          className="shrink-0 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1"
        />
      ) : null}
    </>
  );

  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const isWeb = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {content}
    </a>
  );
}
