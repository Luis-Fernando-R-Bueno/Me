// Tela de uma secao (/posts e /shower-thought), a lista completa. So composicao: a etiqueta com
// quantos registros a secao tem, o titulo, a descricao e os registros agrupados por ano.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import HistoricoPorAno from '../../componentes/registros/historicoPorAno'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import { contagemDaSecao, secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'

function Secao({ id }: { id: IdSecao }) {
  const secao = secaoDoId(id)
  const registros = registrosDaSecao(id)
  useDadosPagina(secao.descricao)

  return (
    <>
      <CabecalhoPagina
        selo={contagemDaSecao(secao, registros.length)}
        corDoSelo={secao.cor}
        titulo={secao.titulo}
        descricao={secao.descricao}
      />
      <HistoricoPorAno secao={secao} registros={registros} />
    </>
  )
}

export default Secao
