# SOS-015 T11 — Search Console

Status: **FEITO 2026-11-30** (verificado, sitemap enviado) — antes: aguardando o dono — é a única tarefa do SOS-015 que não pode ser feita pelo código.

Sem isto nada do resto é mensurável: as páginas podem estar perfeitas e ninguém sabe se o Google
as encontrou. R6 existe por isso.

## O dado que faltava no design

D8 escolheu verificação por DNS mas não dizia onde o DNS mora. Mora na **Vercel**:

```
$ dig +short NS stoneoneti.com
ns1.vercel-dns.com.
ns2.vercel-dns.com.
```

Ou seja, o registro TXT se adiciona no painel da Vercel, em **Domains → stoneoneti.com → DNS
Records** — não no registrador onde o domínio foi comprado. Já existe um TXT no apex
(`v=spf1 include:_spf.google.com ~all`, do Google Workspace); o novo **soma**, não substitui.
Dois TXT no apex convivem sem problema.

## Passo a passo

1. **search.google.com/search-console** → _Adicionar propriedade_ → coluna **Domínio** (a da
   esquerda), não "Prefixo do URL". A de domínio cobre apex, `www` e qualquer subdomínio de uma vez,
   e sobrevive a troca de hospedagem.
2. Digite `stoneoneti.com` — sem `https://`, sem `www`.
3. O Google mostra um TXT parecido com `google-site-verification=<token>`. Copie.
4. No painel da **Vercel** → o projeto do site → **Settings → Domains** (ou Domains no topo) →
   `stoneoneti.com` → **DNS Records** → _Add_:
   - **Type:** TXT
   - **Name:** `@` (o apex; na Vercel pode aparecer em branco)
   - **Value:** a linha inteira que o Google deu
   - **TTL:** o padrão
5. Volte ao Search Console e clique em **Verificar**. Costuma passar em minutos; se não, espere e
   repita — propagação de DNS pode levar algumas horas e o botão pode ser clicado quantas vezes
   quiser.
6. Verificado: **Sitemaps** no menu da esquerda → adicione `sitemap.xml` → _Enviar_.

Conferir que o sitemap está de pé antes: <https://stoneoneti.com/sitemap.xml> deve listar oito
URLs, com `/sistemas-sob-medida` e `/integracao-de-sistemas` aparecendo **uma vez cada**, sem
`/en/`. Isso é testado em `src/app/sitemap.test.ts`, mas vale olhar no ar depois do deploy.

## O que olhar depois, e quando

Não adianta abrir no dia seguinte. Indexação de página nova leva de dias a semanas.

| quando        | onde                   | o que significa                                         |
| ------------- | ---------------------- | ------------------------------------------------------- |
| 48h           | Sitemaps               | "Sucesso" e 8 URLs descobertas — o Google leu o arquivo |
| 1 a 2 semanas | Páginas → Indexadas    | as duas páginas novas aparecendo na lista               |
| 3 a 4 semanas | Desempenho → Consultas | por quais termos o site aparece, e em que posição       |

A terceira linha é a que responde à pergunta que originou o SOS-015 — visibilidade de marca. Se em
quatro semanas os termos locais (`software house em Jundiaí`, `desenvolvimento de sistemas
Jundiaí`) não aparecerem, a aposta de cauda longa local precisa ser revista, não o texto.

## Se um dia a verificação por DNS não servir

Alternativa já prevista em D8, sem commitar token nenhum: `verification.google` no metadata do
Next, lendo `process.env.GOOGLE_SITE_VERIFICATION`.
