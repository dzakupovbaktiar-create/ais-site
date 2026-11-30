import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const ogSize = { width: 1200, height: 630 };

/** Шрифты с кириллицей лежат в репозитории: стандартный шрифт next/og кириллицу не покрывает. */
async function fonts() {
  const dir = path.join(process.cwd(), "assets", "fonts");
  const [display, displayLatin, text] = await Promise.all([
    readFile(path.join(dir, "unbounded-cyrillic-600-normal.woff")),
    readFile(path.join(dir, "unbounded-latin-600-normal.woff")),
    readFile(path.join(dir, "manrope-cyrillic-500-normal.woff")),
  ]);
  return [
    { name: "Unbounded", data: display, weight: 600 as const, style: "normal" as const },
    { name: "Unbounded", data: displayLatin, weight: 600 as const, style: "normal" as const },
    { name: "Manrope", data: text, weight: 500 as const, style: "normal" as const },
  ];
}

const C = { bg: "#f5f4ef", fg: "#121211", muted: "#5c5a54", accent: "#2f2be0", line: "#d9d6cc" };

/** Общий макет OG-картинки: метка сверху, крупный заголовок, подпись и кольца-акцент. */
export async function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  const size = title.length > 70 ? 54 : title.length > 45 ? 62 : 72;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: C.bg,
        padding: "64px 72px",
        position: "relative",
        fontFamily: "Manrope",
      }}
    >
      <svg width="520" height="520" viewBox="0 0 400 400" style={{ position: "absolute", right: -150, bottom: -170 }}>
        {[190, 150, 110, 70].map((r) => (
          <circle key={r} cx="200" cy="200" r={r} fill="none" stroke={C.accent} strokeWidth="2" />
        ))}
        <circle cx="200" cy="200" r="30" fill={C.accent} />
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: C.muted, letterSpacing: 2 }}>
        <div style={{ width: 40, height: 2, background: C.accent }} />
        {eyebrow.toUpperCase()}
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Unbounded",
          fontSize: size,
          lineHeight: 1.1,
          letterSpacing: -2,
          color: C.fg,
          maxWidth: 940,
        }}
      >
        {title}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 26, color: C.fg }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4, fontFamily: "Unbounded", fontSize: 30 }}>
          {siteConfig.brand}
          <div style={{ width: 12, height: 12, background: C.accent }} />
        </div>
        <div style={{ width: 1, height: 28, background: C.line }} />
        <div style={{ color: C.muted }}>{footer}</div>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}
