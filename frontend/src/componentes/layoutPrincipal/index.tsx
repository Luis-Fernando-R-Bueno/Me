import { Outlet, useLocation } from 'react-router-dom'
import { ROTA_INICIO } from '../../rotas'
import Cabecalho from '../cabecalho'
import PularConteudo, { ID_CONTEUDO_PRINCIPAL } from '../pularConteudo'
import Rodape from '../rodape'
import useRolagemSuave from '../../hooks/useRolagemSuave'
import './styles.css'

// Layout de todas as telas: o link de pular para o conteudo, o topo com o menu, a tela da rota atual
// (no lugar do Outlet) e o rodape. Na pagina inicial, as partes ocupam a tela inteira, coladas umas
// nas outras, o menu acompanha o fundo e a roda do mouse rola devagar, deslizando (useRolagemSuave).
function LayoutPrincipal() {
  const inicio = useLocation().pathname === ROTA_INICIO
  useRolagemSuave(inicio)

  return (
    <>
      <PularConteudo />
      <Cabecalho acompanhaFundo={inicio} />
      <main
        className={inicio ? 'layout-principal__conteudo layout-principal__conteudo--inteiro' : 'layout-principal__conteudo'}
        id={ID_CONTEUDO_PRINCIPAL}
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <Rodape />
    </>
  )
}

export default LayoutPrincipal
