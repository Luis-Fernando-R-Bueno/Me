// Tela inicial (/). So composicao: a apresentacao, os perfis do autor e, para cada secao (Posts e
// Shower thought), os mais recentes.
import useDadosPagina from '../../componentes/compartilhado/useDadosPagina'
import Introducao from '../../componentes/inicio/introducao'
import RedesSociais from '../../componentes/inicio/redesSociais'
import { registrosDaSecao } from '../../componentes/registros/registrosDados'
import SecaoDaInicio from '../../componentes/registros/secaoDaInicio'
import { SECOES } from '../../componentes/registros/secoesDados'

function Inicio() {
  useDadosPagina()

  return (
    <>
      <Introducao />
      <RedesSociais />
      {SECOES.map((secao) => (
        <SecaoDaInicio key={secao.id} secao={secao} registros={registrosDaSecao(secao.id)} />
      ))}
    </>
  )
}

export default Inicio
