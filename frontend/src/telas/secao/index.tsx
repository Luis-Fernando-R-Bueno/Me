// Tela de uma secao (/posts e /shower-thought), a lista completa. So composicao: o titulo, a
// descricao, a busca e os registros agrupados por ano, na coluna no meio da pagina.
import CabecalhoPagina from '../../componentes/cabecalhoPagina'
import useDadosPagina from '../../hooks/useDadosPagina'
import BuscaNaSecao from './componentes/buscaNaSecao'
import { registrosDaSecao } from '../../dados/registrosDados'
import { secaoDoId, type IdSecao } from '../../dados/secoesDados'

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
