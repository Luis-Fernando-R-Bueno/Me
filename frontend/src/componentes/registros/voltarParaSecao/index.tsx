import { Link } from 'react-router-dom'
import type { Secao } from '../secoesDados'
import './styles.css'

// A flecha no topo de um registro, de volta para a lista da secao dele (ex.: "← Posts").
function VoltarParaSecao({ secao }: { secao: Secao }) {
  return (
    <p className="voltar-para-secao">
      <Link to={secao.rota}>← {secao.titulo}</Link>
    </p>
  )
}

export default VoltarParaSecao
