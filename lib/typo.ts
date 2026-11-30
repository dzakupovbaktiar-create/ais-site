const NBSP = " ";
const SHORT =
  "в|во|и|с|со|к|ко|о|об|а|у|я|на|не|но|по|за|до|от|из|для|без|при|что|как|или|ни|же|бы|ли|мы|вы|он|их|его|её|это|все|всё";
const shortRe = new RegExp(`(^|[\\s(«"])(${SHORT}) (?=\\S)`, "giu");

/** Неразрывные пробелы для текстов из frontmatter: перед тире и после коротких слов. */
export function typo(text: string): string {
  return text.replace(/ — /g, `${NBSP}— `).replace(shortRe, `$1$2${NBSP}`).replace(shortRe, `$1$2${NBSP}`);
}
