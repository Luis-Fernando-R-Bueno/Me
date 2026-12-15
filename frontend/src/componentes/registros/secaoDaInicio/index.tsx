import { Link } from 'react-router-dom'
import ListaRegistros from '../listaRegistros'
import type { Registro } from '../lerRegistro'
import type { Secao } from '../secoesDados'
import './styles.css'

// Quantos registros de cada secao aparecem na pagina inicial.
export const REGISTROS_NA_INICIO = 5

type SecaoDaInicioProps = {
  secao: Secao
  // Os registros da secao, do mais novo para o mais antigo.
  registros: Registro[]
}

// Uma secao na pagina inicial: o titulo (link para a lista), os mais recentes e o "Ver tudo →"; sem
// nada publicado, "Em breve.".
function SecaoDaInicio({ secao, registros }: SecaoDaInicioProps) {
  return (
    <section className="secao-da-inicio">
      <h2>
        <Link to={secao.rota}>{secao.titulo}</Link>
      </h2>
      {registros.length > 0 ? (
        <>
          <ListaRegistros registros={registros.slice(0, REGISTROS_NA_INICIO)} />
          <p className="secao-da-inicio__mais">
            <Link to={secao.rota}>Ver tudo →</Link>
          </p>
        </>
      ) : (
        <p className="secao-da-inicio__vazia">Em breve.</p>
      )}
    </section>
  )
}

export default SecaoDaInicio
