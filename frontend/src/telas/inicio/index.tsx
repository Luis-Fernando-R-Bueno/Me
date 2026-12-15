// Tela inicial (/). So composicao: a apresentacao e, para cada secao (Posts e Shower thought), os mais
// recentes.
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import Introducao from '../../componentes/inicio/introducao'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import SecaoDaInicio from '../../componentes/registros/secaoDaInicio'
import { SECOES } from '../../componentes/registros/secoesDados'

function Inicio() {
  useDadosPagina()

  return (
    <>
      <Introducao />
      {SECOES.map((secao) => (
        <SecaoDaInicio key={secao.id} secao={secao} registros={registrosDaSecao(secao.id)} />
      ))}
    </>
  )
}

export default Inicio
