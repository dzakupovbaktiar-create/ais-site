import type { SVGProps } from "react";

/**
 * Авторский набор пиктограмм: сетка 24×24, линия 1.5, квадратные окончания.
 * Геометрия собрана из простых фигур, чтобы иконки совпадали по характеру
 * с типографикой и линейками сайта.
 */
const paths = {
  landing: (
    <>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" />
      <path d="M3.75 8.25h16.5M7.5 12h9M7.5 15h5.25" />
      <rect x="13.5" y="15" width="3" height="2.25" fill="currentColor" stroke="none" />
    </>
  ),
  multipage: (
    <>
      <path d="M7.5 3.75h12.75V16.5" />
      <rect x="3.75" y="7.5" width="12.75" height="12.75" />
      <path d="M3.75 11.25h12.75M7.5 15h5.25" />
    </>
  ),
  redesign: (
    <>
      <path d="M3.75 20.25 9 15" />
      <path d="M12.75 3.75h7.5v7.5" strokeDasharray="2 2" />
      <path d="M3.75 3.75h6v6h-6zM14.25 14.25h6v6h-6z" />
      <path d="M9.75 9.75 14.25 14.25" />
    </>
  ),
  support: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <circle cx="12" cy="12" r="3.75" />
      <path d="m6.2 6.2 3.15 3.15M14.65 14.65l3.15 3.15M17.8 6.2l-3.15 3.15M9.35 14.65 6.2 17.8" />
    </>
  ),
  hands: (
    <>
      <circle cx="8.25" cy="12" r="4.5" />
      <rect x="11.25" y="7.5" width="9" height="9" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3 3" />
    </>
  ),
  mobile: (
    <>
      <rect x="6.75" y="2.25" width="10.5" height="19.5" />
      <path d="M10.5 18.75h3" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.75" />
      <path d="m15.375 15.375 5.25 5.25M7.5 10.5h6" />
    </>
  ),
  bolt: <path d="M13.5 2.25 5.25 13.5h6l-1.5 8.25 8.25-11.25h-6z" />,
  arrow: <path d="M4.5 12h15M13.5 6l6 6-6 6" />,
  arrowUpRight: <path d="M6.75 17.25 17.25 6.75M8.25 6.75h9v9" />,
  phone: (
    <path d="M8.1 3.75H5.25a1.5 1.5 0 0 0-1.5 1.6A15.5 15.5 0 0 0 18.65 20.25a1.5 1.5 0 0 0 1.6-1.5V15.9l-4.35-1.65-2.1 2.1a11.3 11.3 0 0 1-4.95-4.95l2.1-2.1z" />
  ),
  whatsapp: (
    <>
      <path d="M3.75 20.25 5 15.9A8.25 8.25 0 1 1 8.1 19z" />
      <path d="M9 8.25c0 3.3 3.45 6.75 6.75 6.75l.75-1.875-2.25-.9-.9.9a5.4 5.4 0 0 1-2.475-2.475l.9-.9-.9-2.25z" />
    </>
  ),
  telegram: <path d="M20.25 4.5 2.85 11.3l5.4 1.95 1.95 6.25 3.1-3.75 4.7 3.5zM8.25 13.25l8.25-5.5-6.3 7.4" />,
  mail: (
    <>
      <rect x="3" y="5.25" width="18" height="13.5" />
      <path d="m3 6 9 7.5L21 6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.75-6.2-6.75-11.25a6.75 6.75 0 0 1 13.5 0C18.75 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.75" r="2.25" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.75" y="5.25" width="16.5" height="15" />
      <path d="M3.75 9.75h16.5M8.25 3v4.5M15.75 3v4.5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.125" />
      <path d="M12 2.25v2.25M12 19.5v2.25M2.25 12H4.5M19.5 12h2.25M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M5.1 18.9l1.6-1.6M17.3 6.7l1.6-1.6" />
    </>
  ),
  moon: <path d="M19.5 14.6A8.25 8.25 0 0 1 9.4 4.5a8.25 8.25 0 1 0 10.1 10.1z" />,
  plus: <path d="M12 4.5v15M4.5 12h15" />,
  check: <path d="m4.5 12.75 4.5 4.5 10.5-10.5" />,
} as const;

export type GlyphName = keyof typeof paths;

type GlyphProps = SVGProps<SVGSVGElement> & {
  name: GlyphName;
  size?: number;
  /** Подпись для скринридеров. Без неё иконка считается декоративной. */
  title?: string;
};

export function Glyph({ name, size = 24, title, ...rest }: GlyphProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
