// Tela de uma secao (/posts e /shower-thought), a lista completa. So composicao: o titulo, a descricao
// e os registros agrupados por ano.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import HistoricoPorAno from '../../componentes/registros/historicoPorAno'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import { secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'

function Secao({ id }: { id: IdSecao }) {
  const { titulo, descricao } = secaoDoId(id)
  useDadosPagina(descricao)

  return (
    <>
      <CabecalhoPagina titulo={titulo} descricao={descricao} />
      <HistoricoPorAno registros={registrosDaSecao(id)} />
    </>
  )
}

export default Secao
