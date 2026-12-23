# Sobre o Projeto - Me

## Índice

- [Visão geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Estrutura](#estrutura)
- [Convenções do frontend](#convenções-do-frontend)
- [Tema visual](#tema-visual)
- [Cabeçalho e rodapé](#cabeçalho-e-rodapé)
- [Página inicial](#página-inicial)
- [Listas de Posts e Shower thought](#listas-de-posts-e-shower-thought)
- [Página de cada registro](#página-de-cada-registro)
- [About me](#about-me)
- [Página não encontrada](#página-não-encontrada)
- [Registros em Markdown](#registros-em-markdown)
- [Rotas](#rotas)
- [Publicação](#publicação)
- [Páginas geradas no build](#páginas-geradas-no-build)
- [Execução local](#execução-local)
- [Validação](#validação)
- [Testes](#testes)

## Visão geral

Me é o site pessoal de Luis Fernando Rodrigues Bueno, com duas seções: **Posts** (textos sobre o que ele está desenvolvendo e aprendendo) e **Shower thought** (ideias, anotações e reflexões curtas). Cada post ou shower thought é um registro, escrito num arquivo Markdown.

O site é só frontend, sem backend nem conta, e todas as páginas são públicas. Não usa imagens próprias, e a fonte (Inter Tight) vem do próprio site. O visual segue a tela de Ajuda do Divulga (https://divulga-tupa.vercel.app/suporte/ajuda): fundo branco, texto quase preto, blocos de cor saturada, títulos enormes, cartões com ícones e um sumário fixo ao lado das listas.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `react-markdown` com `remark-gfm` para o texto dos registros
- `rehype-highlight` e `highlight.js` para o destaque de código, no estilo monokai
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel
- Vitest 5, com Testing Library e jsdom para as telas
- `@fontsource-variable/inter-tight` para a fonte do site
- `lucide-react` para os ícones
- CSS separado por tela e componente, com o reset do Eric Meyer (v2.0) em `estilos/reset.css` e as variáveis de tema em `estilos/global.css`
- Vercel para a publicação

## Estrutura

```text
Me/
├── .github/workflows/          a validação automática no GitHub
├── docs/                       sobre o projeto e ideias
├── frontend/
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── inicio/         a busca, os cartões e as seções da página inicial
│   │   │   ├── registros/      as seções, a leitura dos arquivos, os registros publicados, a flecha de volta, a lista, a seção da página inicial, a lista por ano, o título de cada parte, a data, o texto em Markdown e o anterior e o próximo
│   │   │   ├── sobreMim/       os textos da página About me
│   │   │   ├── naoEncontrada/  o aviso da página não encontrada
│   │   │   └── compartilhado/  layout, barra de progresso da leitura, cabeçalho, tema claro ou escuro e o botão dele, título animado das páginas, menu, rodapé, perfis e logos das redes, busca, sumário e a seção que está na tela, pular para o conteúdo, abertura das páginas, dados e endereço do site, datas, plural, descrição e link canônico de cada página e rolagem ao trocar de página
│   │   ├── conteudo/           os registros: posts/ e shower-thought/, um arquivo Markdown cada
│   │   ├── estilos/            reset, tema e regras globais
│   │   ├── telas/              inicio, secao, registro, sobreMim e naoEncontrada
│   │   ├── App.tsx             rotas do site
│   │   ├── configuracaoTestes.ts
│   │   ├── entradaServidor.tsx o desenho de cada tela em HTML, no build
│   │   ├── main.tsx            fonte, reset, CSS global e o App, assumindo a página gerada
│   │   ├── paginas.ts          as páginas geradas no build, o sitemap.xml, o robots.txt e o llms.txt
│   │   └── rotas.ts            caminhos das rotas
│   ├── public/                 copiado como está para o site: o tema.js (o tema escuro antes de a página aparecer)
│   ├── eslint.config.js
│   ├── gerarPaginas.mjs        grava as páginas geradas em dist, depois do build
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json
│   └── vite.config.js          o endereço do site, a porta e os testes
├── scripts/                    o acerto do computador e o npm run dev
├── .gitattributes
├── .gitignore
├── LICENSE
├── README.md
└── package.json
```

## Convenções do frontend

- Tudo em português: pastas, arquivos, componentes, funções, variáveis, classes do CSS e comentários.
- Cada tela fica em `src/telas/<tela>/index.tsx` e só compõe componentes.
- Estado, efeitos, regras, formatadores e dados ficam em hooks e módulos em `src/componentes/<área>/<nome>/` (`index.tsx` ou `index.ts`, `styles.css` quando tem visual). O que é usado por mais de uma área vai para `componentes/compartilhado`.
- Os textos fixos ficam como dados tipados em TypeScript, nos módulos `*Dados` de cada área. Os registros ficam em Markdown, em `src/conteudo`.
- Os caminhos das rotas ficam em `src/rotas.ts`; as seções, em `registros/secoesDados`, que também montam o menu e as rotas.
- Os testes ficam ao lado do código: `index.test.ts` para funções puras (rodam no Node) e `index.test.tsx` para telas e componentes (pedem o jsdom no topo do arquivo). `describe`, `it` e `expect` são globais.
- O título da aba é sempre `Luis Fernando Rodrigues Bueno` (`index.html`), em todas as páginas. O `useDadosPagina` troca, a cada página, só a descrição para buscadores e o link canônico.
- Tudo o que uma tela desenha precisa sair igual no build e no navegador (ver [Páginas geradas no build](#páginas-geradas-no-build)): o que depende do navegador (rolagem, tamanho da janela, armazenamento) fica em efeitos, que rodam só depois de o React assumir a página.
- O `main.tsx` importa a fonte, depois o `estilos/reset.css`, que zera os estilos padrão do navegador (margens, espaçamentos, bordas, marcadores das listas, aspas das citações e o tamanho e o peso das fontes), e depois o `estilos/global.css`, os dois antes do `App`, para o CSS de cada componente poder sobrescrevê-los.

## Tema visual

O visual da tela de Ajuda do Divulga, claro ou escuro. O conteúdo ocupa até 1200px, centralizado, com margens de 16px a 40px conforme a largura da tela (`.conteudo`). Fora da página inicial, tudo fica numa coluna de 800px no meio da página (`.conteudo--coluna`), com o título e o texto alinhados à esquerda dentro dela. As cores e as medidas ficam nas variáveis de `estilos/global.css`:

| Variável | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-background` | `#ffffff` | `#0f0f0f` | fundo |
| `--color-surface-subtle` | `#f4f4f1` | `#1a1a19` | fundo ao passar o mouse, código em linha |
| `--color-text` | `#111111` | `#f7f7f2` | texto e títulos |
| `--color-text-muted` | `#5a5a5a` | `#b0b0aa` | descrições, resumos, datas, sumário |
| `--color-border` | `#e4e4e0` | `#2c2c2a` | linhas das listas, cartões, topo |
| `--color-inverse` | `#111111` | `#f7f7f2` | item atual do menu, botões preenchidos, barra de progresso |
| `--color-focus` | `#5b3df5` | `#b9a8ff` | contorno de foco e links dentro do texto |
| `--color-lima`, `--color-ceu`, `--color-lilas` | `#d6f45b`, `#94d4ff`, `#c8b5ff` | os mesmos | Posts, Shower thought e About me (cartões e ícones), com o ícone sempre escuro (`--color-sobre-bloco`) |

O tema escuro é o do Divulga (`:root.tema-escuro`, que troca só as cores de base). Sem escolha, o site segue o sistema, também quando ele muda com a página aberta. O botão redondo do topo, ao lado do GitHub, liga e desliga o modo escuro (`compartilhado/botaoTema`, com a lua no claro e o sol no escuro, `aria-pressed` ligado no escuro), com um esmaecer curto onde o navegador sabe fazer (View Transitions) e o sistema não pede menos movimento. A escolha fica guardada no navegador (`localStorage`, chave `tema`) e chega às outras guias abertas (`compartilhado/temaDoSite`). Para a página não piscar clara, o `frontend/public/tema.js` põe a classe no `<html>` no `<head>`, antes de desenhar: fica num arquivo à parte porque a política de conteúdo não deixa script dentro do HTML. A classe e a chave estão nos dois arquivos; ao mudar uma, mude a outra. A página gerada no build sai no claro, e o React passa para o tema de verdade depois de assumi-la.

A fonte é a Inter Tight variável, do próprio site; só o código usa a fonte monoespaçada do sistema. Os títulos das páginas são enormes (até 6,5rem, peso 800, letras juntas), com a descrição em cinza abaixo (`compartilhado/cabecalhoPagina`). Ao passar o mouse no título, as letras rolam para cima, do meio para as pontas, e uma cópia de cada uma sobe de baixo para o lugar, como no animated-menu-text do Morphin (`compartilhado/tituloAnimado`, nas listas de Posts e de Shower thought, em About me e na página não encontrada; a página inicial tem a animação própria, e o título de cada post ou shower thought fica parado). O atraso entre uma letra e a seguinte é de 35ms, até 500ms no total nos títulos longos. Cada palavra fica recortada na altura da própria linha só enquanto as letras andam, para um título de várias linhas não misturar uma linha com a outra e, parado, não cortar os acentos e as pernas do g e do p. O leitor de tela e os buscadores recebem o título inteiro, escondido da tela, e as letras ficam escondidas deles. Só com mouse e sem o sistema pedir menos movimento. Os ícones vêm do Lucide e, em cada seção, ficam num quadrado da cor dela, inclinado nos cartões e no sumário. Os botões são pílulas (`.botao`); nos que têm seta (`.botao--seta`), o texto desliza e a seta aparece ao passar o mouse.

No texto dos registros (`registros/textoRegistro`), os subtítulos, os negritos, os itálicos, os marcadores das listas e o espaço entre os parágrafos, que o reset tira, voltam pelo CSS dele. Os blocos de código ficam no estilo monokai, com as cores de cada linguagem.

O navegador não mostra a barra de rolagem. Na página de cada post e de cada shower thought, uma faixa fina preta, fixa no topo da janela, cresce conforme a página desce e mostra quanto falta da leitura. A página continua rolando pela roda do mouse, pelo toque e pelo teclado.

Nenhum link é sublinhado. A única exceção é o menu do topo, onde uma barra fina na cor do texto sobe por baixo do item ao passar o mouse. No texto dos registros, o link fica roxo (`--color-focus`) e em negrito; nas listas e nos menus, o destaque aparece ao passar o mouse. Os que levam para fora do site abrem em outra guia (`compartilhado/linkExterno`); os que levam a outra página do site abrem na mesma. O foco pelo teclado ganha um contorno roxo. O primeiro link da página, `Pular para o conteúdo`, só aparece com o foco do teclado e leva ao `main`.

Com o sistema pedindo menos movimento (`prefers-reduced-motion`), os botões, os cartões e as setas ficam parados, e a rolagem até as partes da página é direta.

## Cabeçalho e rodapé

O cabeçalho, em todas as páginas, fica fixo no topo ao rolar, com o fundo translúcido. À esquerda, o nome `LUIS FERNANDO` em caixa alta, pequeno e espaçado (link para o início); no centro, o menu `POSTS`, `SHOWER THOUGHT` e `ABOUT ME`, com a seção atual em negrito (`aria-current="page"`), também em cada registro dela, e, ao passar o mouse ou com o foco do teclado, um sublinhado de 2px na cor do texto que sobe por baixo do item. Cada item guarda desde o começo a largura do nome em negrito (uma cópia invisível, `data-texto`), para o menu não pular quando a seção aberta muda; à direita, o Instagram e o GitHub e o botão do modo escuro, três botões redondos e iguais, com contorno fino. Os das redes mostram só a logo (`compartilhado/redesDados`, logos do Simple Icons): no tema claro, o Instagram todo branco, com a logo preta, e o GitHub todo preto, com a logo branca e a borda branca (sem ela, o preto iria até a borda e ele pareceria maior que o Instagram), que clareia um pouco no hover em vez de escurecer a borda; no escuro, os dois com o fundo da página e a logo num círculo claro. Ao passar o mouse ou com o foco do teclado, eles abrem para a esquerda, como o Minha Conta do Divulga: a borda escurece e aparecem o nome da rede e a seta de link para fora (`Instagram ↗`). O nome fica na página mesmo fechado, como nome do link para o leitor de tela. No celular e no tablet (até 900px), o menu desce para uma segunda linha e, abaixo de 520px, os botões das redes não abrem.

O rodapé segue o do Morphin (https://morphin.dev), nas cores do site. Em cima, uma linha com a borda: `© <ano atual> Luis Fernando Rodrigues Bueno` à esquerda e, à direita, as páginas do menu (`Explore o blog`, para o leitor de tela) e o Instagram e o GitHub, cada um com a logo e o nome. No celular, uma coisa embaixo da outra. Embaixo, o nome `LUIS FERNANDO` enorme, em caixa alta e peso 900, de ponta a ponta da janela e cortado na borda de baixo (o tamanho acompanha a largura; ao mudar o nome, refaça a medida do `rodape/styles.css`). Enquanto o rodapé entra na tela, o nome começa maior e com as letras abertas em leque, giradas para fora e mais baixas quanto mais longe do meio, e se alinha até o fim da página. A animação acompanha a rolagem só com CSS (`animation-timeline`); no navegador sem esse recurso, ou com o sistema pedindo menos movimento, o nome já aparece alinhado.

## Página inicial

O título `Olá! Eu sou`, com `Luis Fernando` na linha de baixo, maior, de modo que o `!` fica bem em cima do `i` de Luis. Os dois dividem o mesmo ponto, que sobe e desce entre o `!` e o `i` sem parar e muda de forma o tempo todo, passando por círculo, triângulo, quadrado, losango, hexágono e estrela (`clip-path`), sem mudar de tamanho; o triângulo e a estrela, que ocupam menos área, são 1,2 vez maiores que as outras, para parecerem do mesmo tamanho: a forma e o giro são animações independentes, com durações que não se encaixam, e a forma quase nunca se repete, nem no alto nem embaixo (`telas/inicio/styles.css`, com as medidas da Inter Tight 800; ao mudar a fonte, o peso ou o texto, refaça-as). Com o sistema pedindo menos movimento, fica o texto comum, com os dois pontos. O nome cabe na largura da tela, também no celular. Depois (`inicio/centralInicio`):

- A busca, `Busque um post ou uma ideia`, que filtra os registros enquanto se digita, pelo título, pelo resumo e pelo texto, sem diferença de acentos e de maiúsculas, com todas as palavras em qualquer ordem (`inicio/useBuscaRegistros`). O resultado é anunciado ao leitor de tela (`3 resultados para “site”`); sem nada, `Nenhum resultado`, uma sugestão e o `Limpar a busca`.
- Os cartões: `Posts` (`4 posts`) e `Shower thought` (`5 ideias`), que levam à seção deles mais abaixo, e `About me` (`Quem sou eu`), que leva à página.
- O sumário fixo à esquerda (`Nesta página`, só a partir de 901px; ao passar o mouse, o item escurece e desliza um pouco para a direita, como no sumário dos Termos do Divulga; a seção que está na tela fica em negrito e acompanha a rolagem, com `compartilhado/useSecaoAtual`) e, à direita, uma seção para Posts e outra para Shower thought, com o título e o ícone, os 5 registros mais recentes e o `Ver todos os posts` ou `Ver todas as ideias`; sem nada publicado, `Em breve.`. Na busca, cada seção mostra todos os achados, sem esse link, e some quando não acha nada.

Cada registro é uma linha da lista, com o título, o resumo e a data curta (`15 dez. 2026`; no celular, embaixo do resumo), separada por linhas finas. Cada um, post ou shower thought, é um link, com a seta, para a página dele.

## Listas de Posts e Shower thought

O título e a descrição. Embaixo, os registros agrupados por ano, sem sumário, do mais recente para o mais antigo, cada ano com o ícone da seção e as linhas como na página inicial. Sem nada publicado: `Nenhum registro publicado ainda.`.

## Página de cada registro

No topo, a barra de progresso da leitura, a flecha de volta para a lista da seção (`← Posts` ou `← Shower thought`), o título, o resumo e a data por extenso (`15 de dezembro de 2026`). Depois, o texto, sem sumário (os `#` e `##` do texto viram `h2`). No fim, dois cartões: o anterior (o mais antigo) à esquerda e o seguinte (o mais novo) à direita, na mesma seção e por data; o lado sem vizinho fica vazio e, sem nenhum dos dois, essa parte não aparece. Um endereço sem arquivo abre a página não encontrada.

O JavaScript desta página fica num arquivo à parte, porque o Markdown e o destaque de código são a maior parte do JavaScript do site: as outras páginas não baixam o destaque de código, e a página gerada de cada registro já pede a tela, com o CSS dela, junto com o resto do site.

## About me

O título `About me` e a apresentação em português, com a primeira frase em destaque (`sobreMim/sobreMimDados`).

## Página não encontrada

`Página não encontrada`, `O endereço pode ter mudado ou não existir mais.` e o botão `Voltar para o início`.

## Registros em Markdown

Cada registro é um arquivo em `frontend/src/conteudo/posts/` ou `frontend/src/conteudo/shower-thought/`. O nome do arquivo, sem o `.md`, é o fim do endereço (`posts/primeira-trilha.md` abre em `/posts/primeira-trilha`) e só pode ter letras minúsculas sem acento, números e hifens.

O arquivo começa pelo topo, entre duas linhas com `---`, e depois vem o texto:

```markdown
---
titulo: Primeira trilha
data: 2026-12-15
resumo: Um dia na serra.
---

O texto, em Markdown.

## Um subtítulo
```

- `titulo`, `data` (no formato `AAAA-MM-DD`) e `resumo` são obrigatórios; um valor com `:` vai entre aspas.
- Um registro com data futura só aparece a partir do dia dele, em São Paulo.
- O texto aceita o Markdown comum e mais tabelas, listas de tarefas e links soltos. O título já é o `h1` da página, então um `#` no texto vira `h2`. O código entre três crases, com a linguagem (` ```js `), sai colorido. HTML escrito no meio do texto aparece como texto.
- Imagens ficam em `frontend/public/` e entram pelo caminho a partir da raiz (ex.: `/imagens/posts/primeira-trilha/foto.jpg`); a política de conteúdo do site não carrega imagens de outros endereços.

O módulo `registros/lerRegistro` confere cada arquivo; um arquivo fora do formato faz os testes e o build falharem com o caminho dele e o que falta (o `npm run build` roda antes o `conferir-registros`, o teste que lê todos os arquivos). O `registros/registrosDados` lê as pastas (`import.meta.glob`).

## Rotas

| Rota | Tela |
|---|---|
| `/` | Página inicial |
| `/posts` | Lista de Posts |
| `/posts/<arquivo>` | Cada post |
| `/shower-thought` | Lista de Shower thought |
| `/shower-thought/<arquivo>` | Cada shower thought |
| `/about-me` | About me |
| qualquer outra | Página não encontrada |

Todas as páginas usam o mesmo layout (`compartilhado/layoutPrincipal`). Ao trocar de página por um link, a página vai para o topo; ao voltar pelo navegador, ele mesmo devolve a posição.

## Publicação

O site está publicado na Vercel, em https://luisnanddo.vercel.app, com a pasta `frontend/` como raiz do projeto. O `npm run build` confere os arquivos dos registros, gera o site em `frontend/dist` e grava nele uma página HTML para cada endereço (ver [Páginas geradas no build](#páginas-geradas-no-build)).

O endereço do site é a base do link canônico de cada página e da prévia de link. Ele vem do build: na Vercel, é o domínio de produção do projeto (`VERCEL_PROJECT_PRODUCTION_URL`, o mesmo também nas versões de prévia); fora dela, `http://localhost:5191`. O `vite.config.js` o entrega como `VITE_ENDERECO_DO_SITE` ao código (`compartilhado/enderecoDoSite`) e ao `index.html`, que traz os dados da página inicial (descrição, autor, link canônico e a prévia de link). Com um domínio próprio, basta marcá-lo como o de produção na Vercel.

O `frontend/vercel.json` fixa o comando do build, serve as páginas sem o `.html` e sem a barra no fim (`/posts` abre o `posts.html`) e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). Nenhum endereço de fora é liberado.

## Páginas geradas no build

Cada endereço do site chega pronto em HTML, com o texto da tela, para quem não roda JavaScript (buscadores, prévias de link e ferramentas de IA) ler o site. Depois do build do site, o `npm run build` faz:

1. `vite build --ssr src/entradaServidor.tsx --outDir dist-ssr`: o `entradaServidor.tsx` desenha cada tela em HTML, com o mesmo `App` do navegador. Ele usa o `prerender` do React, que espera a parte baixada à parte (a tela de registro) e escreve o texto dela, sem limite de tamanho por parte: com limite, o React mandaria as partes grandes depois, para um script encaixá-las, e a página só ficaria inteira com JavaScript.
2. `node gerarPaginas.mjs`: com o `dist/index.html` do build como modelo, grava em `dist` o HTML de cada página (`index.html`, `posts.html`, `posts/<arquivo>.html` etc.), a `404.html` (que a Vercel serve, com o status 404, em todo endereço que não existe), o `sitemap.xml`, o `robots.txt` e o `llms.txt`. A página de cada registro traz no `<head>` o CSS e o JavaScript da tela de registro, que é baixada à parte. O manifesto do build (`dist/.vite`), que diz esses arquivos, sai de `dist` depois de lido.

O `src/paginas.ts` diz as páginas e o que vai em cada uma. Cada página leva a própria descrição (a do site, a da seção, o resumo do registro ou a de About me), o link canônico e a prévia de link (`og:url`, `og:title` com o título da página e `og:description`); o título da aba fica o do site. A página não encontrada fica fora das buscas (`noindex`) e do sitemap. O sitemap traz a data de cada registro, e o `llms.txt` (https://llmstxt.org) descreve o site e lista as páginas e os registros, com o resumo de cada um.

No navegador, o `main.tsx` assume a página gerada (`hydrateRoot`) em vez de desenhá-la de novo, quando o `data-rota` do `#root` é o endereço aberto. Na página não encontrada e no `npm run dev` (que não gera as páginas), desenha do zero. Na página de um registro, o resto da página responde logo, e o texto, já visível, passa a ser do React quando o JavaScript da tela chega.

As páginas são o retrato do dia do build: um registro com data futura só ganha a página dele, e só entra nas listas geradas, num build a partir do dia dele. Até lá, o endereço dele abre a página não encontrada para quem não roda JavaScript, e o navegador mostra o registro.

## Execução local

Requer Node.js 24.15 ou mais novo e npm.

```bash
# Acerta este computador (aviso do git, versão do Node e dependências) e sobe o site em
# http://localhost:5191
npm run dev

# Só o acerto, sem subir nada
npm run preparar

# O site como vai para a Vercel, em frontend/dist, com as páginas geradas; e ele aberto em
# http://localhost:4173
npm run build
npm --prefix frontend run preview
```

O `npm run dev` instala as dependências de novo quando o `package-lock.json` mudou e avisa quando este computador está atrás, à frente ou separado do GitHub. A porta `5191` é só do Me; se estiver ocupada, o Vite para e avisa.

## Validação

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Testes

`npm run test`, na raiz, roda os testes do frontend (Vitest) e os dos scripts (`node --test scripts/*.test.mjs`).

A cada envio para a `main` e em cada pull request, o GitHub Actions (`.github/workflows/validar.yml`) roda o lint, a checagem de tipos, os testes e o build. O resultado aparece na aba `Actions` e ao lado do commit.

- **Frontend:** as datas (curta, por extenso, validação e o dia em São Paulo); a leitura dos arquivos (o topo, a seção, o slug, a data e os erros de cada arquivo fora do formato), a ordem, os de data futura, o anterior e o seguinte e o agrupamento por ano; o menu e o item marcado; o cabeçalho (com os perfis e o botão do modo escuro ao lado do GitHub), o tema (a classe do `<html>`, a escolha guardada, um valor estranho ignorado e a escolha feita em outra guia), o botão do modo escuro (liga, desliga, guarda e abre ligado no tema escuro), o título animado (o texto inteiro para o leitor de tela, o atraso de cada letra a partir do meio, o tempo do recorte de cada palavra e o recorte da volta só depois do primeiro hover) e o rodapé; a busca sem acentos, o campo de busca, o plural, o sumário e a seção que está na tela (a última que passou de 40% da altura, a da âncora ao clicar e nenhuma antes da primeira); a barra de progresso (quanto da página já passou); a lista (cada registro como link), a seção da página inicial (os 5 mais recentes, todos os achados na busca e o `Em breve.`), a busca da página inicial, a lista por ano, o texto em Markdown (com o código colorido) e o anterior e o próximo (que some sem vizinhos); a flecha de volta para a lista; a descrição e o link canônico de cada página, com o título da aba fixo; as telas; as páginas geradas no build (a lista, o arquivo de cada uma, a descrição, o endereço e a prévia de link, a página não encontrada, o CSS e o JavaScript da tela de registro, o sitemap, o robots.txt e o llms.txt), o texto de cada tela no HTML (sem partes a encaixar por script, a página inicial sem o texto dos shower thoughts e About me só em português) e, para cada endereço, que o React assume a página gerada sem achar diferença entre o HTML e o que ele desenharia.
- **Scripts:** a versão do Node, a quebra de linha do `package-lock` e o aviso do git.
