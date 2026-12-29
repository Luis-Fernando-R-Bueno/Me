import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ENDERECO_DO_SITE } from '../../dados/enderecoDoSite'
import { DESCRICAO_DO_SITE } from '../../dados/site'

// A tag do <head> com o atributo pedido, criada quando ainda nao existe.
function tagDoHead(seletor: string, criar: () => HTMLElement): HTMLElement {
  return document.head.querySelector<HTMLElement>(seletor) ?? document.head.appendChild(criar())
}

// Troca, para a tela atual, a descricao para buscadores (a da tela ou, sem ela, a do site) e o link
// canonico. O titulo da aba nao muda: fica sempre o nome do site (index.html).
function useDadosPagina(descricao?: string) {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    tagDoHead('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }))
      .setAttribute('content', descricao ?? DESCRICAO_DO_SITE)

    tagDoHead('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
      .setAttribute('href', `${ENDERECO_DO_SITE}${pathname}`)
  }, [descricao, pathname])
}

export default useDadosPagina
