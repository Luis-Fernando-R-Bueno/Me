// Tela de uma secao (/posts e /shower-thought), a lista completa. So composicao: o titulo, a
// descricao, a busca e os registros agrupados por ano, na coluna no meio da pagina.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import BuscaNaSecao from '../../componentes/registros/buscaNaSecao'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import { secaoDoId, type IdSecao } from '../../componentes/registros/secoesDados'

function Secao({ id }: { id: IdSecao }) {
  const secao = secaoDoId(id)
  const registros = registrosDaSecao(id)
  useDadosPagina(secao.descricao)

  return (
    <>
      <CabecalhoPagina coluna cor={secao.corDoTitulo} titulo={secao.titulo} descricao={secao.descricao} />
      <BuscaNaSecao secao={secao} registros={registros} />
    </>
  )
}

export default Secao
