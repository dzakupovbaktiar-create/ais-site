// Русская типографика для текстов сайта: неразрывный пробел перед тире и после
// коротких слов, чтобы «и», «в», «—» не повисали в конце строки.
// Запуск: node scripts/typograf.mjs (идемпотентно, можно запускать повторно).
import { readFileSync, writeFileSync } from "node:fs";
import { globSync } from "node:fs";

const NBSP = " ";
const SHORT =
  "в|во|и|с|со|к|ко|о|об|а|у|я|на|не|но|по|за|до|от|из|для|без|при|что|как|или|ни|же|бы|ли|мы|вы|он|их|его|её|это|все|всё";
const shortRe = new RegExp(`(^|[\\s(«">{}])(${SHORT}) (?=[^\\s{])`, "giu");

function fixLine(line) {
  if (!/[А-Яа-яЁё]/.test(line) || /^\s*import /.test(line)) return line;
  let out = line.replace(/ — /g, `${NBSP}— `);
  // Дважды — чтобы обработать цепочки «и в», «а не».
  out = out.replace(shortRe, `$1$2${NBSP}`).replace(shortRe, `$1$2${NBSP}`);
  return out;
}

function fixFile(file, { mdx = false } = {}) {
  const src = readFileSync(file, "utf8");
  let inFence = false;
  let fm = 0;
  const lines = src.split("\n").map((line) => {
    if (mdx) {
      if (line.trim() === "---" && fm < 2) {
        fm++;
        return line;
      }
      if (fm < 2) return line; // frontmatter не трогаем
      if (line.trimStart().startsWith("```")) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
    }
    return fixLine(line);
  });
  const out = lines.join("\n");
  if (out !== src) {
    writeFileSync(file, out);
    console.log("✓", file);
  }
}

for (const f of globSync(["content/*.ts", "components/**/*.tsx", "app/**/*.tsx", "site.config.ts"])) fixFile(f);
for (const f of globSync("content/blog/*.mdx")) fixFile(f, { mdx: true });
