import { INSTAGRAM_DO_AUTOR } from '../../compartilhado/site'
import { NOME_DA_INTRODUCAO, SAUDACAO_DA_INTRODUCAO } from '../inicioDados'
import './styles.css'

// A apresentacao no topo da pagina inicial: a saudacao e o nome, que leva ao Instagram. O "!" e o "i"
// dividem o mesmo ponto, que sobe e desce entre eles (styles.css).
function Introducao() {
  return (
    <section className="introducao">
      <p>
        <span className="introducao__saudacao">
          {SAUDACAO_DA_INTRODUCAO.antes}
          <span className="introducao__exclamacao">{SAUDACAO_DA_INTRODUCAO.exclamacao}</span>
          {SAUDACAO_DA_INTRODUCAO.depois}
        </span>{' '}
        <a className="introducao__nome" href={INSTAGRAM_DO_AUTOR}>
          {NOME_DA_INTRODUCAO.antes}
          <span className="introducao__i">{NOME_DA_INTRODUCAO.i}</span>
          {NOME_DA_INTRODUCAO.depois}
        </a>
      </p>
    </section>
  )
}

export default Introducao
