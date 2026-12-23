// Depois do build (npm run build): grava em dist o HTML de cada pagina, ja com o conteudo da tela,
// a pagina nao encontrada (404.html), o sitemap.xml, o robots.txt e o llms.txt. O que vai em cada
// arquivo fica em src/paginas.ts; o desenho de cada tela vem do build do servidor (dist-ssr), feito
// antes deste script.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

// O React de producao, o mesmo do site publicado (o de desenvolvimento e mais lento e traz avisos
// so de desenvolvimento). Antes de o build do servidor carregar o React.
process.env.NODE_ENV ??= 'production'

const pastaDoSite = join(import.meta.dirname, 'dist')
const servidor = await import(pathToFileURL(join(import.meta.dirname, 'dist-ssr', 'entradaServidor.js')).href)
const modelo = await readFile(join(pastaDoSite, 'index.html'), 'utf8')

// O index.html do build e o modelo de todas as paginas, e este script o troca pela pagina inicial.
if (!modelo.includes('<div id="root"></div>')) {
  throw new Error('O dist/index.html já é a página gerada: rode o npm run build inteiro, e não só este script.')
}

// O manifesto do build (vite build --manifest) diz os arquivos da parte baixada a parte (a tela de
// registro). Ele so serve a este script: sai de dist depois
// de lido, para nao ser publicado.
const pastaDoManifesto = join(pastaDoSite, '.vite')
const manifesto = JSON.parse(await readFile(join(pastaDoManifesto, 'manifest.json'), 'utf8'))
await rm(pastaDoManifesto, { recursive: true })

async function gravar(arquivo, conteudo) {
  const caminho = join(pastaDoSite, arquivo)
  await mkdir(dirname(caminho), { recursive: true })
  await writeFile(caminho, conteudo)
}

// Cada pagina traz no <head> a parte que a tela dela baixa a parte, quando tem.
for (const pagina of servidor.PAGINAS) {
  const conteudo = await servidor.desenharPagina(pagina.rota)
  const recursos = pagina.parte ? servidor.recursosDaParte(manifesto, pagina.parte) : []
  await gravar(servidor.arquivoDaPagina(pagina.rota), servidor.montarHtml(modelo, pagina, conteudo, { recursos }))
}

const naoEncontrada = servidor.PAGINA_NAO_ENCONTRADA
await gravar(
  '404.html',
  servidor.montarHtml(modelo, naoEncontrada, await servidor.desenharPagina(naoEncontrada.rota), { indexar: false }),
)

const rascunho = servidor.PAGINA_RASCUNHO
await gravar(
  servidor.arquivoDaPagina(rascunho.rota),
  servidor.montarHtml(modelo, rascunho, await servidor.desenharPagina(rascunho.rota), { indexar: false }),
)

await gravar('sitemap.xml', servidor.montarSitemap())
await gravar('robots.txt', servidor.montarRobotsTxt())
await gravar('llms.txt', servidor.montarLlmsTxt())

console.log(`Páginas geradas: ${servidor.PAGINAS.length}, a 404 e o rascunho, com sitemap.xml, robots.txt e llms.txt.`)
