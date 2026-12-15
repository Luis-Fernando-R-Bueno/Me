import { formatarDataLonga } from '../../compartilhado/datas'
import './styles.css'

// A data de um registro, por extenso, embaixo do titulo e da descricao.
function DataRegistro({ data }: { data: string }) {
  return (
    <p className="data-registro">
      <time dateTime={data}>{formatarDataLonga(data)}</time>
    </p>
  )
}

export default DataRegistro
