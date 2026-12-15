// Tela da pagina nao encontrada: qualquer endereco que nao existe. So composicao.
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import AvisoNaoEncontrada from '../../componentes/naoEncontrada/avisoNaoEncontrada'

function NaoEncontrada() {
  useDadosPagina()

  return <AvisoNaoEncontrada />
}

export default NaoEncontrada
