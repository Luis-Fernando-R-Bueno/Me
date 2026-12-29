// Tela da pagina nao encontrada: qualquer endereco que nao existe. So composicao.
import useDadosPagina from '../../hooks/useDadosPagina'
import AvisoNaoEncontrada from './componentes/avisoNaoEncontrada'

function NaoEncontrada() {
  useDadosPagina()

  return <AvisoNaoEncontrada />
}

export default NaoEncontrada
