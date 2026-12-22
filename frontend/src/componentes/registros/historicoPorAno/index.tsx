import ListaRegistros from '../listaRegistros'
import type { Registro } from '../lerRegistro'
import { agruparPorAno } from '../registrosDados'
import type { Secao } from '../secoesDados'
import TituloSecao from '../tituloSecao'
import './styles.css'

type HistoricoPorAnoProps = {
  secao: Secao
  // Os registros da secao, do mais novo para o mais antigo.
  registros: Registro[]
}

// A lista completa de uma secao, na coluna no meio da pagina, agrupada por ano (o ano como h2, com o
// icone da secao); sem nada, o aviso.
function HistoricoPorAno({ secao, registros }: HistoricoPorAnoProps) {
  if (registros.length === 0) {
    return (
      <div className="conteudo conteudo--coluna">
        <p className="historico-por-ano__vazio">Nenhum registro publicado ainda.</p>
      </div>
    )
  }

  const anos = agruparPorAno(registros).map((grupo) => ({ ...grupo, id: `ano-${grupo.ano}` }))

  return (
    <div className="conteudo conteudo--coluna historico-por-ano">
      {anos.map(({ id, ano, registros: doAno }) => (
        <section key={ano} aria-labelledby={id}>
          <TituloSecao id={id} titulo={ano} cor={secao.cor} Icone={secao.Icone} />
          <ListaRegistros registros={doAno} />
        </section>
      ))}
    </div>
  )
}

export default HistoricoPorAno
