// Выводит список незаполненных полей в site.config.ts (строки с пометкой TODO).
import { readFileSync } from "node:fs";

const lines = readFileSync(new URL("../site.config.ts", import.meta.url), "utf8").split("\n");
const todos = lines
  .map((line, i) => ({ line: line.trim(), n: i + 1 }))
  .filter(({ line }) => line.includes("// TODO") && !line.startsWith("*"));

if (todos.length === 0) {
  console.log("✓ Все поля site.config.ts заполнены");
} else {
  console.log(`Осталось заполнить в site.config.ts (${todos.length}):\n`);
  for (const { line, n } of todos) {
    const [code, note] = line.split("// TODO");
    console.log(`  стр. ${String(n).padStart(3)}  ${note.replace(/^[:\s]+/, "")}\n           ${code.trim()}`);
  }
}
