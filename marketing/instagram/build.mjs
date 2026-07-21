#!/usr/bin/env node
// Gera o HTML final de um post STONE NOTES a partir do template + JSON de conteúdo.
// Uso: node build.mjs posts/01-software-nao-e-custo.json
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const postPath = process.argv[2];
if (!postPath) {
  console.error("Uso: node build.mjs posts/<post>.json");
  process.exit(1);
}

const post = JSON.parse(readFileSync(join(root, postPath), "utf8"));
const template = readFileSync(join(root, "template.html"), "utf8");

const html = template
  .replaceAll("{{NUMBER}}", post.number)
  .replaceAll("{{TITLE}}", post.title)
  .replaceAll("{{BODY}}", post.body)
  .replaceAll("{{CTA}}", post.cta ?? "Vamos conversar?");

mkdirSync(join(root, "out"), { recursive: true });
const outFile = join(root, "out", `${post.slug}.html`);
writeFileSync(outFile, html);
console.log(outFile);
