import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import { ITENS_DO_MENU, itemAtivo } from '../marcacaoMenu'
import { NOME_DO_SITE } from '../site'
import './styles.css'

// O topo de todas as paginas: o nome do site (link para o inicio) e o menu das secoes, com a secao
// atual marcada (aria-current).
function Cabecalho() {
  const { pathname } = useLocation()

  return (
    <header className="cabecalho">
      <Link className="cabecalho__nome" to={ROTA_INICIO}>
        {NOME_DO_SITE}
      </Link>
      <nav aria-label="Principal">
        <ul className="cabecalho__menu">
          {ITENS_DO_MENU.map(({ nome, rota }) => (
            <li key={rota}>
              <Link to={rota} aria-current={itemAtivo(rota, pathname) ? 'page' : undefined}>
                {nome}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Cabecalho
