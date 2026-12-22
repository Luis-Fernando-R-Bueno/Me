import { Fragment, useState, type CSSProperties } from 'react'
import './styles.css'

// Espaco entre o comeco de uma letra e o da seguinte, do meio para as pontas (como no animated-menu-text
// do Morphin), e o maior atraso, para os titulos longos (os dos registros) nao demorarem demais.
const PASSO_MS = 35
const ATRASO_MAXIMO_MS = 500
// O movimento de cada letra (o transition do CSS) e uma sobra, para o recorte nao acabar no mesmo
// quadro em que a letra termina de andar.
const MOVIMENTO_MS = 300
const SOBRA_MS = 50

type TituloAnimadoProps = {
  texto: string
}

// Um titulo cujas letras rolam ao passar o mouse: cada uma sobe e sai por cima, e a copia dela (desenhada
// pelo CSS, a partir do data-letra) sobe de baixo para o lugar. Comeca pelo meio do texto e vai para as
// pontas. Cada palavra recorta as proprias letras, so enquanto elas andam, e pelo tempo que a ultima
// delas leva (--titulo-duracao). O leitor de tela le cada letra solta como uma palavra ("S h o w e r"),
// entao ele e os buscadores recebem o titulo inteiro, escondido da tela, e as letras ficam so para os olhos.
function TituloAnimado({ texto }: TituloAnimadoProps) {
  // Depois do primeiro hover, a volta tambem recorta (ver styles.css).
  const [tocado, setTocado] = useState(false)
  const meio = (texto.length - 1) / 2
  const passo = meio > 0 ? Math.min(PASSO_MS, ATRASO_MAXIMO_MS / meio) : 0
  const palavras = texto.split(' ')

  return (
    <span
      className={`titulo-animado${tocado ? ' titulo-animado--tocado' : ''}`}
      onMouseEnter={() => setTocado(true)}
    >
      <span className="visualmente-oculto">{texto}</span>
      <span aria-hidden="true">
        {palavras.map((palavra, indice) => {
          // Onde a palavra comeca no texto, para o atraso de cada letra contar a partir do meio dele.
          const inicio = palavras.slice(0, indice).join(' ').length + (indice > 0 ? 1 : 0)
          const atrasos = palavra.split('').map((_, posicao) => Math.round(passo * Math.abs(inicio + posicao - meio)))
          const duracao = Math.max(...atrasos) + MOVIMENTO_MS + SOBRA_MS
          return (
            <Fragment key={indice}>
              {indice > 0 && ' '}
              <span className="titulo-animado__palavra" style={{ '--titulo-duracao': `${duracao}ms` } as CSSProperties}>
                {palavra.split('').map((letra, posicao) => (
                  <span
                    key={posicao}
                    className="titulo-animado__letra"
                    data-letra={letra}
                    style={{ '--titulo-atraso': `${atrasos[posicao]}ms` } as CSSProperties}
                  >
                    {letra}
                  </span>
                ))}
              </span>
            </Fragment>
          )
        })}
      </span>
    </span>
  )
}

export default TituloAnimado
