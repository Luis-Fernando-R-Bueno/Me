// Tela About (/about-me), quem faz o site. So composicao: o titulo, em vermelho, e o texto.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import { DESCRICAO_SOBRE_MIM, TITULO_SOBRE_MIM } from '../../componentes/sobreMim/sobreMimDados'
import TextoSobreMim from '../../componentes/sobreMim/textoSobreMim'

function SobreMim() {
  useDadosPagina(DESCRICAO_SOBRE_MIM)

  return (
    <>
      <CabecalhoPagina coluna cor="destaque" titulo={TITULO_SOBRE_MIM} />
      <TextoSobreMim />
    </>
  )
}

export default SobreMim
