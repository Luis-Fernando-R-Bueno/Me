import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import LinkExterno from '../linkExterno'
import LogoRede from '../logoRede'
import { ITENS_DO_MENU, itemAtivo } from '../marcacaoMenu'
import { REDES_DO_AUTOR } from '../redesDados'
import { NOME_CURTO } from '../site'
import './styles.css'

// O topo de todas as paginas, fixo ao rolar: o nome (link para o inicio) a esquerda, o menu das
// secoes no centro, com a secao atual marcada (aria-current), e os perfis do autor a direita, em
// botoes, o ultimo preenchido.
function Cabecalho() {
  const { pathname } = useLocation()

  return (
    <header className="cabecalho">
      <div className="conteudo cabecalho__barra">
        <Link className="cabecalho__marca" to={ROTA_INICIO}>
          {NOME_CURTO}
        </Link>

        <nav className="cabecalho__menu" aria-label="Principal">
          {ITENS_DO_MENU.map(({ nome, rota }) => (
            <Link key={rota} className="cabecalho__item" to={rota} aria-current={itemAtivo(rota, pathname) ? 'page' : undefined}>
              {nome}
            </Link>
          ))}
        </nav>

        <div className="cabecalho__redes">
          {REDES_DO_AUTOR.map((rede, posicao) => (
            <LinkExterno
              key={rede.nome}
              href={rede.endereco}
              className={`botao cabecalho__rede ${posicao === REDES_DO_AUTOR.length - 1 ? 'botao--primario' : 'botao--secundario'}`}
              title={`${rede.nome}: ${rede.usuario}`}
            >
              <LogoRede rede={rede} tamanho={16} />
              <span className="cabecalho__rede-nome">{rede.nome}</span>
            </LinkExterno>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Cabecalho
