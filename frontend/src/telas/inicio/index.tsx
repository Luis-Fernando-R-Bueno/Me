// Tela inicial (/). So composicao: a abertura ("Ola! Eu sou Luis Fernando", com o "!" e o "i"
// dividindo o mesmo ponto), os cartoes e as secoes (Posts e Shower thought) com os mais
// recentes.
import CabecalhoPagina from '../../componentes/compartilhado/cabecalhoPagina'
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import CentralInicio from '../../componentes/inicio/centralInicio'
import SaudacaoInicio from '../../componentes/inicio/saudacaoInicio'

function Inicio() {
  useDadosPagina()

  return (
    <>
      <CabecalhoPagina titulo={<SaudacaoInicio />} />
      <CentralInicio />
    </>
  )
}

export default Inicio
