import { Outlet } from 'react-router-dom'
import Cabecalho from '../cabecalho'
import PularConteudo, { ID_CONTEUDO_PRINCIPAL } from '../pularConteudo'
import Rodape from '../rodape'
import './styles.css'

// Layout de todas as telas: o link de pular para o conteudo, o topo com o menu, a tela da rota atual
// (no lugar do Outlet) e o rodape.
function LayoutPrincipal() {
  return (
    <>
      <PularConteudo />
      <Cabecalho />
      <main className="layout-principal__conteudo" id={ID_CONTEUDO_PRINCIPAL} tabIndex={-1}>
        <Outlet />
      </main>
      <Rodape />
    </>
  )
}

export default LayoutPrincipal
