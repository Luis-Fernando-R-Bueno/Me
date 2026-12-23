import { ArrowRight } from 'lucide-react'
import CampoBusca from '../../compartilhado/campoBusca'
import { plural } from '../../compartilhado/plural'
import HistoricoPorAno from '../historicoPorAno'
import type { Registro } from '../lerRegistro'
import type { Secao } from '../secoesDados'
import useBuscaRegistros from '../useBuscaRegistros'
import './styles.css'

type BuscaNaSecaoProps = {
  secao: Secao
  // Os registros da secao, do mais novo para o mais antigo.
  registros: Registro[]
}

// A lista completa de uma secao com a busca em cima, na coluna no meio da pagina: a busca filtra a
// lista (agrupada por ano) enquanto se digita, e o resultado e anunciado ao leitor de tela. Sem
// achado, o aviso e o botao de limpar. Sem nada publicado, so o aviso da lista, sem a busca.
function BuscaNaSecao({ secao, registros }: BuscaNaSecaoProps) {
  const { busca, setBusca, buscando, achados } = useBuscaRegistros(registros)
  const termo = busca.trim()

  if (registros.length === 0) {
    return <HistoricoPorAno secao={secao} registros={registros} />
  }

  return (
    <>
      <div className="conteudo conteudo--coluna busca-na-secao">
        <CampoBusca
          id={`busca-${secao.id}`}
          rotulo={secao.busca.rotulo}
          placeholder={secao.busca.exemplo}
          valor={busca}
          aoAlterar={setBusca}
        />

        {/* Sempre presente, para o leitor de tela anunciar o resultado da busca. */}
        <p className="busca-na-secao__resultado" role="status">
          {buscando &&
            (achados.length > 0
              ? `${plural(achados.length, 'resultado', 'resultados')} para “${termo}”`
              : `Nenhum resultado para “${termo}”.`)}
        </p>

        {buscando && achados.length === 0 && (
          <div className="busca-na-secao__vazio">
            <p>Tente outras palavras ou veja a lista inteira.</p>
            <button type="button" className="link-seta botao--seta" onClick={() => setBusca('')}>
              <span className="botao__texto">Limpar a busca</span>
              <ArrowRight className="botao__seta" size={16} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {achados.length > 0 && <HistoricoPorAno secao={secao} registros={achados} />}
    </>
  )
}

export default BuscaNaSecao
