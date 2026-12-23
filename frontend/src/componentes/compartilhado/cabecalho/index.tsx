import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import BotaoTema from '../botaoTema'
import LinkExterno from '../linkExterno'
import LogoRede from '../logoRede'
import { ITENS_DO_MENU, itemAtivo } from '../marcacaoMenu'
import { REDES_DO_AUTOR } from '../redesDados'
import { NOME_CURTO } from '../site'
import './styles.css'

// O topo de todas as paginas, fixo ao rolar: o nome (link para o inicio) a esquerda, o menu das
// secoes no centro, com a secao atual em negrito (aria-current) e um sublinhado que sobe no hover, e os perfis do autor a direita, seguidos
// do botao do modo escuro. Cada perfil e um botao redondo so com a logo, que abre para a esquerda ao
// passar o mouse (ou com o foco do teclado) e mostra o nome da rede e a seta de link para fora, como o
// Minha Conta do Divulga. O nome continua na pagina, fechado, como nome do link para o leitor de tela.
// No tema claro, o ultimo perfil (o GitHub) e preenchido de preto, e o outro fica branco.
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
            <Link
              key={rota}
              className="cabecalho__item"
              to={rota}
              aria-current={itemAtivo(rota, pathname) ? 'page' : undefined}
              data-texto={nome}
            >
              {nome}
            </Link>
          ))}
        </nav>

        <div className="cabecalho__redes">
          {REDES_DO_AUTOR.map((rede, posicao) => (
            <LinkExterno
              key={rede.nome}
              href={rede.endereco}
              className={`cabecalho__rede${posicao === REDES_DO_AUTOR.length - 1 ? ' cabecalho__rede--preenchido' : ''}`}
              title={`${rede.nome}: ${rede.usuario}`}
            >
              <span className="cabecalho__rede-logo">
                <LogoRede rede={rede} tamanho={16} />
              </span>
              <span className="cabecalho__rede-revelar">
                <span className="cabecalho__rede-texto">
                  {rede.nome}
                  <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </span>
            </LinkExterno>
          ))}
          <BotaoTema />
        </div>
      </div>
    </header>
  )
}

export default Cabecalho
