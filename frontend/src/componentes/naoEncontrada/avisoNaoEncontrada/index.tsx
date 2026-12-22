import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import CabecalhoPagina from '../../compartilhado/cabecalhoPagina'
import './styles.css'

// O aviso de endereco que nao existe, com o botao de volta para o inicio.
function AvisoNaoEncontrada() {
  return (
    <CabecalhoPagina selo="Erro 404" titulo="Página não encontrada" descricao="O endereço pode ter mudado ou não existir mais.">
      <Link to={ROTA_INICIO} className="botao botao--primario botao--seta aviso-nao-encontrada__botao">
        <span className="botao__texto">Voltar para o início</span>
        <ArrowRight className="botao__seta" size={18} strokeWidth={2.5} aria-hidden="true" />
      </Link>
    </CabecalhoPagina>
  )
}

export default AvisoNaoEncontrada
