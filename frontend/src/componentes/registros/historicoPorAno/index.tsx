import Sumario from '../../compartilhado/sumario'
import ListaRegistros from '../listaRegistros'
import type { Registro } from '../lerRegistro'
import { agruparPorAno } from '../registrosDados'
import type { Secao } from '../secoesDados'
import TituloSecao from '../tituloSecao'
import '../grade.css'

type HistoricoPorAnoProps = {
  secao: Secao
  // Os registros da secao, do mais novo para o mais antigo.
  registros: Registro[]
}

// A lista completa de uma secao, agrupada por ano (o ano como h2, com o icone da secao), e o sumario
// dos anos ao lado; sem nada, o aviso.
function HistoricoPorAno({ secao, registros }: HistoricoPorAnoProps) {
  if (registros.length === 0) {
    return (
      <div className="conteudo">
        <p className="grade-registros__vazio">Nenhum registro publicado ainda.</p>
      </div>
    )
  }

  const anos = agruparPorAno(registros).map((grupo) => ({ ...grupo, id: `ano-${grupo.ano}` }))

  return (
    <div className="conteudo grade-registros">
      <Sumario
        rotulo="Anos"
        itens={anos.map(({ id, ano, registros: doAno }) => ({
          id,
          titulo: ano,
          cor: secao.cor,
          Icone: secao.Icone,
          contagem: doAno.length,
        }))}
      />
      <div className="grade-registros__partes">
        {anos.map(({ id, ano, registros: doAno }) => (
          <section key={ano} aria-labelledby={id}>
            <TituloSecao id={id} titulo={ano} cor={secao.cor} Icone={secao.Icone} />
            <ListaRegistros registros={doAno} />
          </section>
        ))}
      </div>
    </div>
  )
}

export default HistoricoPorAno
