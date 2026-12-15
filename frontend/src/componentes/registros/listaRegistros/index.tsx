import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../rotas'
import { formatarDataCurta } from '../../compartilhado/datas'
import type { Registro } from '../lerRegistro'
import './styles.css'

type ListaRegistrosProps = {
  registros: Registro[]
}

// Uma lista de registros, na ordem recebida: a data, o titulo (o link) e o resumo.
function ListaRegistros({ registros }: ListaRegistrosProps) {
  return (
    <ul className="lista-registros">
      {registros.map(({ secao, slug, titulo, data, resumo }) => (
        <li key={`${secao}/${slug}`} className="lista-registros__item">
          <time dateTime={data}>{formatarDataCurta(data)}</time>
          <div>
            <Link className="lista-registros__titulo" to={rotaDoRegistro(secao, slug)}>
              {titulo}
            </Link>
            <p>{resumo}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default ListaRegistros
