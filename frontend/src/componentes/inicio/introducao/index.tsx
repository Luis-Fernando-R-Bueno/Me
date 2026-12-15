import { PARAGRAFOS_DA_INTRODUCAO } from '../inicioDados'
import './styles.css'

// A apresentacao no topo da pagina inicial.
function Introducao() {
  return (
    <section className="introducao">
      {PARAGRAFOS_DA_INTRODUCAO.map((paragrafo) => (
        <p key={paragrafo}>{paragrafo}</p>
      ))}
    </section>
  )
}

export default Introducao
