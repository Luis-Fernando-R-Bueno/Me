// Tela inicial (/). So composicao: a abertura ("Ola! Eu sou Luis Fernando", com o "!" e o "i"
// dividindo o mesmo ponto), a busca com os cartoes e as secoes (Posts e Shower thought) com os mais
// recentes.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import CentralInicio from '../../componentes/inicio/centralInicio'
import './styles.css'

function Inicio() {
  useDadosPagina()

  return (
    <>
      <CabecalhoPagina
        titulo={
          <>
            <span className="inicio__linha inicio__saudacao">
              Olá<span className="inicio__exclamacao">!</span> Eu sou
            </span>{' '}
            <span className="inicio__linha inicio__nome">
              Lu<span className="inicio__i">i</span>s Fernando
            </span>
          </>
        }
      />
      <CentralInicio />
    </>
  )
}

export default Inicio
