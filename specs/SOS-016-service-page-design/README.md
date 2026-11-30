# SOS-016 — Design das páginas de serviço

Status: IMPLEMENTADO 2026-10-13 · rev 2 após revisão do dono · **rev 3 2026-10-14, segunda olhada**

Spec escrita depois da implementação, de propósito: o dono pediu uma repensada visual de uma
página que ele acabara de ler, e a única forma honesta de propor direção visual era construí-la
para ele olhar. O registro abaixo é o que foi decidido e por quê.

## O problema

SOS-015 entregou duas páginas corretas: ordem de seções certa, 1.200+ palavras, schema válido,
vocabulário limpo. E um muro de texto. O dono:

> "Achei que ficou só texto. (…) não está nem um pouco convidativo. (…) Acho que para quem vai
> pegar para olhar, vai se cansar e não vai ler tudo. (…) a gente trabalha pra ter uma indexação
> boa e daí a pessoa vê, cai no site e sai porque o site é ruim."

Ele está certo, e o diagnóstico técnico é simples: `ServicePage` renderizava as oito seções de
R1.2 como `<h2>` + `<p>` numa coluna de 770px. Todas com a mesma forma, o mesmo peso e o mesmo
fundo. Sem hierarquia visual, o olho não tem onde parar e a página inteira lê como um bloco só.

**Indexar bem e converter zero é pior do que não indexar**, porque custa o mesmo e gasta a
credibilidade de quem clicou.

## O que mudou

A ordem de seções de SOS-015 R1.2 **não mudou** — ela é requisito. Mudou a forma de cada uma.

| seção               | antes                             | agora                                                         |
| ------------------- | --------------------------------- | ------------------------------------------------------------- |
| abertura            | parágrafo                         | **diagrama SVG** do problema → depois, inline, sem requisição |
| os sinais           | 5 parágrafos empilhados           | **grade de cartões numerados**, 2 colunas                     |
| a conta             | parágrafo com número fixo         | **calculadora interativa** com sliders                        |
| inclui / não inclui | duas listas, uma embaixo da outra | **duas colunas lado a lado**, ✓ e ✗                           |
| como corre          | 3 parágrafos                      | **timeline numerada**, a mesma linguagem do `Process` da home |
| prazo               | parágrafo                         | **barra de semanas** + o parágrafo com a ressalva             |
| CTA                 | caixa clara                       | **bloco em degradê na cor da marca**                          |
| ritmo               | tudo em `py-16` igual             | fundos **alternados** entre seções                            |

### A calculadora é a peça central

É o que substitui o caso de cliente que SOS-015 R0/PARTE 3 decidiu não inventar. O leitor mexe em
dois sliders com a realidade da empresa dele e vê o número sair. Isso é mais convincente que a
história de um cliente — é sobre ele, é verificável, não envelhece e nenhum concorrente consegue
copiar porque só funciona com argumento próprio.

- `/sistemas-sob-medida`: pessoas × horas/mês × 12 → horas/ano, e o equivalente em dias úteis
- `/integracao-de-sistemas`: lançamentos × (sistemas − 1) × 12, a 40s por redigitação

Os 40 segundos são o lado conservador e estão ditos na página, não escondidos.

### O que NÃO foi usado

- **Foto de banco de imagem.** Equipe sorrindo em escritório genérico contradiz uma página cujo
  argumento é que a Stone One fala de coisa concreta.
- **Ilustração como arquivo.** Os diagramas são SVG inline: herdam a cor da marca, funcionam no
  tema escuro, não custam requisição e não borram em tela retina.

## Defeitos achados olhando a página, que nenhum teste pegaria

Encontrados abrindo as duas páginas no navegador, não rodando `npm test`:

1. **Intro duplicada** — o `Breadcrumb` recebia `t("intro")` e o `ServicePage` renderizava o mesmo
   parágrafo logo abaixo. O breadcrumb passou a receber `metaDescription`.
2. **Número repetido nos passos** — o círculo mostrava "1" e o título dizia "1. Conversa e
   diagnóstico". O prefixo saiu das mensagens.
3. **✓ e ✗ viravam bolinhas sólidas** — o check era um subcaminho preenchido no mesmo sentido do
   círculo, então o `fill-rule` padrão fundia os dois. Virou traço sobre disco.
4. **Linhas do hub atravessando as caixas** — as caixas têm preenchimento a 10%, então a linha
   que começava no centro aparecia através delas. As linhas passaram a sair da quina.
5. **Coluna "não inclui" esticada** — o grid esticava o cartão mais curto. `items-start`.
6. **Espaço morto** — `py-16 md:py-20` em seções adjacentes somava 160px de nada. Virou `py-14
md:py-16`.

## Invariantes preservadas

- SOS-015 R1.2 (ordem das seções) · R1.3 (≥800 palavras — hoje 1.296 e 1.228) · **R1.4: nenhuma
  copy nova no componente**, tudo em `pt-BR.json`, incluindo rótulos de slider e legendas de SVG
- R2.3 — `/en/<slug>` continua 404 · R3 — schema `Service` + `FAQPage` intactos
- R5 — o teste de vocabulário cobre as chaves novas e segue verde
- 30 testes, `tsc`, `lint` e `build` limpos

## Pendente

- Revisão do dono nas duas páginas
- Conferir no celular de verdade (o layout colapsa por construção, mas não foi visto num aparelho)
- SOS-015 T11 (Search Console) segue com o dono

---

# Rev 2 — a revisão do dono

## "Não incluído" perde o peso de coluna

> "O que não está incluído eu não gostei tanto disso. (…) deixar o que está incluído com
> destaque, o que está não incluído escondido (…) para mim não faz tanto sentido isso."

Eu tinha defendido a lista de exclusões como argumento de confiança — e ela continua sendo, mas
isso justifica **publicar**, não dar a ela a mesma forma e o mesmo peso da lista boa. Numa página
de serviço as duas não são igualmente interessantes, e duas colunas gêmeas faziam metade da página
ler como disclaimer.

O conteúdo fica, a forma muda: "o que inclui" ocupa a largura inteira em duas colunas de itens, e
"o que não está incluído" vira um `<details>` fechado no rodapé da seção.

`<details>` nativo, e não um toggle em React, por três motivos: nenhum JS de cliente, comportamento
de teclado e leitor de tela de graça, e **o texto continua no DOM** — ou seja, continua indexado e
continua lá para quem procurar, que era a razão de publicá-lo (SOS-015 R0, PARTE 1). Verificado no
ar: o HTML servido contém as exclusões com o bloco fechado.

## Prazo vira jornada, não medição

> "Acho que dá pra pensar de uma forma também mais visual. Tipo (…) um ovo, e daí nas quatro
> semanas seu pintinho."

A barra de semanas era exata e não dizia nada sobre **o que você recebe**. Virou uma jornada de
três estágios com ícone, e a analogia do dono virou a do crescimento:

|           | `/sistemas-sob-medida`         | `/integracao-de-sistemas`                    |
| --------- | ------------------------------ | -------------------------------------------- |
| estágio 1 | 🌱 A semente — semana 0        | 🔍 Olhar antes de ligar — semana 0           |
| estágio 2 | 🌿 **O broto — semanas 4 a 6** | 🔗 **O primeiro fluxo no ar — 2 a 4, ou 6+** |
| estágio 3 | 🌳 A planta — daí em diante    | 〰️ As ondas seguintes                        |

O estágio 2 é o destacado: é o que o visitante veio procurar. E a metáfora carrega a ressalva do
dono de graça — **broto nenhum nasce em data marcada**, que é exatamente o que ele pediu que a
página dissesse sobre prazo de projeto sob medida. A chave `timeframe` saiu: a analogia diz o mesmo
melhor.

Na integração, a analogia explica a diferença entre os dois patamares em vez de só informá-la:
_"a diferença entre ligar numa tomada que já existe e ter que abrir a parede para passar o cano."_

## Os dois detalhes

- **Hub colado nas caixas** (diagrama de integração): o círculo central invadia as caixas. O grupo
  da direita ganhou área — caixas de 96×54 em `translate(360, 24)`, hub em (130, 90).
- **"Como o trabalho corre"**: três parágrafos numerados liam como três parágrafos, não como
  sequência. Viraram cartões com o número sobre a borda superior e um chevron entre eles — que no
  celular gira 90° e aponta para baixo, a direção que o olho realmente percorre lá.

## Ícones refeitos olhando a tela

Nenhum teste pegaria: a **árvore** eram três círculos sobrepostos que a 32px fundiam numa nuvem
(virou uma copa só sobre o tronco) e o **plugue** eram dois retângulos arredondados que liam como
um halter (virou elo de corrente).

## Estado

1.538 e 1.465 palavras renderizadas, 30 testes, `tsc`, lint e build limpos, `/en/<slug>` ainda 404.
Layout no celular conferido no navegador: calculadora e jornada empilham corretamente.

---

# Rev 3 — segunda olhada do dono (2026-10-14)

O dono mandou o print do diagrama de integração: **"Integração" não cabia dentro do círculo** e o
rótulo "Conectado" estava torto — colado na caixa de cima e deslocado 22px em relação à grade que
ele encabeça. Os dois eram geometria: hub de 25px de raio para uma palavra de 56px, e o rótulo
posicionado por um número que não acompanhou a grade quando ela mudou na rev 2.

Aproveitou-se a passada para olhar as duas páginas de novo, inteiras, nos três estados (escuro,
claro, celular). O que mudou:

| onde                    | problema visto                                                                 | o que foi feito                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| diagrama (ambos)        | um SVG só de 640px; no celular cada lado cabia num terço da tela e ficava ilegível | **dois painéis + seta, por flexbox**: lado a lado no desktop, empilhados no celular com a seta virada para baixo |
| diagrama (integração)   | hub pequeno, rótulo torto                                                      | grade espaçada para um hub de 72px; rótulos alinhados à grade; o lado "ilhas" usa a mesma grade, com o meio vazio de propósito |
| sinais                  | cinco cartões em duas colunas deixavam um buraco ao lado do quinto             | o cartão ímpar ocupa a linha inteira, com título e texto lado a lado                                   |
| FAQ                     | o `FaqSection` trazia seção, container e medida próprios para dentro da página: 150px de buraco sob o título e os cartões 115px à direita dele | prop `embedded`: sem padding e sem container quando a página já tem os seus; título e lista na mesma borda esquerda das outras seções |
| "Como o trabalho corre" | o número sobre a borda do cartão encostava no título da seção                  | `pt-5` na grade                                                                                        |
| jornada                 | a semente era um ponto de 10px; a árvore, um pirulito                          | semente que preenche o selo; árvore em silhueta de conífera; folhas do broto mais largas               |
| subtítulo do hero       | era a `metaDescription`, terminando em "Stone One, Jundiaí-SP." — lia como meta tag | chave nova `lead`, uma frase para gente; a meta continua só no `<head>`                                |
| integração, prazo       | "As ondas seguintes" era título do passo 3 **e** do estágio 3, com a mesma frase nos dois | estágio 3 virou "Uma integração por vez", com texto próprio                                            |
| mensagens               | a chave `timeframe` que a rev 2 disse ter saído ainda estava no arquivo, sem uso | removida das duas páginas                                                                              |
| link para integração    | tinha a mesma borda à esquerda da analogia logo acima — o dono viu "uma nota embaixo da outra" | virou cartão de link, com a cara dos outros cartões; o cartão inteiro é o link, com seta à direita |

**Descoberto no caminho:** a porta 3400 roda `next start`, não `next dev` — mudança nenhuma aparece
sem `npm run build` e reiniciar. Foi o que fez a primeira conferência parecer que nada tinha mudado.

Invariantes: 1.464 e 1.538 palavras renderizadas, 30 testes, `tsc`, lint e build limpos,
`/en/<slug>` segue 404. Celular conferido num iframe de 390px dentro do navegador, não num aparelho.

Fica para o dono: as seções "Como o trabalho corre" e "Prazo" contam a mesma sequência duas vezes
(diagnóstico → primeira entrega → o que vem depois). R1.2 pede as duas, mas uma leitura do dono
decide se vale fundir ou diferenciar mais o texto.
