# SOS-017 R2 — Configuração do Google Analytics

Status: **FEITO 2026-11-30** (eventos-chave criados; canal "IA" na posição 1 do grupo "Canais com IA") — antes: aguardando o dono — é configuração no painel do GA, não tem código.

O código (R1) já manda os eventos. Sem estes dois passos o GA recebe tudo, mas não separa o que é
contato do que é visita, nem o que veio de IA do que veio de "Referência".

Faça **depois do deploy** do SOS-017: o GA só lista um evento depois de recebê-lo pelo menos uma
vez, e isso pode levar até 24h para aparecer.

## 1. Marcar os contatos como eventos-chave (R2.2)

1. **analytics.google.com** → a propriedade da Stone One → **Administrador** (engrenagem, canto
   inferior esquerdo).
2. **Exibição de dados → Eventos-chave** → **Novo evento-chave**.
3. Crie um por vez, com o nome exato:
   - `contact_form_submit`
   - `whatsapp_click`
   - `phone_click`

Pode criar antes de o evento aparecer: o GA começa a contar assim que ele chegar.

## 2. Criar o canal "IA" (R2.1)

1. **Administrador → Exibição de dados → Grupos de canais** → **Criar novo grupo de canais**.
   (O GA cria uma cópia do grupo padrão para você editar — o padrão em si não dá para editar.)
2. Nome do grupo: `Canais com IA`.
3. **Adicionar novo canal** → nome `IA`.
4. Condição: **Origem** → **corresponde ao regex** → cole:

   ```
   chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|copilot\.com|claude\.ai|chat\.deepseek\.com|grok\.com
   ```

5. Salve o canal e **arraste "IA" para cima de "Referral"** na lista. A ordem importa: o GA usa a
   primeira regra que bate, e "Referral" engoliria essas visitas.
6. Salve o grupo.

Para ver: **Relatórios → Aquisição → Aquisição de tráfego** → no seletor de dimensão, troque
"Grupo de canais padrão" por **Canais com IA**. Vale para dados futuros e também passados.

## 3. Ver de onde vêm os contatos

Em **Relatórios → Engajamento → Eventos** → clique em `whatsapp_click` (ou nos outros): os
parâmetros `source` (onde estava o botão) e `page_path` (qual página) mostram de onde veio cada
contato. Para cruzar com o canal "IA", use **Explorar → Exploração livre**, com o evento como
métrica e "Canais com IA" como dimensão.

## O que o GA não vai mostrar (R2.4)

Quem ouviu falar da Stone One pelo ChatGPT e depois **digitou o nome no Google** ou **chamou direto
no WhatsApp** aparece como busca orgânica ou acesso direto, não como IA. Para isso existem:

- o campo **"Como conheceu a Stone One?"** no formulário — chega no e-mail e como `heard_from` no
  evento `contact_form_submit`;
- a **mensagem do WhatsApp por página** — a primeira frase da conversa diz de qual página a pessoa
  veio ("Vi a página de integração de sistemas…").

E a checagem mensal: perguntar ao ChatGPT, Gemini e Perplexity "software house em Jundiaí" e anotar
se a Stone One aparece.
