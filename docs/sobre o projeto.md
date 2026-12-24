# Sobre o Projeto - Me

## Índice

- [Visão geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Estrutura](#estrutura)
- [Convenções do frontend](#convenções-do-frontend)
- [Tema visual](#tema-visual)
- [Cabeçalho e rodapé](#cabeçalho-e-rodapé)
- [Página inicial](#página-inicial)
- [Rascunho da nova página inicial](#rascunho-da-nova-página-inicial)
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

O site é só frontend, sem backend nem conta, e todas as páginas são públicas. Não usa imagens próprias, e as fontes (a Inter Tight e, no rascunho da nova página inicial, a Anton) vêm do próprio site. O visual segue a tela de Ajuda do Divulga (https://divulga-tupa.vercel.app/suporte/ajuda), só no tema escuro e sem cores: fundo preto puro (`#000000`), texto claro, blocos brancos, títulos enormes, cartões com ícones e um sumário fixo ao lado das listas.

## Tecnologias

- React 19
- TypeScript 7, em modo estrito (`tsc --noEmit` para checagem de tipos)
- Vite 8 com `@vitejs/plugin-react`
- `react-router-dom` 7 para as rotas
- `react-markdown` com `remark-gfm` para o texto dos registros
- `rehype-highlight` e `highlight.js` para o destaque de código, no estilo monokai
- ESLint 10 com `eslint-plugin-react-hooks` e `eslint-plugin-react-refresh`, lendo o TypeScript pelo parser do Babel
- Vitest 5, com Testing Library e jsdom para as telas
- `@fontsource-variable/inter-tight` para a fonte do site e `@fontsource/anton` para a fonte condensada do rascunho da nova página inicial
- `lucide-react` para os ícones
- CSS separado por tela e componente, com o reset do Eric Meyer (v2.0) em `estilos/reset.css` e as variáveis do tema em `estilos/global.css`
- Vercel para a publicação

## Estrutura

```text
Me/
├── .github/workflows/          a validação automática no GitHub
├── docs/                       sobre o projeto e ideias
├── frontend/
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── inicio/         a saudação, os cartões e as seções da página inicial e as partes do rascunho da nova (a frase gigante e a espiral dos últimos registros)
│   │   │   ├── registros/      as seções, a leitura dos arquivos, os registros publicados, a flecha de volta, a lista, a seção da página inicial, a busca e a lista por ano das páginas de cada seção, o título de cada parte, a data, o texto em Markdown e o anterior e o próximo
│   │   │   ├── sobreMim/       os textos da página About me
│   │   │   ├── naoEncontrada/  o aviso da página não encontrada
│   │   │   └── compartilhado/  layout, barra de progresso da leitura, cabeçalho (e o menu que acompanha o fundo, no rascunho), título animado das páginas, menu, rodapé (e a textura de pontos em onda do fundo dele), perfis e logos das redes, busca, sumário e a seção que está na tela, pular para o conteúdo, abertura das páginas, dados e endereço do site, datas, plural, descrição e link canônico de cada página e rolagem ao trocar de página
│   │   ├── conteudo/           os registros: posts/ e shower-thought/, um arquivo Markdown cada
│   │   ├── estilos/            reset, tema e regras globais
│   │   ├── telas/              inicio, secao, registro, sobreMim, naoEncontrada e rascunho
│   │   ├── App.tsx             rotas do site
│   │   ├── configuracaoTestes.ts
│   │   ├── entradaServidor.tsx o desenho de cada tela em HTML, no build
│   │   ├── main.tsx            fonte, reset, CSS global e o App, assumindo a página gerada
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
- O `main.tsx` importa a fonte, depois o `estilos/reset.css`, que zera os estilos padrão do navegador (margens, espaçamentos, bordas, marcadores das listas, aspas das citações e o tamanho e o peso das fontes), e depois o `estilos/global.css`, os dois antes do `App`, para o CSS de cada componente poder sobrescrevê-los.

## Tema visual

O visual da tela de Ajuda do Divulga, só no tema escuro (o do Divulga, na tela dos planos dele): o site não tem tema claro nem botão de tema, e fica escuro também com o sistema no claro (`color-scheme: dark`). O conteúdo ocupa até 1200px, centralizado, com margens de 16px a 40px conforme a largura da tela (`.conteudo`). Fora da página inicial, tudo fica numa coluna de 800px no meio da página (`.conteudo--coluna`), com o título e o texto alinhados à esquerda dentro dela. As cores e as medidas ficam nas variáveis de `estilos/global.css`:

| Variável | Valor | Uso |
|---|---|---|
| `--color-background` | `#000000` | fundo de tudo: as páginas, o menu (translúcido), o bloco da espiral do rascunho, o rodapé, o botão `about` da frase |
| `--color-surface-subtle` | `#000000` | fundo ao passar o mouse, código em linha, a caixa da página inicial (igual ao fundo: todo preto do site é `#000000`; só os textos escuros, sobre os blocos brancos, usam `#111111`) |
| `--color-text` | `#f7f7f2` | texto e títulos |
| `--color-text-muted` | `#b0b0aa` | descrições, resumos, datas, sumário |
| `--color-border` | `#2c2c2a` | linhas das listas, cartões, topo |
| `--color-inverse` | `#f7f7f2` | botões preenchidos, barra de progresso |
| `--color-focus` | `#ffffff` | contorno de foco e links dentro do texto |
| `--color-bloco` | `#ffffff` | todos os blocos (cartões, ícones, capas da espiral, a frase do rascunho), pelas classes `.cor-*`, com o texto e o ícone escuros (`--color-sobre-bloco`) |

As cores claras ficam só na classe `.paleta-clara` (fundo `#ffffff`, texto `#111111`, botões `#000000`, bordas `#e4e4e0`), que o menu do rascunho usa em cima do bloco branco da frase (só o nome do site muda; os itens do menu continuam brancos, com o texto escuro); a `.paleta-escura` repete as cores do site.

A fonte é a Inter Tight variável, do próprio site (a Anton, condensada, só no rascunho da nova página inicial, em `--fonte-display`); só o código usa a fonte monoespaçada do sistema. Os títulos das páginas são enormes (até 6,5rem, peso 800, letras juntas), com a descrição em cinza abaixo (`compartilhado/cabecalhoPagina`). Ao passar o mouse no título, as letras rolam para cima, do meio para as pontas, e uma cópia de cada uma sobe de baixo para o lugar, como no animated-menu-text do Morphin (`compartilhado/tituloAnimado`, nas listas de Posts e de Shower thought, em About me e na página não encontrada; a página inicial tem a animação própria, e o título de cada post ou shower thought fica parado). O atraso entre uma letra e a seguinte é de 35ms, até 500ms no total nos títulos longos. Cada palavra fica recortada na altura da própria linha só enquanto as letras andam, para um título de várias linhas não misturar uma linha com a outra e, parado, não cortar os acentos e as pernas do g e do p. O leitor de tela e os buscadores recebem o título inteiro, escondido da tela, e as letras ficam escondidas deles. Só com mouse e sem o sistema pedir menos movimento. Os ícones vêm do Lucide e, em cada seção, ficam num quadrado branco, inclinado nos cartões e no sumário. Os botões são pílulas (`.botao`); nos que têm seta (`.botao--seta`), o texto desliza e a seta aparece ao passar o mouse.

No texto dos registros (`registros/textoRegistro`), os subtítulos, os negritos, os itálicos, os marcadores das listas e o espaço entre os parágrafos, que o reset tira, voltam pelo CSS dele. Os blocos de código ficam no estilo monokai, com as cores de cada linguagem.

O navegador não mostra a barra de rolagem. Na página de cada post e de cada shower thought, uma faixa fina preta, fixa no topo da janela, cresce conforme a página desce e mostra quanto falta da leitura. A página continua rolando pela roda do mouse, pelo toque e pelo teclado.

Nenhum link é sublinhado. No texto dos registros, o link fica branco (`--color-focus`) e em negrito; nas listas e nos menus, o destaque aparece ao passar o mouse. Os que levam para fora do site abrem em outra guia (`compartilhado/linkExterno`); os que levam a outra página do site abrem na mesma. O foco pelo teclado ganha um contorno branco. O primeiro link da página, `Pular para o conteúdo`, só aparece com o foco do teclado e leva ao `main`.

Com o sistema pedindo menos movimento (`prefers-reduced-motion`), os botões, os cartões e as setas ficam parados, e a rolagem até as partes da página é direta.

## Cabeçalho e rodapé

O cabeçalho, em todas as páginas, fica fixo no topo ao rolar, com o fundo translúcido. À esquerda, o nome `LUIS FERNANDO` em caixa alta, pequeno e espaçado (link para o início); no centro, o menu `ABOUT`, `SHOWER THOUGHT` e `POSTS`, nessa ordem (`ABOUT` é a página About me, só como `About` no menu e nas páginas do menu do rodapé), cada item numa forma branca de cantos arredondados, como as pílulas do menu do vap, mas em leque: a primeira inclinada para a direita, a do meio mais estreita embaixo e a última inclinada para a esquerda, com as bordas vizinhas paralelas e o mesmo vão entre elas (`--item-inclinacao` de 14px e altura de 40px, ou 10px e 34px no celular). Cada forma são duas metades arredondadas que se sobrepõem no meio, cada uma inclinada (`skewX`) para o lado da sua borda, porque o recorte com `clip-path` não arredonda os cantos. O texto é escuro, a seção atual fica em negrito (`aria-current="page"`), também em cada registro dela. Passar o mouse não muda nada; o foco do teclado mostra o contorno de sempre. A forma fica numa peça à parte, atrás do texto. Cada item guarda desde o começo a largura do nome em negrito (uma cópia invisível, `data-texto`), para o menu não pular quando a seção aberta muda. O Instagram e o GitHub ficam só no rodapé: o menu não tem botões, e a coluna da direita fica vazia, para o menu ficar no meio da página. No celular e no tablet (até 900px), o menu desce para uma segunda linha.

O rodapé segue o do Morphin (https://morphin.dev), nas cores do site. Em cima, uma linha com a borda: `© <ano atual> Luis Fernando Rodrigues Bueno` à esquerda e, à direita, as páginas do menu (`Explore o blog`, para o leitor de tela: About, Shower thought e Posts). No celular, uma coisa embaixo da outra. No centro do rodapé, o nome `LUIS FERNANDO` enorme, em caixa alta e peso 900, quase de ponta a ponta da janela (92% da largura, no meio, com uma folga nas pontas para as letras de fora do leque aparecerem melhor) (o tamanho acompanha a largura; ao mudar o nome, refaça a medida do `rodape/styles.css`), e, logo abaixo dele, centralizados, o Instagram e o GitHub, cada um com a logo e o nome de usuário (`luisnanddo` e `Luis-Fernando-R-Bueno`; o leitor de tela ouve a rede e o usuário). Enquanto o rodapé entra na tela, o nome começa maior e com as letras abertas em leque, giradas para fora e mais baixas quanto mais longe do meio, e se alinha até o fim da página. A animação acompanha a rolagem só com CSS (`animation-timeline`); no navegador sem esse recurso, ou com o sistema pedindo menos movimento, o nome já aparece alinhado.

Atrás de tudo, a textura de pontos em onda (Point Wave Noise): o fundo do rodapé é o mesmo preto da página e, por cima dele, um canvas com uma grade de pontos claros, um pouco desalinhada, atravessada por duas ondas de compressão que andam quase na vertical, uma descendo e outra subindo, em inclinações diferentes (as faixas ficam deitadas, de lado a lado do rodapé): os pontos se juntam e se afastam na direção em que cada onda anda (a frente avança 36 e 24px por segundo), e a onda se vê pela densidade, com os pontos mais claros e maiores onde se juntam e mais apagados e menores onde se afastam. Por cima, uma ondulação larga na vertical curva de leve as fileiras, e um ruído entorta as frentes, para o movimento não parecer geométrico. Em cima, os pontos aparecem aos poucos. O canvas fica atrás do conteúdo, não recebe o mouse e não existe para o leitor de tela; acompanha o tamanho do rodapé e a densidade da tela (até 2x), afasta os pontos em telas menores (13px no computador, 14,5px no tablet, 16px no celular) e só anima enquanto o rodapé aparece na tela. Com o sistema pedindo menos movimento, fica um quadro parado. Os parâmetros (espaçamento, raio, cada onda com direção, comprimento, amplitude e velocidade, a ondulação, o ruído e a opacidade) ficam juntos no começo de `compartilhado/pontosEmOnda`; o componente do canvas é `compartilhado/texturaPontos`.

## Página inicial

O título `Olá! Eu sou`, com `Luis Fernando` na linha de baixo, maior, de modo que o `!` fica bem em cima do `i` de Luis. Os dois dividem o mesmo ponto, que sobe e desce entre o `!` e o `i` sem parar e muda de forma o tempo todo, passando por círculo, triângulo, quadrado, losango, hexágono e estrela (`clip-path`), sem mudar de tamanho; o triângulo e a estrela, que ocupam menos área, são 1,2 vez maiores que as outras, para parecerem do mesmo tamanho: a forma e o giro são animações independentes, com durações que não se encaixam, e a forma quase nunca se repete, nem no alto nem embaixo (`inicio/saudacaoInicio`, com as medidas da Inter Tight 800 no `styles.css`; ao mudar a fonte, o peso ou o texto, refaça-as). Com o sistema pedindo menos movimento, fica o texto comum, com os dois pontos. O nome cabe na largura da tela, também no celular. Depois (`inicio/centralInicio`):

- Os cartões: `Posts` (`4 posts`) e `Shower thought` (`5 ideias`), que levam à seção deles mais abaixo, e `About me` (`Quem sou eu`), que leva à página.
- O sumário fixo à esquerda (`Nesta página`, só a partir de 901px; ao passar o mouse, o item escurece e desliza um pouco para a direita, como no sumário dos Termos do Divulga; a seção que está na tela fica em negrito e acompanha a rolagem, com `compartilhado/useSecaoAtual`) e, à direita, uma seção para Posts e outra para Shower thought, com o título e o ícone, os 5 registros mais recentes e o `Ver todos os posts` ou `Ver todas as ideias`; sem nada publicado, `Em breve.`. A página inicial não tem busca: ela fica na página de cada seção.

Cada registro é uma linha da lista, com o título, o resumo e a data curta (`15 dez. 2026`; no celular, embaixo do resumo), separada por linhas finas. Cada um, post ou shower thought, é um link, com a seta, para a página dele.

## Rascunho da nova página inicial

Em `/rascunho`, fora do menu e das buscas, o protótipo da página inicial que vai substituir a atual, no conceito do vap (https://www.wearevap.com), sem objetos 3D. As partes ocupam a tela inteira, coladas umas nas outras (`layout-principal__conteudo--inteiro`), e entram como páginas, uma por cima da outra, ao rolar (`telas/rascunho`):

1. A abertura: a mesma saudação da página inicial (`inicio/saudacaoInicio`), no fundo da página, presa na tela enquanto a parte seguinte sobe por cima dela.
2. A frase gigante, num bloco branco de cantos retos: `EU SOU MAIS QUE UM NOME NO TOPO DA PÁGINA`, na Anton, numa linha só, com as letras quase da altura da tela (48% dela; no celular, no máximo 56% da largura), e um losango de pontas arredondadas como adesivo no meio. Ela corre da direita para a esquerda enquanto o bloco passa (8 telas de altura, 5 no celular, para não correr rápido demais: numa tela de 1440x900 a frase tem uns 8 mil pixels de largura), com o losango girando. Como no manifesto do vap, a frase continua correndo enquanto o bloco sai da tela, rolando para cima, com a espiral subindo logo abaixo dele: o fim da frase chega à margem da direita quando o palco solta, inteiro na tela, e anda no mesmo ritmo até o bloco sair. Embaixo, `Escrevo código, penso demais no banho e anoto tudo aqui.` e o botão `about`, para About me: preto, com cantos de 12px; ao passar o mouse (ou com o foco do teclado), vira pílula e uma seta entra depois do texto (`about →`). O botão fica na frente da frase, para o mouse alcançá-lo (a área de clique das letras enormes desce até ele), e o contorno de foco, no bloco branco, é preto (`inicio/fraseGigante`).
3. A espiral dos últimos registros, num bloco preto puro (`#000000`), a ponte entre a frase e o rodapé: sem título (o nome da parte, `Últimos posts e shower thoughts`, fica só para o leitor de tela, no `aria-label`), os últimos 5 posts e 5 shower thoughts intercalados, um post e um shower thought, com o que sobrar de uma seção no fim (`ultimosIntercalados`, em `registros/registrosDados`), repetidos do começo até encher a mola (até 37 cartões); as repetições ficam fora do leitor de tela e do Tab. Cada cartão é um link e, por enquanto, só mostra o lugar da capa em branco (ainda sem imagem); o título, a etiqueta e a data ficam só para o leitor de tela, como o nome do link, só nos que não são repetição (`inicio/espiralRegistros`). A espiral é uma mola vertical: um único eixo vertical no meio do palco, e os cartões (de 170px a 300px de largura) em volta dele, ao longo de 4 voltas, um ao lado do outro e cada um mais alto que o anterior 30% da altura do cartão, como os degraus de uma escada em caracol (a mola não é desenhada: só os cartões mostram o caminho). São 9 cartões por volta, 37 na mola. Cada cartão gira em volta do próprio eixo vertical (`rotateY`, com a perspectiva de cada um), virado para fora da mola: de frente no meio dela, de perfil nos lados; atrás, aparece o verso, virado para quem olha. O raio é o que deixa dois vizinhos, um de cada lado da frente da mola, já girados, a 2px um do outro. A borda preta de 2px de cada cartão (a cor do fundo) desenha essa linha de separação também onde um passa por cima do outro. Numa tela estreita, cabem menos por volta (pelo menos 3; 4 num celular de 360px), sem a mola passar da borda, e os que sobram ficam escondidos. A mola é vista um pouco de cima e de perto (abre no máximo 520px para cada lado), então cada volta aparece como uma elipse achatada (da altura de 12% do raio): o cartão na frente da mola fica mais baixo, maior e por cima; o de trás, mais alto, 60% do tamanho, mais perto do eixo, por baixo e apagado (35%). Atrás, os cartões e a distância entre eles diminuem juntos, então continuam lado a lado. Sem objetos 3D: só a posição, o tamanho, o giro, a transparência e a ordem de cada cartão. A mola é bem mais alta do que aparece dela (cerca de uma volta por tela): com o palco preso, ela sobe enquanto a página rola, como uma câmera descendo por ela, do alto, quando o palco prende, até a base, uma tela antes de ele soltar (a última tela, com a câmera parada na base, é a do rodapé subindo por cima), para a mola terminar como começa, com a ponta dela inteira na tela; os cartões esmaecem perto do menu e da borda de baixo, em vez de serem cortados (`mask-image` no palco). O cartão central, o que passa pelo meio da tela, é o protagonista: fica 1,3 vez o tamanho dos da frente, inteiro, de frente e por cima de todos; ele cresce e se vira de frente ao chegar ao meio e volta ao tamanho e ao giro ao sair, sem deixar a mola. O destaque segue o caminho da mola, e não a altura na tela, porque dois cartões em lados opostos da mola podem ficar na mesma altura: assim, só um é o central. O bloco sobe logo abaixo da frase, enquanto ela sai da tela ainda correndo, e tem seis telas; o palco da espiral fica preso na tela do topo do bloco até o fim, e o rodapé sobe por cima da última tela dele. O bloco corta o que passa das bordas dele (`overflow: clip`), então a espiral entra junto com ele e nunca aparece em cima da frase. A mola fica abaixo do menu, com a mesma margem embaixo (e o mesmo esmaecer), e com margem nos lados, descontada a metade do cartão de cada lado. Conforme a página rola, todos os cartões sobem juntos pela mola (10 posições enquanto o bloco passa pela tela), e o do alto continua subindo pela mola, encolhe e some, e reaparece abaixo da base, crescendo, sem ficar em cima de outro cartão, numa sequência sem fim (`inicio/useEspiral`, com a mola e os parâmetros no começo). Com o sistema pedindo menos movimento, a mola cabe inteira na tela, parada.
4. O rodapé, o mesmo das outras páginas, mas, com a espiral montada, ele ocupa uma tela inteira, preta, só com o nome grande no meio da tela e as redes abaixo dele (sem a linha de cima, do ano e das páginas), e sobe por cima da última tela da espiral e do menu, como uma página sobre outra (como a frase sobre a abertura), com o palco dela ainda preso. A página acaba com o rodapé cobrindo a tela, então o fim da mola nunca aparece (`layoutPrincipal/styles.css`).

A frase anda com a rolagem só com CSS (`animation-timeline`); no navegador sem esse recurso (o Firefox, por enquanto) ou com o sistema pedindo menos movimento, ela quebra em linhas. A espiral só se monta com o JavaScript no navegador: na página gerada e sem JavaScript, os cartões ficam numa grade de 5 por linha (3 no tablet, 2 no celular), cada registro uma vez, num bloco preto comum depois da frase; com o sistema pedindo menos movimento, a espiral fica montada, mas parada. O menu acompanha o fundo, como o do vap: fica sem fundo, sem o desfoque e sem a linha de baixo, e os blocos passam por baixo dele junto com a rolagem, sem o menu mudar de cor antes. Só o texto troca de paleta quando a borda de um bloco passa pelo meio do menu. Cada bloco diz a paleta que pede (`data-menu-paleta`, `clara` na frase branca e `escura` na espiral), e o nome do site, no menu, troca de cor para ela (os itens do menu não mudam), com as classes `.paleta-clara` e `.paleta-escura` do `estilos/global.css` (`compartilhado/useMenuAcompanhaFundo`). Ao sair do rascunho, o menu volta ao normal.

A rolagem do rascunho é lenta e suave, como a do vap: a roda do mouse não pula a página; cada giro soma ao destino, e a página desliza até ele, desacelerando no fim (cada quadro anda 7,5% do que falta, na mesma duração em telas de 60 Hz ou 120 Hz; um giro leva cerca de 1,5 s para assentar). Só a roda: teclado, barra, toque e links rolam como sempre, e, se a página for rolada por outro meio no meio do deslize, ele para ali. Fica de fora com o sistema pedindo menos movimento, com o Ctrl apertado (zoom), na rolagem para o lado e dentro de algo que rola sozinho enquanto ele ainda tem para onde rolar. Os parâmetros (a suavidade, o peso de cada giro e onde o deslize termina) ficam no começo de `compartilhado/useRolagemSuave`.

A página atual continua em `/` até a troca.

## Listas de Posts e Shower thought

O título e a descrição. Embaixo, a busca da seção (`Busque um post` ou `Busque uma ideia`), que filtra a lista enquanto se digita, pelo título, pelo resumo e pelo texto, sem diferença de acentos e de maiúsculas, com todas as palavras em qualquer ordem (`registros/buscaNaSecao` e `registros/useBuscaRegistros`). O resultado é anunciado ao leitor de tela (`1 resultado para “eventos”`); sem nada, `Nenhum resultado`, uma sugestão e o `Limpar a busca`, que devolve a lista inteira. Embaixo, os registros (na busca, só os achados) agrupados por ano, sem sumário, do mais recente para o mais antigo, cada ano com o ícone da seção e as linhas como na página inicial. Sem nada publicado: `Nenhum registro publicado ainda.`, sem a busca.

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
| `/rascunho` | Rascunho da nova página inicial |
| qualquer outra | Página não encontrada |

Todas as páginas usam o mesmo layout (`compartilhado/layoutPrincipal`). Ao trocar de página por um link, a página vai para o topo; ao voltar pelo navegador, ele mesmo devolve a posição.

## Publicação

O site está publicado na Vercel, em https://luisnanddo.vercel.app, com a pasta `frontend/` como raiz do projeto. O `npm run build` confere os arquivos dos registros, gera o site em `frontend/dist` e grava nele uma página HTML para cada endereço (ver [Páginas geradas no build](#páginas-geradas-no-build)).

O endereço do site é a base do link canônico de cada página e da prévia de link. Ele vem do build: na Vercel, é o domínio de produção do projeto (`VERCEL_PROJECT_PRODUCTION_URL`, o mesmo também nas versões de prévia); fora dela, `http://localhost:5191`. O `vite.config.js` o entrega como `VITE_ENDERECO_DO_SITE` ao código (`compartilhado/enderecoDoSite`) e ao `index.html`, que traz os dados da página inicial (descrição, autor, link canônico e a prévia de link). Com um domínio próprio, basta marcá-lo como o de produção na Vercel.

O `frontend/vercel.json` fixa o comando do build, serve as páginas sem o `.html` e sem a barra no fim (`/posts` abre o `posts.html`) e põe os cabeçalhos de segurança (política de conteúdo, sem abrir em moldura e sem câmera, microfone ou localização). Nenhum endereço de fora é liberado.

## Páginas geradas no build

Cada endereço do site chega pronto em HTML, com o texto da tela, para quem não roda JavaScript (buscadores, prévias de link e ferramentas de IA) ler o site. Depois do build do site, o `npm run build` faz:

1. `vite build --ssr src/entradaServidor.tsx --outDir dist-ssr`: o `entradaServidor.tsx` desenha cada tela em HTML, com o mesmo `App` do navegador. Ele usa o `prerender` do React, que espera a parte baixada à parte (a tela de registro) e escreve o texto dela, sem limite de tamanho por parte: com limite, o React mandaria as partes grandes depois, para um script encaixá-las, e a página só ficaria inteira com JavaScript.
2. `node gerarPaginas.mjs`: com o `dist/index.html` do build como modelo, grava em `dist` o HTML de cada página (`index.html`, `posts.html`, `posts/<arquivo>.html` etc.), a `404.html` (que a Vercel serve, com o status 404, em todo endereço que não existe), a `rascunho.html`, o `sitemap.xml`, o `robots.txt` e o `llms.txt`. A página de cada registro traz no `<head>` o CSS e o JavaScript da tela de registro, que é baixada à parte. O manifesto do build (`dist/.vite`), que diz esses arquivos, sai de `dist` depois de lido.

O `src/paginas.ts` diz as páginas e o que vai em cada uma. Cada página leva a própria descrição (a do site, a da seção, o resumo do registro ou a de About me), o link canônico e a prévia de link (`og:url`, `og:title` com o título da página e `og:description`); o título da aba fica o do site. A página não encontrada e o rascunho da nova página inicial ficam fora das buscas (`noindex`), do sitemap e do `llms.txt`. O sitemap traz a data de cada registro, e o `llms.txt` (https://llmstxt.org) descreve o site e lista as páginas e os registros, com o resumo de cada um.

No navegador, o `main.tsx` assume a página gerada (`hydrateRoot`) em vez de desenhá-la de novo, quando o `data-rota` do `#root` é o endereço aberto. Na página não encontrada, no rascunho e no `npm run dev` (que não gera as páginas), desenha do zero. Na página de um registro, o resto da página responde logo, e o texto, já visível, passa a ser do React quando o JavaScript da tela chega.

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

- **Frontend:** as datas (curta, por extenso, validação e o dia em São Paulo); a leitura dos arquivos (o topo, a seção, o slug, a data e os erros de cada arquivo fora do formato), a ordem, os de data futura, o anterior e o seguinte e o agrupamento por ano; o menu e o item marcado; o cabeçalho (o nome e o menu, sem os perfis e sem botão), o título animado (o texto inteiro para o leitor de tela, o atraso de cada letra a partir do meio, o tempo do recorte de cada palavra e o recorte da volta só depois do primeiro hover) e o rodapé (com a textura de pontos e os perfis, com a logo e o usuário, abaixo do nome grande), a textura de pontos em onda (o espaçamento por largura, o ruído, o deslocamento, o aperto e a opacidade de cada ponto, os pontos mais claros onde se juntam, a grade com folga, o tamanho e a densidade do canvas, o laço só na tela e um só, o quadro parado com menos movimento e o desligar); os últimos registros intercalados (a alternância, o que sobra de uma seção no fim e no máximo 5 de cada), a espiral (a sequência repetida até encher a mola, com as repetições marcadas e sem o texto escondido, o título de cada cartão no nome do link, a mola em volta de um só eixo, com o lado de trás mais perto do eixo, os cartões por volta, menos numa área estreita (pelo menos 3) sem passar da borda, cada cartão mais alto que o anterior uma fração da altura dele, os vizinhos da frente a 2px um do outro e menores e mais juntos atrás, o giro de cada cartão virado para fora da mola (de frente no meio, de perfil nos lados, o verso atrás), nos lados o mais perto da frente por cima, a câmera do alto à base e a mola parada inteira na área, só os que cabem na mola aparecendo, e sempre dentro da área, o da frente maior e por cima, o cartão central (o que passa pelo meio da tela) maior, de frente e por cima de todos, crescendo e voltando ao tamanho e só um, seguindo o caminho da mola, e não o do outro lado, o caminho da câmera com o palco preso, o do alto sumindo além do alto e reaparecendo abaixo da base, o quanto a parte já passou pela tela, o palco montado e cada cartão no lugar, tudo desfeito ao desligar e a espiral parada com menos movimento) e o menu que acompanha o fundo (a paleta do bloco embaixo, também de dentro dele, nenhuma fora dos blocos ou com um valor estranho e o menu normal ao desligar); a rolagem suave (o giro da roda em pixels, o passo igual em 60 Hz e 120 Hz, o deslize que soma os giros e para no fim da página ou quando outra coisa rola a página, e a roda livre com Ctrl, para o lado, desligada e com menos movimento); a busca sem acentos, o campo de busca, o plural, o sumário e a seção que está na tela (a última que passou de 40% da altura, a da âncora ao clicar e nenhuma antes da primeira); a barra de progresso (quanto da página já passou); a lista (cada registro como link), a seção da página inicial (os 5 mais recentes e o `Em breve.`), a busca nos registros e a da página de cada seção (o filtro, o resultado anunciado, o limpar e nenhuma busca sem nada publicado), a lista por ano, o texto em Markdown (com o código colorido) e o anterior e o próximo (que some sem vizinhos); a flecha de volta para a lista; a descrição e o link canônico de cada página, com o título da aba fixo; as telas; as páginas geradas no build (a lista, o arquivo de cada uma, a descrição, o endereço e a prévia de link, a página não encontrada, o CSS e o JavaScript da tela de registro, o sitemap, o robots.txt e o llms.txt, sem o rascunho), o texto de cada tela no HTML (sem partes a encaixar por script, a página inicial sem o texto dos shower thoughts, About me só em português e o rascunho com a frase e os cartões da espiral, numa grade) e, para cada endereço, que o React assume a página gerada sem achar diferença entre o HTML e o que ele desenharia.
- **Scripts:** a versão do Node, a quebra de linha do `package-lock` e o aviso do git.
