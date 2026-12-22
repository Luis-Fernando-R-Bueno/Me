// Tela About me (/about-me), quem faz o site. So composicao: a etiqueta, o titulo, o texto nos dois
// idiomas e o bloco do fim.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import ChamadaContato from '../../componentes/compartilhado/chamadaContato'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import { COR_SOBRE_MIM, DESCRICAO_SOBRE_MIM, RESUMO_SOBRE_MIM, TITULO_SOBRE_MIM } from '../../componentes/sobreMim/sobreMimDados'
import TextoSobreMim from '../../componentes/sobreMim/textoSobreMim'

function SobreMim() {
  useDadosPagina(DESCRICAO_SOBRE_MIM)

  return (
    <>
      <CabecalhoPagina selo={RESUMO_SOBRE_MIM} corDoSelo={COR_SOBRE_MIM} titulo={TITULO_SOBRE_MIM} />
      <TextoSobreMim />
      <ChamadaContato />
    </>
  )
}

export default SobreMim
