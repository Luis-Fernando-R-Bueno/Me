import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Secao } from '../../../../dados/secoesDados'
import './styles.css'

// A flecha no topo de um registro, de volta para a lista da secao dele (ex.: "← Posts"). A flecha
// anda para a esquerda no hover.
function VoltarParaSecao({ secao }: { secao: Secao }) {
  return (
    <Link to={secao.rota} className="voltar-para-secao">
      <ArrowLeft size={16} aria-hidden="true" />
      {secao.titulo}
    </Link>
  )
}

export default VoltarParaSecao
