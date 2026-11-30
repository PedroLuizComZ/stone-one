# SOS-015 — R0 content inputs

Status: **COMPLETO 2026-10-13** — PARTE 1 decidida com o dono. T10 liberado.

T10 (os textos de 800 palavras) depende disto. O dono não tinha o material e pediu ajuda, então
este documento é um rascunho para corrigir, não um fato.

**Duas coisas ficaram decididas na conversa de 13/10 e mudam o texto inteiro:**

1. **Nenhuma frase veio de cliente de verdade.** Todas foram escritas pelo dono para os posts.
   Continuam valendo — são observação de quem faz o trabalho — mas **não podem aparecer na página
   como depoimento, aspas de cliente ou "nossos clientes dizem"**. Entram como descrição da
   situação, em terceira pessoa.
2. **Não existe caso de cliente para contar, e não vamos inventar um.** Caso fabricado publicado
   como real é propaganda enganosa (CDC art. 37) com a marca da Stone One em cima, e desmonta na
   primeira pergunta "qual cliente foi?". A saída está na PARTE 3 e é melhor que o caso falso.

---

# PARTE 1 — RESOLVIDA ✅ (decidida com o dono em 13/10)

## 1.1 — Prazo de "sistemas sob medida" — **opção B**

> **"Primeira entrega para ver funcionando em 4 a 6 semanas."**
>
> Com a ressalva que o dono pediu, e que vale como frase na página:
> _"É estimativa. Sob medida muda de escopo no meio do caminho — quando muda, a conta é refeita
> junto com você, antes de virar prazo novo."_

A ressalva não é um "porém" de advogado: é o argumento. Quem já contratou software sabe que o
prazo escorrega, e quem **diz isso antes** parece mais confiável que quem jura que não escorrega.

## 1.2 — Prazo de "integração de sistemas" — **opção A, dois patamares**

> **"Dois sistemas com API documentada: 2 a 4 semanas. ERP legado sem API nativa: a partir de 6, e
> o diagnóstico vem antes do prazo."**

É o único lugar das duas páginas onde a Stone One mostra que conhece a diferença. Quase todo
concorrente promete prazo igual para os dois casos, o que já entrega que não fez o segundo.

## 1.3 — O que **não** inclui — decidido por mim

O dono não tinha opinião formada e pediu que eu decidisse. Critério usado, que vale para quem
mexer nisso depois:

**Excluir é a direção segura.** Se a página diz que algo não entra e na prática entra, perde-se um
argumento de venda. Se diz que entra e não entra, é promessa quebrada no meio do projeto. Na
dúvida, exclui.

**E uma regra editorial:** a lista do "não inclui" só diz o que fica de fora. Se uma linha dá a
entender que outra coisa **está** inclusa, essa coisa muda para a lista do "inclui", onde é olhada
como promessa e não entra de contrabando. Foi por isso que "suporte 24×7 — o padrão é horário
comercial" virou só "suporte 24×7".

**Sistemas sob medida — não inclui**

- Migração de dados de sistema legado sem documentação — orçada à parte
- Compra e gestão de licença de terceiro (ERP, gateway de pagamento, hospedagem)
- Suporte 24×7 ou plantão fora do horário comercial
- Treinamento presencial da equipe
- Manutenção evolutiva depois da estabilização — contrato separado

**Integração de sistemas — não inclui**

- Licença de plataforma de integração, quando o caso pedir uma
- Reescrita do sistema legado — a integração trabalha com o que existe
- Suporte ao fornecedor do outro lado da API
- Garantia sobre API de terceiro que muda sem aviso

> **Única coisa que vale um olhar depois:** se a Stone One **treina a equipe remoto** e trata isso
> como incluso, é um argumento bom e deveria subir para a lista do "inclui". Não bloqueia o texto —
> dá para acrescentar uma linha depois.

## 1.4 — O que **inclui** — confirmado

**Sistemas sob medida:** levantamento do processo **com quem opera, não só com quem contrata** ·
desenho e validação do fluxo antes de escrever código · desenvolvimento em ciclos curtos com
entrega para ver funcionando · testes automatizados no que sustenta a regra do negócio ·
implantação acompanhada e correção do que aparecer no uso real.

**Integração:** mapa de quais sistemas existem e **qual é a fonte da verdade de cada dado** ·
integração ponta a ponta de **um** fluxo que dói antes de ligar tudo · padronização do dado que
atravessa os sistemas · monitoramento — a integração avisa quando falha, em vez de falhar calada ·
registro do que passou, para auditar depois.

---

# PARTE 2 — O que já está resolvido

## 2.1 — De onde veio cada coisa

| procedência       | o que é                                                        | como pode ser usado                                 |
| ----------------- | -------------------------------------------------------------- | --------------------------------------------------- |
| **🟢 do dono**    | frases que ele escreveu e publicou no Instagram pela Stone One | livre — é a voz dele. **Não como aspas de cliente** |
| **🟡 do mercado** | estrutura e perguntas que páginas de serviço parecidas usam    | padrão de formato, não fato sobre a Stone One       |
| **🔴 falta**      | PARTE 1                                                        | não publicar sem confirmação                        |

## 2.2 — Para que palavra cada página existe

O dono pediu visibilidade de marca, não lead para o mês que vem. Em vez de disputar
`desenvolvimento de software` — onde a Stone One não ganha de ninguém — as páginas miram busca de
cauda longa e local.

### `/sistemas-sob-medida`

| intenção  | termo                                                                           | por que                                                                    |
| --------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| principal | sistema sob medida para empresa                                                 | o que a página é                                                           |
| decisão   | vale a pena desenvolver um sistema próprio · sistema próprio ou software pronto | quem busca isso está decidindo, não pesquisando                            |
| dor       | trocar planilha por sistema · planilha virou gargalo                            | o dono já escreveu, post 16                                                |
| local     | software house em Jundiaí · desenvolvimento de sistemas Jundiaí                 | menor concorrência, maior intenção; o `areaServed` do T7 já aponta para lá |

### `/integracao-de-sistemas`

| intenção  | termo                                                          | por que                                                                      |
| --------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| principal | integração de sistemas via API                                 | o que a página é                                                             |
| dor       | sistemas que não conversam · digitar o mesmo dado duas vezes   | do dono, posts 06 e 16                                                       |
| técnica   | integrar ERP com e-commerce · integração de ERP legado sem API | quem busca isso tem orçamento                                                |
| hype      | integração antes de IA · meu ERP não fala com a IA             | do dono, post 14 — e **nenhuma página de integração do mercado está usando** |

A última linha é a aposta: quem procura IA e descobre que precisa de encanamento cai na Stone One.

## 2.3 — A situação, descrita (não como aspas de cliente)

Todas saem de posts já publicados. Na página entram em terceira pessoa — "acontece", "costuma
ser" — nunca "nossos clientes dizem".

**Sistemas sob medida**

1. **A planilha vira gargalo** — versões conflitantes, retrabalho, erro manual. (post 04)
2. **Tudo depende de uma pessoa** — "se ela tira férias, o fechamento para. Isso não é
   conhecimento, é dependência." (posts 04 e 16)
3. **A empresa cresce e o sistema fica pequeno** — "se cada ajuste leva meses e dói, o problema
   não é o pedido. É a fundação." (post 06)
4. **Crescer vira sinônimo de contratar** — o custo cresce junto com a receita. (post 04)
5. **O software pronto não se adapta** — "se a sua operação precisa se contorcer para caber na
   ferramenta, a ferramenta está no lugar errado." (post 04)

**Integração**

1. **Os sistemas não conversam** — "digitar o mesmo dado em dois lugares é trabalho dobrado e erro
   garantido em algum momento." (post 06)
2. **Alguém digita duas vezes todo mês** — "retrabalho não é falta de esforço. É processo
   faltando." (post 16)
3. **Existem três versões do mesmo arquivo** — "quando ninguém sabe qual é a boa, o dado já parou
   de valer." (post 16)
4. **A IA não tem acesso aos dados** — "sem ligação, ela adivinha. E adivinhar não decide nada."
   (post 14)
5. **O chatbot virou URA com outro nome** — "se o bot não lê pedido, estoque e histórico, ele só
   reformula o FAQ." (post 13)

## 2.4 — As perguntas do FAQ

Seis por página, no componente do T6. 🟡 — formato de mercado, resposta é da Stone One.

**Sistemas sob medida**

1. Quanto custa um sistema sob medida? _(não fugir: dizer de que depende e o que faz subir)_
2. Vale mais a pena comprar um sistema pronto? _("às vezes sim" vende mais que "não")_
3. Quanto tempo até eu ver alguma coisa funcionando?
4. O sistema é meu? Quem fica com o código? _(não apareceu em nenhum concorrente — e todo dono de
   empresa pensa nisso)_
5. E se a minha equipe não souber usar?
6. Dá para começar pequeno, por um processo só?

**Integração**

1. Preciso trocar meu ERP para integrar? _(a resposta é não, e é o que mais trava venda)_
2. Dá para integrar um sistema antigo que não tem API?
3. Quanto custa integrar dois sistemas?
4. O que acontece quando a integração falha?
5. Integração tem fim ou é para sempre?
6. Preciso integrar antes de usar IA? _(a pergunta do momento, e a Stone One já tem resposta)_

---

# PARTE 3 — O lugar do caso de cliente

Não existe caso para contar e não vamos inventar um. O que entra no lugar é melhor: em vez de
contar a história de uma empresa que não existe, **a página faz o leitor fazer a conta dele.**

A ideia é do próprio post 05 — _"Quanto custa não automatizar? Vamos fazer essa conta juntos."_

### Como fica em `/sistemas-sob-medida`

> **Faça a conta da sua operação.**
> Duas pessoas, seis horas por mês cada uma, consolidando planilha para fechar o mês. São 144
> horas por ano em trabalho que não decide nada. Some o retrabalho de quando a fórmula quebra em
> março e alguém descobre em dezembro.
> Esse número é o seu orçamento de verdade. Não o nosso.

### Como fica em `/integracao-de-sistemas`

> **Quantas vezes o mesmo dado é digitado na sua empresa?**
> Conte os sistemas que precisam saber que um pedido entrou. Se forem três e só um é alimentado
> automaticamente, alguém digita duas vezes — todo dia, para sempre, até errar.

Por que funciona melhor que um caso inventado:

- é concreto e tem número, que é o que faltava
- é sobre o leitor, não sobre um terceiro — converte mais
- não depende de cliente nenhum e não envelhece
- é verificável: a conta é a conta
- nenhum concorrente consegue copiar, porque só funciona com argumento próprio

**Quando houver um caso real**, com autorização do cliente e número conferido, ele substitui este
bloco. Até lá, fica anotado como a lacuna mais valiosa das duas páginas.

---

## Em uma linha

Nada pendente. O dono escolheu os dois prazos, delegou o "não inclui" e aprovou a conta do leitor
no lugar do caso de cliente. T10 escreve as duas páginas a partir daqui.
