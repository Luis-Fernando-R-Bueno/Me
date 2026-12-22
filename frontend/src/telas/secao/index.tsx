// Tela de uma secao (/posts e /shower-thought), a lista completa. So composicao: o titulo, a
// descricao e os registros agrupados por ano, na coluna no meio da pagina.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import HistoricoPorAno from '../../componentes/registros/historicoPorAno'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import { secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'

function Secao({ id }: { id: IdSecao }) {
  const secao = secaoDoId(id)
  const registros = registrosDaSecao(id)
  useDadosPagina(secao.descricao)

  return (
    <>
      <CabecalhoPagina coluna titulo={secao.titulo} descricao={secao.descricao} />
      <HistoricoPorAno secao={secao} registros={registros} />
    </>
  )
}

export default Secao
