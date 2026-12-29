import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../../rotas'
import { formatarDataCurta } from '../../../../utils/datas'
import type { Registro } from '../../../../dados/lerRegistro'
import './styles.css'

type ListaRegistrosProps = {
  registros: Registro[]
}

// O titulo, o resumo e a data de um registro, como aparecem numa linha da lista.
function Resumo({ titulo, resumo, data }: Registro) {
  return (
    <>
      <span className="lista-registros__textos">
        <span className="lista-registros__titulo">{titulo}</span>
        <span className="lista-registros__resumo">{resumo}</span>
      </span>
      <time className="lista-registros__data" dateTime={data}>
        {formatarDataCurta(data)}
      </time>
    </>
  )
}

// Uma lista de registros, na ordem recebida, separados por linhas finas. Cada um e um link, com a
// seta, para a pagina dele.
function ListaRegistros({ registros }: ListaRegistrosProps) {
  return (
    <ul className="lista-registros">
      {registros.map((registro) => (
        <li key={`${registro.secao}/${registro.slug}`} className="lista-registros__item">
          <Link to={rotaDoRegistro(registro.secao, registro.slug)} className="lista-registros__linha">
            <Resumo {...registro} />
            <ArrowRight className="lista-registros__seta" size={20} strokeWidth={2.25} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default ListaRegistros
