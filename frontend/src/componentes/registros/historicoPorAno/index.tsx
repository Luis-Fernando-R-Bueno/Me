import ListaRegistros from '../listaRegistros'
import type { Registro } from '../lerRegistro'
import { agruparPorAno } from '../registrosDados'
import './styles.css'

type HistoricoPorAnoProps = {
  // Os registros, do mais novo para o mais antigo.
  registros: Registro[]
}

// A lista completa de uma secao, agrupada por ano (o ano como h2); sem nada, o aviso.
function HistoricoPorAno({ registros }: HistoricoPorAnoProps) {
  if (registros.length === 0) {
    return <p className="historico-por-ano__vazio">Nenhum registro publicado ainda.</p>
  }

  return (
    <>
      {agruparPorAno(registros).map(({ ano, registros: doAno }) => (
        <section key={ano} className="historico-por-ano__ano">
          <h2>{ano}</h2>
          <ListaRegistros registros={doAno} />
        </section>
      ))}
    </>
  )
}

export default HistoricoPorAno
