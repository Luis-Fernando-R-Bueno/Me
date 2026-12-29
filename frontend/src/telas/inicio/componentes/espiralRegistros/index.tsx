import { ArrowRight, Cylinder, Galaxy } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROTA_SHOWER_THOUGHT, rotaDoRegistro } from '../../../../rotas'
import { formatarDataCurta } from '../../../../utils/datas'
import { ultimosIntercalados } from '../../../../dados/registrosDados'
import { secaoDoId } from '../../../../dados/secoesDados'
import useEspiral, { FATIAS_POR_CARTAO, MAXIMO_DE_CARTOES, completarAte } from '../../hooks/useEspiral'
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
// sem capas: cada cartao e o lugar da capa (a area branca), com o titulo e a data embaixo; a etiqueta
// (post ou shower thought) fica so para o leitor de tela, no nome do link (so nos que nao sao
// repeticao). O menu, sem fundo, passa a paleta escura em cima do bloco (data-menu-paleta). No meio
// da altura, a esquerda, um botao (so o icone) troca a espiral por um carrossel (a mola achatada num anel, com os
// registros sem repeticao) e de volta. No fim do bloco, numa
// faixa preta abaixo da mola, um botao com o nome da pagina leva para os shower thoughts (o mesmo
// botao do About, na frase gigante).
function EspiralRegistros() {
  const parte = useRef<HTMLElement>(null)
  const [carrossel, setCarrossel] = useState(false)
  useEspiral(parte, carrossel)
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
                {/* As faixas da capa sao o verso do cartao, escuro; por cima delas vai a frente, na cor do
                    bloco, em faixas tambem (so na espiral: na grade, o cartao e a capa inteira). */}
                <span className="espiral-registros__capa" aria-hidden="true">
                  {FATIAS.map((fatia) => (
                    <span key={fatia} className="espiral-registros__fatia" />
                  ))}
                </span>
                <span className="espiral-registros__frente" aria-hidden="true">
                  {FATIAS.map((fatia) => (
                    <span key={fatia} className="espiral-registros__frente-fatia" />
                  ))}
                </span>
                <span className="espiral-registros__legenda">
                  <span className="espiral-registros__titulo">{registro.titulo}</span>
                  {!repetido && <span className="visualmente-oculto">, {ETIQUETA[registro.secao]}, </span>}
                  <time className="espiral-registros__data" dateTime={registro.data}>
                    {formatarDataCurta(registro.data)}
                  </time>
                </span>
                {/* A legenda curva da espiral: a mesma, em faixas como as do cartao (so para a tela). */}
                <span className="espiral-registros__legenda-curva" aria-hidden="true">
                  {FATIAS.map((fatia) => (
                    <span key={fatia} className="espiral-registros__legenda-fatia">
                      <span className="espiral-registros__legenda-texto">
                        <span className="espiral-registros__titulo">{registro.titulo}</span>
                        <span className="espiral-registros__data">{formatarDataCurta(registro.data)}</span>
                      </span>
                    </span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* O botao que troca a espiral pelo carrossel e de volta, preso no meio da tela da mola, a
          esquerda: o icone do modo para onde ele leva (a galaxia, a espiral; o cilindro, o carrossel). */}
      <div className="espiral-registros__controles">
        <button
          type="button"
          className="botao botao--secundario espiral-registros__modo"
          aria-label={carrossel ? 'Ver em espiral' : 'Ver em carrossel'}
          title={carrossel ? 'Ver em espiral' : 'Ver em carrossel'}
          onClick={() => setCarrossel((anel) => !anel)}
        >
          {carrossel ? <Galaxy aria-hidden="true" /> : <Cylinder aria-hidden="true" />}
        </button>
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
