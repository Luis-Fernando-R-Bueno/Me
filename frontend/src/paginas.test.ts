import { ENDERECO_DO_SITE } from './componentes/compartilhado/enderecoDoSite'
import { NOME_DO_SITE } from './componentes/compartilhado/site'
import { REGISTROS } from './componentes/registros/registrosDados'
import {
  PAGINAS,
  PAGINA_NAO_ENCONTRADA,
  arquivoDaPagina,
  montarHtml,
  montarLlmsTxt,
  montarRobotsTxt,
  montarSitemap,
  recursosDaParte,
  type Pagina,
} from './paginas'
import { rotaDoRegistro } from './rotas'

// O essencial do index.html do build: os trechos que cada pagina troca.
const MODELO = `<!doctype html>
<html lang="pt-br">
  <head>
    <title>Luis Fernando Rodrigues Bueno</title>
    <meta name="description" content="Site pessoal." />
    <link rel="canonical" href="https://exemplo.com/" />
    <meta property="og:url" content="https://exemplo.com/" />
    <meta property="og:title" content="Luis Fernando Rodrigues Bueno" />
    <meta property="og:description" content="Site pessoal." />
    <script type="module" crossorigin src="/assets/index-abc.js"></script>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`

const PAGINA: Pagina = { rota: '/posts/um-post', nome: 'Um post', descricao: 'O resumo do post.' }

describe('PAGINAS', () => {
  it('tem o inicio, as secoes, cada registro e About me, sem endereco repetido', () => {
    const rotas = PAGINAS.map(({ rota }) => rota)

    expect(rotas).toHaveLength(REGISTROS.length + 4)
    expect(new Set(rotas).size).toBe(rotas.length)
    expect(rotas).toEqual(expect.arrayContaining(['/', '/posts', '/shower-thought', '/about-me']))
    for (const { secao, slug } of REGISTROS) {
      expect(rotas).toContain(rotaDoRegistro(secao, slug))
    }
  })

  it('cada pagina tem nome e descricao, e so os registros tem data', () => {
    for (const { rota, nome, descricao, data } of PAGINAS) {
      expect(nome.trim()).not.toBe('')
      expect(descricao.trim()).not.toBe('')
      expect(data !== undefined).toBe(REGISTROS.some(({ secao, slug }) => rotaDoRegistro(secao, slug) === rota))
    }
  })

  it.runIf(REGISTROS.length > 0)('o registro tem o titulo como nome e o resumo como descricao', () => {
    const [registro] = REGISTROS
    const pagina = PAGINAS.find(({ rota }) => rota === rotaDoRegistro(registro.secao, registro.slug))

    expect(pagina).toEqual({
      rota: rotaDoRegistro(registro.secao, registro.slug),
      nome: registro.titulo,
      descricao: registro.resumo,
      data: registro.data,
      parte: 'registro',
    })
  })
})

describe('arquivoDaPagina', () => {
  it('grava o inicio em index.html e as outras pelo endereco, com .html', () => {
    expect(arquivoDaPagina('/')).toBe('index.html')
    expect(arquivoDaPagina('/posts')).toBe('posts.html')
    expect(arquivoDaPagina('/posts/um-post')).toBe('posts/um-post.html')
    expect(arquivoDaPagina('/about-me')).toBe('about-me.html')
  })
})

describe('montarHtml', () => {
  it('poe a descricao, o endereco, a previa de link e o conteudo da pagina, e deixa o titulo da aba', () => {
    const html = montarHtml(MODELO, PAGINA, '<main>texto do post</main>')

    expect(html).toContain(`<title>${NOME_DO_SITE}</title>`)
    expect(html).toContain('<meta name="description" content="O resumo do post." />')
    expect(html).toContain(`<link rel="canonical" href="${ENDERECO_DO_SITE}/posts/um-post" />`)
    expect(html).toContain(`<meta property="og:url" content="${ENDERECO_DO_SITE}/posts/um-post" />`)
    expect(html).toContain('<meta property="og:title" content="Um post" />')
    expect(html).toContain('<meta property="og:description" content="O resumo do post." />')
    expect(html).toContain('<div id="root" data-rota="/posts/um-post"><main>texto do post</main></div>')
    expect(html).not.toContain('noindex')
    expect(html).not.toContain('exemplo.com')
  })

  it('escapa aspas e sinais de tag no nome e na descricao', () => {
    const html = montarHtml(MODELO, { rota: '/x', nome: 'A <b> "c"', descricao: 'd & e' }, '')

    expect(html).toContain('content="A &lt;b&gt; &quot;c&quot;"')
    expect(html).toContain('content="d &amp; e"')
  })

  it('deixa a pagina nao encontrada fora das buscas, sem endereco e sem data-rota', () => {
    const html = montarHtml(MODELO, PAGINA_NAO_ENCONTRADA, '<p>não encontrada</p>', { indexar: false })

    expect(html).toContain('<meta name="robots" content="noindex" />')
    expect(html).not.toContain('canonical')
    expect(html).not.toContain('og:url')
    expect(html).toContain('<div id="root"><p>não encontrada</p></div>')
  })

  it('poe os recursos no fim do <head>', () => {
    const html = montarHtml(MODELO, PAGINA, '', { recursos: ['<link rel="stylesheet" href="/a.css">'] })

    expect(html).toContain('    <link rel="stylesheet" href="/a.css">\n  </head>')
  })

  it('para o build se o index.html nao tiver o #root vazio ou o link canonico', () => {
    expect(() => montarHtml(MODELO.replace('<div id="root"></div>', ''), PAGINA, '')).toThrow(/não encontrado/)
    expect(() => montarHtml(MODELO.replace(/<link rel="canonical"[^>]*>/, ''), PAGINA, '')).toThrow(/não encontrado/)
  })
})

describe('recursosDaParte', () => {
  const manifesto = {
    'index.html': { file: 'assets/index-abc.js', css: ['assets/index-abc.css'] },
    'src/telas/registro/index.tsx': {
      file: 'assets/registro-def.js',
      css: ['assets/registro-def.css'],
      imports: ['index.html', '_textoMarkdown-ghi.js'],
    },
    // O texto, importado pela tela de registro e pelas listas, vira um pedaco compartilhado.
    '_textoMarkdown-ghi.js': {
      file: 'assets/texto-ghi.js',
      name: 'textoMarkdown',
      css: ['assets/texto-ghi.css'],
      imports: ['index.html'],
    },
  }

  it('traz o CSS e o JavaScript da tela de registro e do texto que ela importa, sem os do site', () => {
    expect(recursosDaParte(manifesto, 'registro')).toEqual([
      '<link rel="stylesheet" crossorigin href="/assets/registro-def.css">',
      '<link rel="stylesheet" crossorigin href="/assets/texto-ghi.css">',
      '<link rel="modulepreload" crossorigin href="/assets/registro-def.js">',
      '<link rel="modulepreload" crossorigin href="/assets/texto-ghi.js">',
    ])
  })

  it('traz so o texto para as paginas com shower thoughts que abrem na lista', () => {
    expect(recursosDaParte(manifesto, 'texto')).toEqual([
      '<link rel="stylesheet" crossorigin href="/assets/texto-ghi.css">',
      '<link rel="modulepreload" crossorigin href="/assets/texto-ghi.js">',
    ])
  })

  it('para o build se a parte nao estiver no manifesto', () => {
    expect(() => recursosDaParte({ 'index.html': { file: 'assets/index-abc.js' } }, 'registro')).toThrow(/manifesto/)
  })
})

describe('PAGINAS e as partes baixadas a parte', () => {
  it('a pagina inicial e a lista de Shower thought trazem o texto; cada registro, a tela dele', () => {
    const parte = (rota: string) => PAGINAS.find((pagina) => pagina.rota === rota)?.parte
    expect([parte('/'), parte('/shower-thought'), parte('/posts'), parte('/about-me')]).toEqual(['texto', 'texto', undefined, undefined])
    expect(PAGINAS.filter(({ data }) => data).every((pagina) => pagina.parte === 'registro')).toBe(true)
  })
})

describe('arquivos para buscadores e IAs', () => {
  it('o sitemap lista todas as paginas, com o endereco completo e a data dos registros, e nao a nao encontrada', () => {
    const sitemap = montarSitemap()

    expect(sitemap.match(/<loc>/g)).toHaveLength(PAGINAS.length)
    expect(sitemap.match(/<lastmod>/g) ?? []).toHaveLength(REGISTROS.length)
    expect(sitemap).toContain(`<loc>${ENDERECO_DO_SITE}/</loc>`)
    expect(sitemap).not.toContain('404')
  })

  it('o robots.txt libera o site inteiro e aponta o sitemap', () => {
    const robots = montarRobotsTxt()

    expect(robots).toContain('User-agent: *\nAllow: /')
    expect(robots).not.toContain('Disallow')
    expect(robots).toContain(`Sitemap: ${ENDERECO_DO_SITE}/sitemap.xml`)
  })

  it('o llms.txt traz as paginas e o link de cada registro', () => {
    const llms = montarLlmsTxt()

    expect(llms.startsWith(`# ${NOME_DO_SITE}\n`)).toBe(true)
    expect(llms).toContain(`[About me](${ENDERECO_DO_SITE}/about-me)`)
    for (const { secao, slug, titulo } of REGISTROS) {
      expect(llms).toContain(`[${titulo}](${ENDERECO_DO_SITE}${rotaDoRegistro(secao, slug)})`)
    }
  })
})
