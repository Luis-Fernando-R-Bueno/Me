// Tela inicial (/). So composicao: a abertura (a etiqueta e o "Ola! Eu sou Luis Fernando"), a busca com
// os cartoes e as secoes (Posts e Shower thought) com os mais recentes, e o bloco do fim.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import ChamadaContato from '../../componentes/compartilhado/chamadaContato'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import CentralInicio from '../../componentes/inicio/centralInicio'
import './styles.css'

function Inicio() {
  useDadosPagina()

  return (
    <>
      <CabecalhoPagina
        selo="Site pessoal"
        titulo={
          <>
            <span className="inicio__linha">Olá! Eu sou</span> <span className="inicio__linha">Luis Fernando</span>
          </>
        }
      />
      <CentralInicio />
      <ChamadaContato />
    </>
  )
}

export default Inicio
