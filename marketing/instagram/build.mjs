#!/usr/bin/env node
// Gera o HTML final de um post STONE NOTES a partir do template + JSON de conteúdo.
// Post de imagem única: usa template.html → out/<slug>.html
// Carrossel (JSON com "slides"): capa e slide final usam template.html,
// slides internos (variant "item") usam template-slide.html → out/<slug>-N.html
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
const templateCover = readFileSync(join(root, "template.html"), "utf8");
const templateSlide = readFileSync(join(root, "template-slide.html"), "utf8");
mkdirSync(join(root, "out"), { recursive: true });

function render(template, values) {
  let html = template;
  for (const [key, value] of Object.entries(values)) {
    html = html.replaceAll(`{{${key}}}`, value ?? "");
  }
  return html;
}

function write(name, html) {
  const outFile = join(root, "out", `${name}.html`);
  writeFileSync(outFile, html);
  console.log(outFile);
}

if (post.slides) {
  const totalItems = post.slides.filter((s) => s.variant === "item").length;
  const total = String(totalItems).padStart(2, "0");
  post.slides.forEach((slide, i) => {
    const html =
      slide.variant === "item"
        ? render(templateSlide, {
            NUMBER: post.number,
            INDEX: slide.index,
            TOTAL: total,
            TITLE: slide.title,
            BODY: slide.body,
          })
        : render(templateCover, {
            NUMBER: post.number,
            TITLE: slide.title,
            BODY: slide.body,
            CTA: slide.cta ?? "Vamos conversar?",
          });
    write(`${post.slug}-${i + 1}`, html);
  });
} else {
  write(
    post.slug,
    render(templateCover, {
      NUMBER: post.number,
      TITLE: post.title,
      BODY: post.body,
      CTA: post.cta ?? "Vamos conversar?",
    }),
  );
}
