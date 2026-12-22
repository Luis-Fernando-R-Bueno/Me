// As paginas geradas no build: cada endereco do site vira um arquivo HTML com o conteudo da tela ja
// escrito, para buscadores, previas de link e IAs que nao rodam JavaScript lerem o site. Aqui ficam a
// lista das paginas e o que se monta com ela (o HTML de cada uma, o sitemap.xml, o robots.txt e o
// llms.txt); o gerarPaginas.mjs, depois do build, grava os arquivos. Tudo sai dos mesmos dados das
// telas, para nunca ficar diferente delas.
import { ENDERECO_DO_SITE } from './componentes/compartilhado/enderecoDoSite'
import { DESCRICAO_DO_SITE, NOME_DO_SITE } from './componentes/compartilhado/site'
import { REGISTROS, registrosDaSecao } from './componentes/registros/registrosDados'
import { SECOES } from './componentes/registros/secoesDados'
import { DESCRICAO_SOBRE_MIM, TITULO_SOBRE_MIM } from './componentes/sobreMim/sobreMimDados'
import { ROTA_INICIO, ROTA_SOBRE_MIM, rotaDoRegistro } from './rotas'

export type Pagina = {
  rota: string
  // Nome da pagina na previa de link (og:title) e no llms.txt. O titulo da aba e sempre o do site.
  nome: string
  // Resumo da pagina para buscadores e previas de link.
  descricao: string
  // Data do registro (AAAA-MM-DD), para o sitemap. So as paginas de registro tem.
  data?: string
  // A parte que a tela baixa a parte (lazy) e que a pagina gerada ja traz no <head> (ver
  // recursosDaParte): a tela de registro, ou o texto em Markdown dos shower thoughts que abrem na lista.
  parte?: Parte
}

// Todas as paginas do site: o inicio, a lista de cada secao, cada registro e About me.
export const PAGINAS: Pagina[] = [
  { rota: ROTA_INICIO, nome: NOME_DO_SITE, descricao: DESCRICAO_DO_SITE, parte: 'texto' },
  ...SECOES.map(({ rota, titulo, descricao, abreNaLista }) => ({
    rota,
    nome: titulo,
    descricao,
    ...(abreNaLista ? { parte: 'texto' as const } : {}),
  })),
  ...REGISTROS.map(({ secao, slug, titulo, resumo, data }) => ({
    rota: rotaDoRegistro(secao, slug),
    nome: titulo,
    descricao: resumo,
    data,
    parte: 'registro' as const,
  })),
  { rota: ROTA_SOBRE_MIM, nome: TITULO_SOBRE_MIM, descricao: DESCRICAO_SOBRE_MIM },
]

// A pagina de qualquer endereco que nao existe (a Vercel a serve com o status 404). Fica fora das
// buscas e do sitemap.
export const PAGINA_NAO_ENCONTRADA: Pagina = {
  rota: '/404',
  nome: 'Página não encontrada',
  descricao: DESCRICAO_DO_SITE,
}

export function enderecoCompleto(rota: string): string {
  return rota === ROTA_INICIO ? `${ENDERECO_DO_SITE}/` : `${ENDERECO_DO_SITE}${rota}`
}

// O arquivo de cada pagina em dist: / em index.html, /posts em posts.html e /posts/<slug> em
// posts/<slug>.html. A Vercel serve cada um sem o .html no endereco (cleanUrls no vercel.json).
export function arquivoDaPagina(rota: string): string {
  return rota === ROTA_INICIO ? 'index.html' : `${rota.slice(1)}.html`
}

function escaparHtml(texto: string): string {
  return texto.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

// Troca um trecho do index.html do build e para o build se ele nao estiver la (o index.html mudou e
// a pagina sairia sem a descricao, sem o endereco ou sem o conteudo).
function trocar(html: string, procurado: string | RegExp, novo: string): string {
  const achou = typeof procurado === 'string' ? html.includes(procurado) : procurado.test(html)
  if (!achou) {
    throw new Error(`Trecho não encontrado no index.html do build: ${procurado}`)
  }
  return html.replace(procurado, () => novo)
}

// Um arquivo do build no manifesto do Vite (dist/.vite/manifest.json, do vite build --manifest): o
// JavaScript, o CSS dele e os outros arquivos que ele importa (as chaves do manifesto).
export type ArquivoDoBuild = { file: string; name?: string; css?: string[]; imports?: string[] }

// As partes que o App baixa a parte (lazy): o arquivo de cada uma e o nome do pedaco do build. Uma
// parte que tambem e importada por outra (o texto, pela tela de registro) vira um pedaco compartilhado,
// que o manifesto guarda pelo nome do arquivo gerado (_textoMarkdown-<hash>.js), e nao pelo caminho.
const PARTES = {
  registro: { caminho: 'src/telas/registro/index.tsx', nome: 'registro' },
  texto: { caminho: 'src/componentes/registros/textoMarkdown/index.tsx', nome: 'textoMarkdown' },
} as const

export type Parte = keyof typeof PARTES

// A chave da parte no manifesto: o caminho do arquivo ou, no pedaco compartilhado, o JavaScript com o
// nome dela.
function chaveDaParte(manifesto: Record<string, ArquivoDoBuild>, parte: Parte): string {
  const { caminho, nome } = PARTES[parte]
  const chave =
    caminho in manifesto
      ? caminho
      : Object.keys(manifesto).find((outra) => manifesto[outra].name === nome && manifesto[outra].file.endsWith('.js'))
  if (!chave) {
    throw new Error(`A parte ${parte} (${caminho}) não está no manifesto do build.`)
  }
  return chave
}

// O arquivo principal do site, que o index.html ja traz.
const ENTRADA = 'index.html'

// As marcacoes do <head> que trazem uma parte baixada a parte junto com a pagina: o CSS dela e o dos
// arquivos que ela importa (o texto, o codigo, a barra de progresso), para a pagina gerada ja chegar
// com ele, e o JavaScript, para o navegador baixa-lo junto com o do site em vez de so depois dele.
export function recursosDaParte(manifesto: Record<string, ArquivoDoBuild>, parte: Parte): string[] {
  const css: string[] = []
  const js: string[] = []
  const vistos = new Set<string>()

  function juntar(chave: string) {
    const arquivo = manifesto[chave]
    if (chave === ENTRADA || vistos.has(chave) || !arquivo) {
      return
    }
    vistos.add(chave)
    css.push(...(arquivo.css ?? []))
    js.push(arquivo.file)
    ;(arquivo.imports ?? []).forEach(juntar)
  }
  juntar(chaveDaParte(manifesto, parte))

  return [
    ...[...new Set(css)].map((arquivo) => `<link rel="stylesheet" crossorigin href="/${escaparHtml(arquivo)}">`),
    ...js.map((arquivo) => `<link rel="modulepreload" crossorigin href="/${escaparHtml(arquivo)}">`),
  ]
}

// O HTML de uma pagina: o index.html do build com a descricao, o endereco e a previa de link dela e,
// dentro do #root, o conteudo da tela. O titulo da aba fica o do site. O data-rota diz ao main.tsx de
// qual endereco e o conteudo, para o React assumir a pagina em vez de desenhar de novo. A pagina nao
// encontrada fica fora das buscas, sem endereco e sem data-rota (serve qualquer endereco, e o React
// desenha a tela de novo). Os recursos vao no fim do <head> (ver recursosDaParte).
export function montarHtml(
  modelo: string,
  pagina: Pagina,
  conteudo: string,
  { indexar = true, recursos = [] }: { indexar?: boolean; recursos?: string[] } = {},
): string {
  const nome = escaparHtml(pagina.nome)
  const descricao = escaparHtml(pagina.descricao)
  const endereco = escaparHtml(enderecoCompleto(pagina.rota))
  const raiz = indexar ? `<div id="root" data-rota="${escaparHtml(pagina.rota)}">` : '<div id="root">'

  let html = modelo
  html = trocar(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${descricao}" />`)
  html = trocar(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    indexar ? `<link rel="canonical" href="${endereco}" />` : '<meta name="robots" content="noindex" />',
  )
  html = trocar(html, /\n\s*<meta property="og:url" content="[^"]*" \/>/, indexar ? `\n    <meta property="og:url" content="${endereco}" />` : '')
  html = trocar(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${nome}" />`)
  html = trocar(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${descricao}" />`)
  html = trocar(html, '<div id="root"></div>', `${raiz}${conteudo}</div>`)
  if (recursos.length > 0) {
    html = trocar(html, /\n *<\/head>/, `${recursos.map((recurso) => `\n    ${recurso}`).join('')}\n  </head>`)
  }
  return html
}

// A lista de todas as paginas para os buscadores (https://www.sitemaps.org), com a data de cada
// registro.
export function montarSitemap(): string {
  const enderecos = PAGINAS.map(({ rota, data }) => {
    const ultimaMudanca = data ? `<lastmod>${data}</lastmod>` : ''
    return `  <url><loc>${escaparHtml(enderecoCompleto(rota))}</loc>${ultimaMudanca}</url>`
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...enderecos,
    '</urlset>',
    '',
  ].join('\n')
}

// Buscadores e IAs podem ler o site inteiro; o sitemap diz onde estao as paginas.
export function montarRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${ENDERECO_DO_SITE}/sitemap.xml`, ''].join('\n')
}

// Guia do site para IAs, no formato do llms.txt (https://llmstxt.org): o que e o site e o endereco
// de cada pagina, em Markdown. Uma secao sem registros publicados fica de fora.
export function montarLlmsTxt(): string {
  const telas = [
    ...SECOES.map(({ rota, titulo, descricao }) => `- [${titulo}](${enderecoCompleto(rota)}): ${descricao}`),
    `- [${TITULO_SOBRE_MIM}](${enderecoCompleto(ROTA_SOBRE_MIM)}): ${DESCRICAO_SOBRE_MIM}`,
  ]
  const secoes = SECOES.flatMap(({ id, titulo }) => {
    const registros = registrosDaSecao(id)
    if (registros.length === 0) {
      return []
    }
    return [
      `## ${titulo}`,
      '',
      ...registros.map(
        ({ secao, slug, titulo: tituloDoRegistro, resumo, data }) =>
          `- [${tituloDoRegistro}](${enderecoCompleto(rotaDoRegistro(secao, slug))}) (${data}): ${resumo}`,
      ),
      '',
    ]
  })

  return [
    `# ${NOME_DO_SITE}`,
    '',
    `> ${DESCRICAO_DO_SITE}`,
    '',
    'Cada página abaixo traz o texto completo no próprio HTML.',
    '',
    '## Páginas',
    '',
    ...telas,
    '',
    ...secoes,
  ].join('\n')
}
