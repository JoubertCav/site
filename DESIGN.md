# DESIGN.md — Direção B, "Revista"

Guia visual do site. Toda mudança de layout ou estilo segue este arquivo. Se algo não estiver previsto aqui, decida pelo princípio e atualize o arquivo.

## Princípio

Sóbrio e editorial, como uma revista de ideias impressa: tipografia faz o trabalho, fios organizam a página, cor quase não aparece. As referências vêm do impresso editorial, não de sites acadêmicos.

- A home é só uma apresentação breve. Works e Lecture Notes falam por si nas próprias páginas.
- Nada decorativo que não carregue informação.
- Preto no branco; o vermelhão marca, nunca preenche.

## Tipografia

Duas famílias, carregadas do Google Fonts com `display=swap`:

| Papel | Família | Uso |
|---|---|---|
| Texto e títulos | **Newsreader** (eixo óptico 6–72, pesos 400 e 500, itálico 400) | corpo, títulos, nome no cabeçalho |
| Rótulos | **Schibsted Grotesk** (pesos 500 e 600) | menu, rótulos, metadados, rodapé |

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Schibsted+Grotesk:wght@500;600&display=swap" rel="stylesheet">
```

Por quê: Newsreader foi desenhada para leitura longa em tela e tem corte óptico de manchete, então a mesma família serve para o nome em 6rem e para o parágrafo. Schibsted Grotesk vem de grupo de imprensa e dá aos rótulos a voz de jornal, sem ser a sans genérica de interface.

Fontes de fallback: `Georgia, serif` e `"Helvetica Neue", Arial, sans-serif`. `font-family` só aparece nas variáveis `--serif` e `--sans`; nunca escrito direto numa regra.

### Escala

| Token | Tamanho | Linha | Onde |
|---|---|---|---|
| `--fs-masthead` | `clamp(3rem, 8vw, 6.2rem)`, peso 500, tracking −0.025em | 0.95 | nome na home |
| `--fs-title` | `clamp(2.25rem, 5vw, 3.4rem)`, peso 500, tracking −0.02em | 1.05 | H1 das páginas internas |
| `--fs-standfirst` | `1.6rem` (celular `1.35rem`) | 1.38 | parágrafo de abertura |
| `--fs-h2` | `2rem`, peso 500, tracking −0.015em | 1.12 | títulos de seção |
| `--fs-h3` | `1.45rem`, peso 500, tracking −0.01em | 1.22 | títulos de trabalhos e livros |
| `--fs-body` | `1.15rem` | 1.55 | texto corrido |
| `--fs-label` | `0.74rem`, Schibsted 600, caixa alta, tracking 0.1em | 1.2 | menu, rótulos, rodapé |

Medida de leitura: o texto corrido nunca passa de ~66 caracteres (`max-width: 38rem` ou colunas 4–10 do grid). Títulos não terminam em ponto.

## Cor

| Token | Claro | Escuro | Contraste com o fundo |
|---|---|---|---|
| `--paper` | `#ffffff` | `#0f0f0f` | — |
| `--ink` (títulos, fio forte) | `#111111` | `#f2f2f0` | 18,9 / 17,1 |
| `--text` (corpo) | `#262626` | `#d9d9d6` | 15,1 / 13,6 |
| `--quiet` (metadados, rótulos) | `#5a5a5a` | `#a3a3a0` | 6,9 / 7,6 |
| `--hair` (fio fino) | `#dedede` | `#2e2e2e` | decorativo |
| `--mark` (vermelhão) | `#c0331b` | `#ff7a5c` | 5,6 / 7,5 |

Todas as cores de texto passam no AA (≥ 4,5:1). O vermelhão só aparece em: número de seção, sublinhado da página atual no menu, hover de link e anel de foco. Nunca em fundo, nunca em bloco de texto.

## Grid e espaçamento

- Página: `max-width: 72rem`, margem lateral `2rem` (celular `1.25rem`).
- Grid de 12 colunas, `column-gap: 2rem`:
  - colunas 1–3: rótulo da seção ou metadado;
  - colunas 4–10 (ou 4–11): conteúdo;
  - colunas 10–12: imagem quando houver (foto na home).
- Abaixo de 860px tudo vira uma coluna, com o rótulo acima do conteúdo.
- Escala de espaço: `0.5 · 1 · 1.5 · 2 · 3 · 4.5rem`. Seção: `1rem` acima (logo abaixo do fio) e `3rem` abaixo.

## Fios

| Fio | Onde |
|---|---|
| Duplo: `3px` + `1px` em `--ink`, com 5px de altura | abaixo do nome, no cabeçalho |
| `1px --ink` | topo de cada seção |
| `1px --hair` | entre itens de uma lista e abaixo do menu |
| `3px --ink` | topo do rodapé |

Sem sombras, sem bordas arredondadas, sem cards. Imagens com canto reto.

## Componentes

**Cabeçalho.** Na home, o nome em `--fs-masthead` é o próprio cabeçalho. Nas páginas internas, o nome vem em `--fs-h3` como link para a home, e o título da página assume o H1 em `--fs-title`. Em seguida, fio duplo e menu em rótulo. Página atual: cor `--ink` e sublinhado de 2px em `--mark` (sem animação). Os botões PT e Dark ficam à direita, como texto, sem borda.

**Abertura das páginas internas.** H1 na coluna 4, seguido de um standfirst opcional em `--fs-standfirst` e, se houver, um lema em itálico `--quiet` (ex.: *Libera sit scientia* nas notas de aula). Um rótulo curto pode ocupar as colunas 1–3 na altura do H1 (ex.: `Error 404`).

**Seção.** Fio de 1px no topo; à esquerda, número em `--mark` e nome em rótulo (`01 Research`). A numeração só entra quando a página tem mais de uma seção.

**Lista de trabalhos (Works).** Cada item: linha de metadados em rótulo (`Working paper · Under review · 2026`), título em `--fs-h3`, resumo em corpo, e links (PDF, código, dados) em rótulo sublinhado. Itens separados por fio fino. Sem tags em pílula: metadados vão em texto, separados por `·`. Item que ainda não existe não é publicado.

**Notas de aula (Lecture Notes).** Cada livro: capa de `11rem` à esquerda (celular `7rem`), à direita rótulo de status (`In progress`), título em `--fs-h3`, descrição e, quando houver, a lista de partes publicadas com links. A capa não tem sombra nem moldura.

**Contato.** Lista de linhas separadas por fio fino: rótulo à esquerda (`Email`, `Google Scholar`), valor à direita em corpo. Link sem destino não é publicado.

**Tabelas.** Cabeçalho em rótulo, fio `--ink` acima e abaixo do cabeçalho, fio fino entre linhas, números com `font-variant-numeric: tabular-nums` alinhados à direita.

**Foto.** Em preto e branco (`filter: grayscale(1) contrast(1.05)`), proporção 3:4, canto reto.

**Rodapé.** Fio de 3px; em rótulo: `© 2026 Joubert Cavalcante`, Email, Google Scholar, GitHub.

**Foco.** `outline: 2px solid var(--mark); outline-offset: 3px`, sem raio.

**Movimento.** Só transição de cor (`120ms`) em links. Nada se move, sobe ou desliza.

## Figuras e diagramas

Quando o site voltar a ter figuras: traço em `--ink` sobre `--paper`, um único elemento destacado em `--mark`, legendas e eixos em rótulo (Schibsted), sem fundo colorido nem gradiente. A mesma regra vale para claro e escuro, trocando só os tokens.

## Textos

- Títulos sem ponto final.
- Evitar listas de três por hábito ("X, Y e Z") e o contraste "em vez de / rather than" repetido.
- Sem travessão (—) como recurso de estilo.
- Escrever em primeira pessoa e com fatos concretos; nada de "Get in touch" e afins.
- Inglês é a fonte no HTML; o português fica em `assets/i18n.js` com a mesma chave `data-i18n`.

## Proibido

- Paleta creme, bordô, verde-sálvia; qualquer gradiente.
- Grade, textura ou padrão no fundo.
- Cabeçalho com blur ou transparência.
- Monograma em círculo.
- Sublinhado animado no menu e cards que sobem no hover.
- Texto "eyebrow" acima do título repetindo o menu.
- Pílulas: botões, tags e selos arredondados.
- Cards, sombras, `border-radius`.
- Rótulo lateral fixo (sticky) que repete o título.
- Selos "Coming soon" e itens de exemplo publicados.
- `font-family` escrito fora de `--serif` e `--sans`.

## Restrições técnicas

- HTML, CSS e JS puros, sem build. Estilos em `assets/styles.css`.
- Os links para `styles.css`, `theme.js` e `i18n.js` levam `?v=AAAAMMDD`. Ao mudar um desses arquivos, troque a data em todas as páginas; senão o navegador usa a cópia antiga em cache e o layout quebra.
- Manter `data-i18n` em todo texto traduzível e o funcionamento de `assets/i18n.js`.
- Modo escuro por `[data-theme="dark"]` (`assets/theme.js`), com os tokens da tabela de cor.
- Não mexer em metadados de SEO, JSON-LD, Google Analytics e verificações do Google.
