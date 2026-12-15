import { INSTAGRAM_DO_AUTOR, NOME_DO_SITE } from '../../compartilhado/site'
import { SAUDACAO_DA_INTRODUCAO } from '../inicioDados'
import './styles.css'

// A apresentacao no topo da pagina inicial: a saudacao e o nome, que leva ao Instagram.
function Introducao() {
  return (
    <section className="introducao">
      <p>
        {SAUDACAO_DA_INTRODUCAO}{' '}
        <a className="introducao__nome" href={INSTAGRAM_DO_AUTOR}>
          {NOME_DO_SITE}
        </a>
      </p>
    </section>
  )
}

export default Introducao
