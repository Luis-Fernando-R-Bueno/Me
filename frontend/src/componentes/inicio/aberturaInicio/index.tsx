import { useRef, useState } from 'react'
import CabecalhoPagina from '../../compartilhado/cabecalhoPagina'
import SaudacaoInicio from '../saudacaoInicio'
import useDemolicao from '../useDemolicao'
import './styles.css'

// A primeira parte da pagina inicial: a saudacao, com o nome que a bola de demolicao (o O do fim)
// derruba (useDemolicao), presa na tela enquanto a frase gigante sobe por cima dela. Depois de o nome
// cair, aparece o botao Reconstruir, mas o nome nao volta: o clique troca a saudacao por "Nem tudo
// volta a ser como antes" (a virada, em SaudacaoInicio), e o botao some.
function AberturaInicio() {
  const abertura = useRef<HTMLElement>(null)
  const demolido = useDemolicao(abertura)
  const [virada, setVirada] = useState(false)

  return (
    <section ref={abertura} className="abertura-inicio" aria-label="Abertura">
      <CabecalhoPagina titulo={<SaudacaoInicio virada={virada} />} />
      {demolido && !virada && (
        // Um obstaculo da demolicao (o ATRIBUTO_OBSTACULO): as letras caidas param em cima dele, sem o
        // cobrir.
        <button
          type="button"
          className="botao botao--secundario abertura-inicio__reconstruir"
          onClick={() => setVirada(true)}
          data-demolicao-obstaculo=""
        >
          Reconstruir
        </button>
      )}
    </section>
  )
}

export default AberturaInicio
