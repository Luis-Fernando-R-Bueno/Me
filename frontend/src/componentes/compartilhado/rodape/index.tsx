import { Link } from 'react-router-dom'
import LinkExterno from '../linkExterno'
import LogoRede from '../logoRede'
import { ITENS_DO_MENU } from '../marcacaoMenu'
import { REDES_DO_AUTOR } from '../redesDados'
import { AUTOR_DO_SITE, DESCRICAO_DO_SITE, NOME_CURTO } from '../site'
import './styles.css'

// O fim de todas as paginas: o nome grande, de ponta a ponta, a descricao do site, as paginas do menu,
// os perfis do autor e, embaixo, o ano atual com o autor.
function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo">
        <div className="rodape__letreiro" aria-hidden="true">
          <span className="rodape__letreiro-nome">{NOME_CURTO}.</span>
        </div>

        <div className="rodape__grade">
          <p className="rodape__descricao">{DESCRICAO_DO_SITE}</p>

          <nav aria-labelledby="rodape-paginas">
            <h2 className="rodape__titulo" id="rodape-paginas">
              Páginas
            </h2>
            <ul className="rodape__links">
              {ITENS_DO_MENU.map(({ nome, rota }) => (
                <li key={rota}>
                  <Link to={rota}>{nome}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="rodape__titulo">Redes</h2>
            <ul className="rodape__links">
              {REDES_DO_AUTOR.map((rede) => (
                <li key={rede.nome}>
                  <LinkExterno href={rede.endereco} className="rodape__rede" aria-label={`${rede.nome}: ${rede.usuario}`}>
                    <LogoRede rede={rede} tamanho={16} />
                    {rede.usuario}
                  </LinkExterno>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="rodape__base">
          © {new Date().getFullYear()} {AUTOR_DO_SITE}
        </p>
      </div>
    </footer>
  )
}

export default Rodape
