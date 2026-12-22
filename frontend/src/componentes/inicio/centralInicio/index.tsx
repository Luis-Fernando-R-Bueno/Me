import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_SOBRE_MIM } from '../../../rotas'
import CampoBusca from '../../compartilhado/campoBusca'
import { plural } from '../../compartilhado/plural'
import Sumario from '../../compartilhado/sumario'
import SecaoDaInicio from '../../registros/secaoDaInicio'
import { contagemDaSecao, idNaInicio } from '../../registros/secoesDados'
import { COR_SOBRE_MIM, ICONE_SOBRE_MIM, RESUMO_SOBRE_MIM, TITULO_SOBRE_MIM } from '../../sobreMim/sobreMimDados'
import useBuscaRegistros from '../useBuscaRegistros'
import '../../registros/grade.css'
import './styles.css'

// O meio da pagina inicial, como a Ajuda do Divulga: a busca, os cartoes das secoes (com quantos
// registros cada uma tem) e do About me e, embaixo, o sumario fixo a esquerda e as secoes com os
// mais recentes a direita. A busca filtra os registros enquanto se digita.
function CentralInicio() {
  const { busca, setBusca, buscando, secoes, total } = useBuscaRegistros()
  const termo = busca.trim()

  return (
    <div className="conteudo central-inicio">
      <CampoBusca
        id="inicio-busca"
        rotulo="Buscar nos posts e nas ideias"
        placeholder="Busque um post ou uma ideia"
        valor={busca}
        aoAlterar={setBusca}
      />

      {/* Sempre presente, para o leitor de tela anunciar o resultado da busca. */}
      <p className="central-inicio__resultado" role="status">
        {buscando &&
          (total > 0 ? `${plural(total, 'resultado', 'resultados')} para “${termo}”` : `Nenhum resultado para “${termo}”.`)}
      </p>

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

      {buscando && total === 0 ? (
        <div className="central-inicio__vazio">
          <p>Tente outras palavras ou veja a lista inteira de cada seção.</p>
          <button type="button" className="link-seta botao--seta" onClick={() => setBusca('')}>
            <span className="botao__texto">Limpar a busca</span>
            <ArrowRight className="botao__seta" size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grade-registros central-inicio__grade">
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
          <div className="grade-registros__partes">
            {secoes.map(({ secao, registros }) => (
              <SecaoDaInicio key={secao.id} secao={secao} registros={registros} buscando={buscando} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CentralInicio
