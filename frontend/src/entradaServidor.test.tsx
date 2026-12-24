// @vitest-environment jsdom
import { act } from '@testing-library/react'
import { StrictMode } from 'react'
import { hydrateRoot, type Root } from 'react-dom/client'
import { prerender } from 'react-dom/static'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { REGISTROS } from './componentes/registros/registrosDados'
import { desenharPagina } from './entradaServidor'
import { rotaDoRegistro } from './rotas'

const raizesAbertas: Root[] = []

afterEach(() => {
  raizesAbertas.splice(0).forEach((raiz) => act(() => raiz.unmount()))
  document.body.innerHTML = ''
})

// Faz o que o site publicado faz: o HTML gerado no build dentro do #root e o React assumindo a
// pagina (hydrate). Devolve as diferencas que o React achou entre o HTML e o que ele desenharia.
async function assumirPagina(rota: string): Promise<string[]> {
  const conteudo = await desenharPagina(rota)
  // No build, o HTML e desenhado em outro processo; aqui, no mesmo do navegador simulado. Depois de
  // uma tela com parte baixada a parte (Suspense), o prerender deixa o contexto do roteador preso, e o
  // React do navegador acharia um roteador dentro do outro. Um prerender vazio o devolve ao inicio.
  await prerender(<></>)
  window.history.replaceState(null, '', rota)
  const elemento = document.createElement('div')
  elemento.id = 'root'
  elemento.innerHTML = conteudo
  document.body.append(elemento)

  const diferencas: string[] = []
  const console_error = vi.spyOn(console, 'error').mockImplementation((...partes: unknown[]) => {
    const mensagem = partes.map(String).join(' ')
    if (/hydrat|didn't match|did not match/i.test(mensagem)) {
      diferencas.push(mensagem)
    }
  })

  await act(async () => {
    raizesAbertas.push(
      hydrateRoot(
        elemento,
        <StrictMode>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </StrictMode>,
        { onRecoverableError: (erro) => diferencas.push(String(erro)) },
      ),
    )
    // A tela de registro chega a parte (lazy): o React so a assume depois de baixa-la.
    await vi.dynamicImportSettled()
  })
  console_error.mockRestore()

  return diferencas
}

const ROTAS_DOS_REGISTROS = REGISTROS.map(({ secao, slug }) => rotaDoRegistro(secao, slug))

describe('desenharPagina', () => {
  it.runIf(REGISTROS.length > 0)('escreve no HTML o titulo, o resumo e o texto do registro', async () => {
    const [registro] = REGISTROS
    const html = await desenharPagina(rotaDoRegistro(registro.secao, registro.slug))

    expect(html).toContain(registro.titulo)
    expect(html).toContain(registro.resumo)
    // O texto ja vem convertido do Markdown, e nao o espaco vazio da tela baixada a parte.
    expect(html).toMatch(/<div class="texto-registro"><(p|h2|ul|ol|blockquote|pre)[ >]/)
    expect(html).not.toContain('<template')
  })

  it('a pagina inicial traz os shower thoughts como links, sem o texto deles', async () => {
    const html = await desenharPagina('/')

    expect(html).not.toContain('<details')
    expect(html).not.toContain('texto-registro')
  })

  it('escreve a apresentacao de About me so em portugues', async () => {
    const html = await desenharPagina('/about-me')

    expect(html).not.toContain('Hi! I')
    expect(html).toContain('Olá! Eu sou Luis Fernando Rodrigues Bueno.')
  })

  it('desenha o rascunho da pagina inicial com a frase gigante e os cartoes da espiral, numa grade', async () => {
    const html = await desenharPagina('/rascunho')

    expect(html).toContain('frase-gigante')
    expect(html).toContain('espiral-registros__cartao')
    // A espiral so se monta com o JavaScript no navegador; no HTML, os cartoes ficam numa grade.
    expect(html).not.toContain('data-espiral=')
  })

  it('desenha a pagina nao encontrada para um endereco que nao existe', async () => {
    expect(await desenharPagina('/404')).toContain('Página não encontrada')
  })
})

describe('React assumindo a pagina gerada no build', () => {
  it.each(['/', '/posts', '/shower-thought', '/about-me', ...ROTAS_DOS_REGISTROS])(
    '%s: o HTML e o React desenham igual',
    async (rota) => {
      expect(await assumirPagina(rota)).toEqual([])
    },
  )
})
