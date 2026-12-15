import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../rotas'
import type { Registro } from '../lerRegistro'
import './styles.css'

type PaginacaoProps = {
  anterior: Registro | null
  proximo: Registro | null
}

// O fim de um registro: o anterior (mais antigo) a esquerda e o seguinte (mais novo) a direita, na
// mesma secao. O lado sem vizinho fica vazio; sem nenhum dos dois, nada aparece (a linha de cima
// ficaria sozinha, colada a linha do rodape).
function Paginacao({ anterior, proximo }: PaginacaoProps) {
  if (!anterior && !proximo) {
    return null
  }

  return (
    <nav className="paginacao" aria-label="Anterior e próximo">
      <div>
        {anterior && (
          <Link to={rotaDoRegistro(anterior.secao, anterior.slug)} rel="prev">
            ← {anterior.titulo}
          </Link>
        )}
      </div>
      <div>
        {proximo && (
          <Link to={rotaDoRegistro(proximo.secao, proximo.slug)} rel="next">
            {proximo.titulo} →
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Paginacao
