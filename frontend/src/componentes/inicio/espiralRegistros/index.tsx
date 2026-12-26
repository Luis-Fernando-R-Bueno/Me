import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ROTA_SHOWER_THOUGHT, rotaDoRegistro } from '../../../rotas'
import { formatarDataCurta } from '../../compartilhado/datas'
import { ultimosIntercalados } from '../../registros/registrosDados'
import { secaoDoId } from '../../registros/secoesDados'
import useEspiral, { FATIAS_POR_CARTAO, MAXIMO_DE_CARTOES, completarAte } from '../useEspiral'
import './styles.css'

// As faixas de cada cartao, que o enrolam no cilindro da mola (so na espiral; na grade, o cartao e
// inteiro). O CSS da a cada uma o lugar dela pela posicao (nth-child), para as 8.
const FATIAS = Array.from({ length: FATIAS_POR_CARTAO }, (_, fatia) => fatia)

// O nome de cada secao no cartao, em minusculas, como a etiqueta "vap.prod" dos cartoes do vap.
const ETIQUETA = { posts: 'post', 'shower-thought': 'shower thought' } as const

// A terceira parte da pagina inicial: os ultimos 5 posts e 5 shower thoughts,
// intercalados, numa espiral, uma mola vertical em que os cartoes sobem um ao lado do outro, cada um
// mais alto que o anterior, orbitando um eixo no meio, com a rolagem (useEspiral). Ela faz a ponte entre a frase gigante e o
// rodape: o bloco preto sobe por cima do fim da frase, como uma pagina sobre outra, ja com a espiral
// dentro, que fica presa na tela ate o fim dele e nunca passa das bordas dele. A sequencia repete do
// comeco ate encher a mola; as repeticoes ficam fora do leitor de tela e do Tab, e fora da grade sem
// JavaScript. Sem titulo (o nome da parte, para o leitor de tela, fica no aria-label). Por enquanto,
// sem capas e sem texto na tela: cada cartao e so o lugar da capa (a area branca), e o titulo, a
// etiqueta e a data ficam so para o leitor de tela (o nome do link, so nos que nao sao repeticao). O
// menu, sem fundo, passa a paleta escura em cima do bloco (data-menu-paleta). No fim do bloco,
// numa faixa preta abaixo da mola, um botao com o nome da pagina leva para os shower thoughts (o
// mesmo botao do About, na frase gigante).
function EspiralRegistros() {
  const parte = useRef<HTMLElement>(null)
  useEspiral(parte)
  const cartoes = completarAte(ultimosIntercalados(), MAXIMO_DE_CARTOES)

  return (
    <section ref={parte} className="espiral-registros" aria-label="Últimos posts e shower thoughts" data-menu-paleta="escura">
      {/* O ATRIBUTO_PALCO e o ATRIBUTO_CARTAO do useEspiral. */}
      <div className="espiral-registros__palco">
        <ul className="conteudo espiral-registros__lista" data-espiral-palco="">
          {cartoes.map(({ item: registro, repetido }, posicao) => (
            <li
              key={`${posicao}/${registro.secao}/${registro.slug}`}
              className={`espiral-registros__item cor-${secaoDoId(registro.secao).cor}`}
              data-espiral-cartao=""
              aria-hidden={repetido || undefined}
            >
              <Link
                className="espiral-registros__cartao"
                to={rotaDoRegistro(registro.secao, registro.slug)}
                tabIndex={repetido ? -1 : undefined}
              >
                <span className="espiral-registros__capa" aria-hidden="true">
                  {FATIAS.map((fatia) => (
                    <span key={fatia} className="espiral-registros__fatia" />
                  ))}
                </span>
                {!repetido && (
                  <span className="visualmente-oculto">
                    {registro.titulo}, {ETIQUETA[registro.secao]}, <time dateTime={registro.data}>{formatarDataCurta(registro.data)}</time>
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="espiral-registros__fim">
        <Link to={ROTA_SHOWER_THOUGHT} className="link-pilula espiral-registros__link">
          {secaoDoId('shower-thought').titulo}
          <span className="link-pilula__seta" aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.5} />
          </span>
        </Link>
      </div>
    </section>
  )
}

export default EspiralRegistros
