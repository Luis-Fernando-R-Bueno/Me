// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { useRef } from 'react'
import useMenuAcompanhaFundo, { paletaSobOMenu } from '.'

// Um menu e um bloco escuro embaixo, como no rascunho da pagina inicial.
function montarPagina() {
  document.body.innerHTML = `
    <header id="menu"><a id="link">Posts</a></header>
    <section id="bloco" data-menu-paleta="escura">
      <div id="palco"><p id="texto">Oi</p><span id="capa"></span></div>
    </section>
    <section id="abertura"><h1 id="titulo">Ola</h1></section>`
  const pegar = (id: string) => document.getElementById(id)!
  return {
    menu: pegar('menu'),
    link: pegar('link'),
    bloco: pegar('bloco'),
    palco: pegar('palco'),
    texto: pegar('texto'),
    capa: pegar('capa'),
    abertura: pegar('abertura'),
    titulo: pegar('titulo'),
  }
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('paletaSobOMenu', () => {
  it('pula o proprio menu e pega a paleta do bloco em que esta o elemento de baixo', () => {
    const { menu, link, bloco, palco, texto } = montarPagina()

    expect(paletaSobOMenu([link, menu, texto, palco, bloco, document.body], menu)).toBe('escura')
  })

  it('fora de um bloco, nenhuma paleta', () => {
    const { menu, titulo, abertura } = montarPagina()

    expect(paletaSobOMenu([menu, titulo, abertura, document.body], menu)).toBeNull()
  })

  it('sem nada fora do menu, nenhuma paleta', () => {
    const { menu, link } = montarPagina()

    expect(paletaSobOMenu([link, menu], menu)).toBeNull()
  })

  it('ignora uma paleta que nao existe', () => {
    const { menu, bloco, capa } = montarPagina()
    bloco.setAttribute('data-menu-paleta', 'roxa')

    expect(paletaSobOMenu([capa, bloco], menu)).toBeNull()
  })
})

function Menu({ ativo }: { ativo: boolean }) {
  const menu = useRef<HTMLElement>(null)
  useMenuAcompanhaFundo(menu, ativo)
  return <header ref={menu} className="cabecalho" data-testid="menu" />
}

describe('useMenuAcompanhaFundo', () => {
  const original = document.elementsFromPoint

  afterEach(() => {
    document.elementsFromPoint = original
  })

  it('tira o fundo do menu e poe a paleta do bloco embaixo, e tira tudo ao desligar', () => {
    const bloco = document.createElement('section')
    bloco.setAttribute('data-menu-paleta', 'clara')
    document.body.append(bloco)
    document.elementsFromPoint = () => [bloco]

    const { getByTestId, rerender } = render(<Menu ativo />)
    const menu = getByTestId('menu')
    expect(menu).toHaveAttribute('data-acompanha-fundo')
    expect(menu).toHaveClass('cabecalho', 'paleta-clara')
    expect(menu).not.toHaveClass('paleta-escura')

    rerender(<Menu ativo={false} />)
    expect(menu).not.toHaveAttribute('data-acompanha-fundo')
    expect(menu.className).toBe('cabecalho')
  })

  it('desligado, o menu fica como sempre', () => {
    document.elementsFromPoint = () => []

    const { getByTestId } = render(<Menu ativo={false} />)

    expect(getByTestId('menu')).not.toHaveAttribute('data-acompanha-fundo')
  })
})
