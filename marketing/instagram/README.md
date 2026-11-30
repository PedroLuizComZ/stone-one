# Instagram — Sistema de artes STONE NOTES

Sistema de templates para gerar as artes do Instagram da Stone One TI, fiel ao brandbook
(paleta, Manrope/Inter, grid 8pt, margens 64px, ícones Lucide outline 1.75, logo oficial intocado).

## Estrutura

```
marketing/instagram/
├── template.html        # Template STONE NOTES 1080×1350 (4:5) — post único, capa e slide final
├── template-slide.html  # Slide interno de carrossel (índice grande + progresso N/NN)
├── posts/               # Conteúdo de cada post (JSON)
├── logo/                # Símbolo oficial (cópia de public/images/logo/ — nunca editar)
├── build.mjs            # Injeta o JSON no template → out/<slug>.html (carrossel: out/<slug>-N.html)
├── out/                 # HTML gerado + PNG final de cada post
└── calendar.md          # Calendário editorial da série
```

## Como gerar um post (fluxo com o Claude)

Peça ao Claude: **"Gera o post NN da série"**. O fluxo que ele executa:

1. Cria `posts/NN-slug.json` com a copy no tom do brandbook
   (nunca "somos especialistas" → sempre "construímos software"; CTA sempre
   "Vamos conversar." ou "Vamos construir juntos.")
2. `node build.mjs posts/NN-slug.json`
3. Serve a pasta: `python3 -m http.server 3100` (Playwright bloqueia `file://`)
4. Abre `http://localhost:3100/out/NN-slug.html` no Playwright,
   viewport 1080×1350, aguarda `document.fonts.ready`, screenshot PNG com `scale: "css"`
5. Confere o PNG visualmente contra o brandbook e entrega junto com legenda + hashtags

## Formato do JSON

```json
{
  "number": "01",
  "slug": "01-software-nao-e-custo",
  "title": "Linha 1<br/>Linha 2<br/><span class=\"blue\">destaque</span><br/>Linha 4.",
  "body": "2–3 linhas com <span class=\"blue\">trecho em azul</span>.",
  "cta": "Vamos conversar?"
}
```

Título: máximo 4 linhas (quebras manuais com `<br/>`), um trecho em azul via `span.blue`.

### Carrossel

JSON com `"format": "carousel"` e um array `slides` no lugar de `title`/`body`/`cta`.
Cada slide tem `variant`: `cover` (capa, usa `template.html` com `cta` tipo "Arraste para ver →"),
`item` (slide interno, usa `template-slide.html`, exige `index` "01", "02"… e título de até
3 linhas) ou `end` (fechamento com CTA, usa `template.html`). O build gera `out/<slug>-N.html`
na ordem do array; o rodapé dos slides `item` mostra o progresso (ex.: `02 / 04`, contando
só os slides internos). Estrutura recomendada: capa + 3–5 itens + fechamento.
Exemplo completo: `posts/03-como-pensamos-engenharia.json`.

## Série oficial (12 posts)

1. Software não é custo. ✅
2. Quem é a Stone One. ✅
3. Como pensamos engenharia. ✅ (carrossel, 6 slides)
4. Quando criar um software próprio. ✅ (carrossel, 7 slides)
5. O custo de processos manuais.
6. Sistemas que escalam.
7. Arquitetura importa.
8. Integrações inteligentes.
9. Produtos Digitais.
10. Cloud.
11. Como trabalhamos.
12. Vamos conversar.

## Regras inegociáveis (do brandbook)

- Logo: usar o SVG oficial como está. Recolorir apenas para branco/preto/azul `#2563EB`
  (feito via CSS `mask`, que preserva o vetor exato). Marca d'água a 8/12/15% de opacidade.
- Cores: só a paleta (`#07111F`, `#0F172A`, `#111827`, `#2563EB`, `#FFFFFF`, `#CBD5E1`, `#334155`).
- Tipografia: Manrope (títulos) + Inter (texto). Nunca uma terceira família.
- Ícones: Lucide outline, stroke 1.75, nunca preenchidos.
- Espaçamento: múltiplos de 8. Margens 64px. Raio 12px (cards grandes 20px).
- Proibido: neon, circuitos, hexágonos, código de fundo, sombras pesadas,
  "solicite orçamento", "somos especialistas", "soluções inovadoras", "transformação digital".
