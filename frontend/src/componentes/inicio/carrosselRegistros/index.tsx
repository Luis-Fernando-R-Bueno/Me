import { Link } from 'react-router-dom'
import { rotaDoRegistro } from '../../../rotas'
import { formatarDataCurta } from '../../compartilhado/datas'
import { ultimosIntercalados } from '../../registros/registrosDados'
import { secaoDoId } from '../../registros/secoesDados'
import './styles.css'

// O nome de cada secao no cartao, em minusculas, como a etiqueta "vap.prod" dos cartoes do vap.
const ETIQUETA = { posts: 'post', 'shower-thought': 'shower thought' } as const

// A terceira parte do rascunho da pagina inicial: os ultimos 5 posts e 5 shower thoughts, intercalados,
// em cartoes que correm na horizontal enquanto a pagina rola para baixo, num bloco preto, sem titulo
// (o nome da parte, para o leitor de tela, fica no aria-label). Por enquanto,
// sem capas: cada cartao reserva o lugar dela (a area branca) e traz a etiqueta, o titulo e a
// data. Cada cartao e um link de verdade, no HTML gerado. O menu,
// sem fundo, passa a paleta escura em cima do bloco (data-menu-paleta).
function CarrosselRegistros() {
  const registros = ultimosIntercalados()

  return (
    <section className="carrossel-registros" aria-label="Últimos posts e shower thoughts" data-menu-paleta="escura">
      <div className="carrossel-registros__palco">
        <ul className="carrossel-registros__trilho">
          {registros.map((registro) => (
            <li key={`${registro.secao}/${registro.slug}`} className={`carrossel-registros__item cor-${secaoDoId(registro.secao).cor}`}>
              <Link className="carrossel-registros__cartao" to={rotaDoRegistro(registro.secao, registro.slug)}>
                <span className="carrossel-registros__capa" aria-hidden="true" />
                <span className="carrossel-registros__nome">{registro.titulo}</span>
                <span className="carrossel-registros__detalhes">
                  <span className="carrossel-registros__etiqueta">{ETIQUETA[registro.secao]}</span>
                  <time dateTime={registro.data}>{formatarDataCurta(registro.data)}</time>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default CarrosselRegistros
