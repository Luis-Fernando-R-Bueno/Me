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

O site é só frontend, sem backend nem conta, e todas as páginas são públicas. Não usa imagens próprias, e a única fonte que não é a do sistema, a do nome em destaque, vem do próprio site.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `react-markdown` com `remark-gfm` para o texto dos registros
- `rehype-highlight` e `highlight.js` para o destaque de código, no estilo monokai
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel
- Vitest 5, com Testing Library e jsdom para as telas
- `@fontsource/tektur` para a fonte do nome em destaque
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
│   │   │   ├── inicio/         os textos, a apresentação e os perfis da página inicial
│   │   │   ├── registros/      as seções, a leitura dos arquivos, os registros publicados, a flecha de volta, a lista, a seção da página inicial, a lista por ano, a data, o texto em Markdown e o anterior e o próximo
│   │   │   ├── sobreMim/       os textos da página About me
│   │   │   ├── naoEncontrada/  o aviso da página não encontrada
│   │   │   └── compartilhado/  layout, barra de progresso da leitura, cabeçalho, menu, rodapé, pular para o conteúdo, topo das páginas, dados e endereço do site, datas, descrição e link canônico de cada página e rolagem ao trocar de página
│   │   ├── conteudo/           os registros: posts/ e shower-thought/, um arquivo Markdown cada
│   │   ├── estilos/            reset, tema e regras globais
│   │   ├── telas/              inicio, secao, registro, sobreMim e naoEncontrada
│   │   ├── App.tsx             rotas do site
│   │   ├── configuracaoTestes.ts
│   │   ├── entradaServidor.tsx o desenho de cada tela em HTML, no build
│   │   ├── main.tsx            reset, CSS global e o App, assumindo a página gerada
│   │   ├── paginas.ts          as páginas geradas no build, o sitemap.xml, o robots.txt e o llms.txt
│   │   └── rotas.ts            caminhos das rotas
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
- O `main.tsx` importa primeiro o `estilos/reset.css`, que zera os estilos padrão do navegador (margens, espaçamentos, bordas, marcadores das listas, aspas das citações e o tamanho e o peso das fontes), e depois o `estilos/global.css`, os dois antes do `App`, para o CSS de cada componente poder sobrescrevê-los.

## Tema visual

Uma coluna de texto de até 50rem (800px), centralizada, com fundo preto, igual com o sistema no claro ou no escuro. As cores ficam nas variáveis de `estilos/global.css`:

| Variável | Cor | Uso |
|---|---|---|
| `--bg` | `#000` | fundo |
| `--text` | `#e6e6e3` | texto, títulos das seções da página inicial |
| `--muted` | `#9ba0a6` | menu, datas, anos, descrições, citações, rodapé, avisos |
| `--rule` | `#2a2e32` | linhas divisórias e bordas |
| `--accent` | `#5fd0a5` | links, nome no topo, item ativo do menu, contorno de foco |
| `--code-bg` | `#1c1f22` | fundo do código em linha |

Só a apresentação da página inicial e o nome no topo das páginas usam a Tektur, de letras quadradas (`--font-destaque`). O resto do texto usa as fontes do sistema, e o menu, as datas, os anos, o anterior e o próximo, os avisos e o rodapé usam a fonte monoespaçada do sistema. No texto dos registros, os subtítulos, os negritos, os itálicos, os marcadores das listas e o espaço entre os parágrafos, que o reset tira, voltam pelo `textoRegistro/styles.css`. Os blocos de código ficam no estilo monokai, com as cores de cada linguagem. No celular (abaixo de 34rem), a data dos itens das listas fica acima do título.

O navegador não mostra a barra de rolagem. Na página de cada post e de cada shower thought, uma faixa fina na cor de destaque, fixa no topo da janela, cresce conforme a página desce e mostra quanto falta da leitura. A página continua rolando pela roda do mouse, pelo toque e pelo teclado.

Nenhum link é sublinhado: a cor de destaque mostra o link, que clareia ao passar o mouse. Os que levam para fora do site, nos perfis da página inicial e no texto dos registros, abrem em outra guia (`compartilhado/linkExterno`); os que levam a outra página do site abrem na mesma. O foco pelo teclado ganha o contorno na cor de destaque. O primeiro link da página, `Pular para o conteúdo`, só aparece com o foco do teclado e leva ao `main`.

## Cabeçalho e rodapé

O cabeçalho, em todas as páginas, tem o nome `Luis Fernando`, na cor de destaque (link para o início), e o menu `Posts`, `Shower thought` e `About me`. Os itens ficam bem separados, para não se lerem como uma frase só. O item da seção atual fica na cor de destaque (`aria-current="page"`) na lista e em cada registro dela.

O rodapé tem `© <ano atual> Luis Fernando Rodrigues Bueno`, sem links.

## Página inicial

Na fonte Tektur, a saudação `Olá! Eu sou`, quase branca (`#f0f6fc`), e, na linha de baixo, `Luis Fernando`, maior, na cor de destaque e na largura da coluna. O ponto do `!` fica bem acima do pingo do `i` de Luis, em qualquer largura de tela, e os dois são o mesmo: um ponto só sobe e desce entre eles, branco no `!` e verde no `i`, parando um pouco em cada um. Com o sistema pedindo menos movimento (`prefers-reduced-motion`), a frase fica parada, com os dois pontos. A frase é só texto, sem link. Embaixo dela, os perfis no Instagram e no GitHub, nessa ordem (`inicio/redesDados`), cada um com a logo da rede e o nome de usuário, em cinza (o destaque aparece ao passar o mouse). Depois, uma seção para Posts e outra para Shower thought, nessa ordem. Cada seção tem o título com o link para a lista, os 5 registros mais recentes e o `Ver tudo →`; sem nada publicado, `Em breve.`.

## Listas de Posts e Shower thought

O título e a descrição da seção, e os registros agrupados por ano, do mais recente para o mais antigo. Cada item tem a data curta (`15 dez. 2026`), o título com o link e o resumo. Sem nada publicado: `Nenhum registro publicado ainda.`.

## Página de cada registro

No topo, a barra de progresso da leitura e a flecha de volta para a lista da seção (`← Posts` ou `← Shower thought`). Depois, o título, o resumo, a data por extenso (`15 de dezembro de 2026`) e o texto. No fim, o anterior (`← Título`, o mais antigo) à esquerda e o seguinte (`Título →`, o mais novo) à direita, na mesma seção e por data, cada um na sua metade da largura; o lado sem vizinho fica vazio e, sem nenhum dos dois, essa parte não aparece. Um endereço sem arquivo abre a página não encontrada.

O JavaScript desta página fica num arquivo à parte, porque o Markdown e o destaque de código são a maior parte do JavaScript do site: as outras páginas não o baixam, e a página gerada de cada registro já o pede, com o CSS dela, junto com o resto do site.

## About me

A apresentação de quem faz o site: o título `About me` e três parágrafos em inglês e, depois de uma linha, os mesmos em português (`sobreMim/sobreMimDados`). Cada versão vai marcada com o idioma (`lang`), para o leitor de tela pronunciar certo.

## Página não encontrada

`Página não encontrada`, `O endereço pode ter mudado ou não existir mais.` e o link `← Voltar para o início`.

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

1. `vite build --ssr src/entradaServidor.tsx --outDir dist-ssr`: o `entradaServidor.tsx` desenha cada tela em HTML, com o mesmo `App` do navegador. Ele usa o `prerender` do React, que espera a tela de registro, baixada à parte, e escreve o texto dela.
2. `node gerarPaginas.mjs`: com o `dist/index.html` do build como modelo, grava em `dist` o HTML de cada página (`index.html`, `posts.html`, `posts/<arquivo>.html` etc.), a `404.html` (que a Vercel serve, com o status 404, em todo endereço que não existe), o `sitemap.xml`, o `robots.txt` e o `llms.txt`. O manifesto do build (`dist/.vite`), que diz os arquivos da tela de registro, sai de `dist` depois de lido.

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

- **Frontend:** as datas (curta, por extenso, validação e o dia em São Paulo); a leitura dos arquivos (o topo, a seção, o slug, a data e os erros de cada arquivo fora do formato), a ordem, os de data futura, o anterior e o seguinte e o agrupamento por ano; o menu e o item marcado; o rodapé; a barra de progresso (quanto da página já passou); a lista, a seção da página inicial (os 5 mais recentes e o `Em breve.`), a lista por ano, o texto em Markdown (com o código colorido) e o anterior e o próximo (que some sem vizinhos); a flecha de volta para a lista; a descrição e o link canônico de cada página, com o título da aba fixo; as telas; as páginas geradas no build (a lista, o arquivo de cada uma, a descrição, o endereço e a prévia de link, a página não encontrada, o CSS e o JavaScript da tela de registro, o sitemap, o robots.txt e o llms.txt), o texto de cada tela no HTML e, para cada endereço, que o React assume a página gerada sem achar diferença entre o HTML e o que ele desenharia.
- **Scripts:** a versão do Node, a quebra de linha do `package-lock` e o aviso do git.
