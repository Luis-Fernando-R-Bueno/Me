import { useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import { ITENS_DO_MENU, itemAtivo } from '../marcacaoMenu'
import { NOME_CURTO } from '../site'
import useMenuAcompanhaFundo from '../useMenuAcompanhaFundo'
import './styles.css'

// O topo de todas as paginas, fixo ao rolar: o nome (link para o inicio) a esquerda, o menu das
// secoes no centro, cada uma numa forma branca de cantos arredondados (a primeira inclinada para um
// lado, a do meio mais estreita embaixo e a ultima inclinada para o outro, como um leque), com a secao
// atual em negrito (aria-current). Os
// perfis do autor (Instagram e GitHub) ficam so no rodape. Com acompanhaFundo (no rascunho da pagina
// inicial), o menu fica sem fundo, e os blocos passam por baixo dele; em cima de um bloco claro, o
// nome fica escuro (os itens continuam brancos, com o texto escuro).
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
        <Link className="cabecalho__marca" to={ROTA_INICIO}>
          {NOME_CURTO}
        </Link>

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
