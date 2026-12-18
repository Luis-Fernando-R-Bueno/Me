import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import { ITENS_DO_MENU, itemAtivo } from '../marcacaoMenu'
import { NOME_CURTO } from '../site'
import './styles.css'

// O topo de todas as paginas: o nome curto (link para o inicio) e o menu das secoes, com a secao
// atual marcada (aria-current). Na pagina inicial o nome nao aparece: ele ja vem em destaque logo
// abaixo, na apresentacao.
function Cabecalho() {
  const { pathname } = useLocation()

  return (
    <header className="cabecalho">
      {pathname !== ROTA_INICIO && (
        <Link className="cabecalho__nome" to={ROTA_INICIO}>
          {NOME_CURTO}
        </Link>
      )}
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
