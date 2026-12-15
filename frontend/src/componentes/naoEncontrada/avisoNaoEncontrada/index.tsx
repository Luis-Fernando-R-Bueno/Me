import { Link } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import CabecalhoPagina from '../../compartilhado/cabecalhoPagina'

// O aviso de endereco que nao existe, com o caminho de volta para o inicio.
function AvisoNaoEncontrada() {
  return (
    <>
      <CabecalhoPagina titulo="Página não encontrada" descricao="O endereço pode ter mudado ou não existir mais." />
      <p>
        <Link to={ROTA_INICIO}>← Voltar para o início</Link>
      </p>
    </>
  )
}

export default AvisoNaoEncontrada
