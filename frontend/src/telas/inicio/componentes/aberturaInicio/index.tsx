import { useRef } from 'react'
import CabecalhoPagina from '../../../../componentes/cabecalhoPagina'
import SaudacaoInicio from '../saudacaoInicio'
import useDemolicao from '../../hooks/useDemolicao'
import './styles.css'

// A primeira parte da pagina inicial: a saudacao, com o nome que a bola de demolicao (o O do fim)
// derruba (useDemolicao), presa na tela enquanto a frase gigante sobe por cima dela. Depois de o nome
// cair, aparece o botao Reconstruir, que poe tudo de volta como no comeco (e some).
function AberturaInicio() {
  const abertura = useRef<HTMLElement>(null)
  const { demolido, reconstruir } = useDemolicao(abertura)

  return (
    <section ref={abertura} className="abertura-inicio" aria-label="Abertura">
      <CabecalhoPagina titulo={<SaudacaoInicio />} />
      {demolido && (
        // Um obstaculo da demolicao (o ATRIBUTO_OBSTACULO): as letras caidas param em cima dele, sem o
        // cobrir.
        <button
          type="button"
          className="botao botao--secundario abertura-inicio__reconstruir"
          onClick={reconstruir}
          data-demolicao-obstaculo=""
        >
          Reconstruir
        </button>
      )}
    </section>
  )
}

export default AberturaInicio
