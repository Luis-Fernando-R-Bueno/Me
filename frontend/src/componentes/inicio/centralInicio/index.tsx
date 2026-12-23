import { Link } from 'react-router-dom'
import { ROTA_SOBRE_MIM } from '../../../rotas'
import Sumario from '../../compartilhado/sumario'
import SecaoDaInicio from '../../registros/secaoDaInicio'
import { registrosDaSecao } from '../../registros/registrosDados'
import { contagemDaSecao, idNaInicio, SECOES } from '../../registros/secoesDados'
import { COR_SOBRE_MIM, ICONE_SOBRE_MIM, RESUMO_SOBRE_MIM, TITULO_SOBRE_MIM } from '../../sobreMim/sobreMimDados'
import './styles.css'

// O meio da pagina inicial, como a Ajuda do Divulga: os cartoes das secoes (com quantos registros cada
// uma tem) e do About me e, embaixo, o sumario fixo a esquerda e as secoes com os mais recentes a
// direita. A busca fica na pagina de cada secao (registros/buscaNaSecao).
function CentralInicio() {
  const secoes = SECOES.map((secao) => ({ secao, registros: registrosDaSecao(secao.id) }))

  return (
    <div className="conteudo central-inicio">
      <nav className="central-inicio__cartoes" aria-label="Seções">
        <ul>
          {secoes.map(({ secao, registros }) => (
            <li key={secao.id}>
              <a href={`#${idNaInicio(secao)}`} className={`central-inicio__cartao cor-${secao.cor}`}>
                <span className="central-inicio__cartao-icone" aria-hidden="true">
                  <secao.Icone size={22} strokeWidth={2} />
                </span>
                <span className="central-inicio__cartao-titulo">{secao.titulo}</span>
                <span className="central-inicio__cartao-detalhe">{contagemDaSecao(secao, registros.length)}</span>
              </a>
            </li>
          ))}
          <li>
            <Link to={ROTA_SOBRE_MIM} className={`central-inicio__cartao cor-${COR_SOBRE_MIM}`}>
              <span className="central-inicio__cartao-icone" aria-hidden="true">
                <ICONE_SOBRE_MIM size={22} strokeWidth={2} />
              </span>
              <span className="central-inicio__cartao-titulo">{TITULO_SOBRE_MIM}</span>
              <span className="central-inicio__cartao-detalhe">{RESUMO_SOBRE_MIM}</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="central-inicio__grade">
        <Sumario
          rotulo="Nesta página"
          itens={secoes.map(({ secao, registros }) => ({
            id: idNaInicio(secao),
            titulo: secao.titulo,
            cor: secao.cor,
            Icone: secao.Icone,
            contagem: registros.length,
          }))}
        />
        <div className="central-inicio__partes">
          {secoes.map(({ secao, registros }) => (
            <SecaoDaInicio key={secao.id} secao={secao} registros={registros} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default CentralInicio
