import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// A cada troca de pagina por um link, volta ao topo (o React nao recarrega a pagina, entao a
// rolagem ficaria onde estava). Ao voltar ou avancar pelo navegador, ele mesmo devolve a posicao.
function useRolagemNavegacao() {
  const { pathname } = useLocation()
  const tipo = useNavigationType()

  useLayoutEffect(() => {
    if (tipo !== 'POP') {
      window.scrollTo(0, 0)
    }
  }, [pathname, tipo])
}

export default useRolagemNavegacao
