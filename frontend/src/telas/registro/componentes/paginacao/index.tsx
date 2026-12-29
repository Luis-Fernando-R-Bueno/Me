import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../../rotas'
import type { Registro } from '../../../../dados/lerRegistro'
import './styles.css'

type PaginacaoProps = {
  anterior: Registro | null
  proximo: Registro | null
}

// O fim de um registro: dois cartoes, o anterior (mais antigo) a esquerda e o seguinte (mais novo) a
// direita, na mesma secao. O lado sem vizinho fica vazio; sem nenhum dos dois, nada aparece.
function Paginacao({ anterior, proximo }: PaginacaoProps) {
  if (!anterior && !proximo) {
    return null
  }

  return (
    <nav className="conteudo conteudo--coluna paginacao" aria-label="Anterior e próximo">
      {anterior ? (
        <Link to={rotaDoRegistro(anterior.secao, anterior.slug)} rel="prev" className="paginacao__cartao">
          <span className="paginacao__rotulo">
            <ArrowLeft size={16} aria-hidden="true" />
            Anterior
          </span>{' '}
          <span className="paginacao__titulo">{anterior.titulo}</span>
        </Link>
      ) : (
        <span />
      )}
      {proximo && (
        <Link to={rotaDoRegistro(proximo.secao, proximo.slug)} rel="next" className="paginacao__cartao paginacao__cartao--proximo">
          <span className="paginacao__rotulo">
            Próximo
            <ArrowRight size={16} aria-hidden="true" />
          </span>{' '}
          <span className="paginacao__titulo">{proximo.titulo}</span>
        </Link>
      )}
    </nav>
  )
}

export default Paginacao
