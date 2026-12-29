import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ITENS_DO_MENU, itemAtivo } from '../../utils/marcacaoMenu'
import useMenuAcompanhaFundo from '../../hooks/useMenuAcompanhaFundo'
import './styles.css'

// O topo de todas as paginas, fixo ao rolar: so o menu, no centro, cada item numa forma branca de
// cantos arredondados (a primeira inclinada para um lado, a do meio mais estreita embaixo e a ultima
// inclinada para o outro, como um leque), com a secao atual em negrito (aria-current). O nome do site
// e os perfis do autor (Instagram e GitHub) ficam so no rodape. Com acompanhaFundo (na pagina
// inicial), o menu fica sem fundo, e os blocos passam por baixo dele (useMenuAcompanhaFundo).
type CabecalhoProps = {
  acompanhaFundo?: boolean
}

function Cabecalho({ acompanhaFundo = false }: CabecalhoProps) {
  const { pathname } = useLocation()
  const menu = useRef<HTMLElement>(null)
  useMenuAcompanhaFundo(menu, acompanhaFundo)

  return (
    <header ref={menu} className="cabecalho">
      <div className="conteudo cabecalho__barra">
        <nav className="cabecalho__menu" aria-label="Principal">
          {ITENS_DO_MENU.map(({ nome, rota }) => (
            <Link
              key={rota}
              className="cabecalho__item"
              to={rota}
              aria-current={itemAtivo(rota, pathname) ? 'page' : undefined}
              data-texto={nome}
            >
              <span className="cabecalho__forma" aria-hidden="true" />
              {nome}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
