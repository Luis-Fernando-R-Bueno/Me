import { useEffect, type RefObject } from 'react'

// O menu que acompanha o fundo, como o do vap (wearevap.com): sem fundo, os blocos passam por baixo
// dele junto com a rolagem, sem o menu mudar de cor antes; so o nome do site troca para a
// paleta do bloco que esta no meio do menu (os itens continuam iguais), para continuar legivel (data-menu-paleta="clara" ou "escura"
// no bloco; as classes .paleta-clara e .paleta-escura vem do estilos/global.css). Fora de um bloco, as
// cores da pagina. So no rascunho da pagina inicial (layoutPrincipal).

export type Paleta = 'clara' | 'escura'

export const ATRIBUTO_PALETA = 'data-menu-paleta'
// No menu: o atributo que tira o fundo dele (cabecalho/styles.css).
export const ATRIBUTO_ACOMPANHA = 'data-acompanha-fundo'

const CLASSES: Record<Paleta, string> = { clara: 'paleta-clara', escura: 'paleta-escura' }

// A paleta do que esta embaixo do menu, a partir dos elementos de um ponto dele (do de cima para o de
// baixo, como o document.elementsFromPoint devolve): a do bloco (data-menu-paleta) em que esta o
// primeiro elemento fora do menu. Fora de um bloco, nenhuma.
export function paletaSobOMenu(elementos: Element[], menu: Element): Paleta | null {
  const valor = elementos
    .find((elemento) => !menu.contains(elemento))
    ?.closest(`[${ATRIBUTO_PALETA}]`)
    ?.getAttribute(ATRIBUTO_PALETA)
  return valor === 'clara' || valor === 'escura' ? valor : null
}

// Liga o menu ao fundo enquanto ativo: confere o que esta no meio dele a cada rolagem (uma vez por
// quadro) e ao mudar o tamanho da janela. Ao desligar, o menu volta ao normal.
export default function useMenuAcompanhaFundo(menu: RefObject<HTMLElement | null>, ativo: boolean) {
  useEffect(() => {
    const elemento = menu.current
    if (!ativo || !elemento || typeof document.elementsFromPoint !== 'function') {
      return
    }

    let quadro = 0
    const atualizar = () => {
      quadro = 0
      const caixa = elemento.getBoundingClientRect()
      const paleta = paletaSobOMenu(document.elementsFromPoint(window.innerWidth / 2, caixa.top + caixa.height / 2), elemento)
      elemento.classList.toggle(CLASSES.clara, paleta === 'clara')
      elemento.classList.toggle(CLASSES.escura, paleta === 'escura')
    }
    const pedir = () => {
      if (!quadro) {
        quadro = requestAnimationFrame(atualizar)
      }
    }

    elemento.setAttribute(ATRIBUTO_ACOMPANHA, '')
    atualizar()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)

    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      elemento.removeAttribute(ATRIBUTO_ACOMPANHA)
      elemento.classList.remove(CLASSES.clara, CLASSES.escura)
    }
  }, [menu, ativo])
}
