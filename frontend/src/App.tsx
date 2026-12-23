import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import LayoutPrincipal from './componentes/compartilhado/layoutPrincipal'
import useRolagemNavegacao from './componentes/compartilhado/useRolagemNavegacao'
import { SECOES } from './componentes/registros/secoesDados'
import { ROTA_INICIO, ROTA_RASCUNHO, ROTA_SOBRE_MIM } from './rotas'
import Inicio from './telas/inicio'
import NaoEncontrada from './telas/naoEncontrada'
import Rascunho from './telas/rascunho'
import Secao from './telas/secao'
import SobreMim from './telas/sobreMim'

// A pagina de cada registro e baixada so quando aberta: o Markdown e o destaque de codigo (com as
// linguagens) sao a maior parte do JavaScript do site, e o inicio e as listas nao precisam deles.
const Registro = lazy(() => import('./telas/registro'))

// Rotas do site. Tudo e publico: nao ha login. Cada secao (Posts e Shower thought) tem a lista e a pagina de
// cada registro.
function App() {
  // A cada troca de pagina por um link, o topo.
  useRolagemNavegacao()

  return (
    <Routes>
      <Route element={<LayoutPrincipal />}>
        <Route path={ROTA_INICIO} element={<Inicio />} />
        {SECOES.flatMap(({ id, rota }) => [
          <Route key={id} path={rota} element={<Secao id={id} />} />,
          <Route
            key={`${id}/registro`}
            path={`${rota}/:slug`}
            element={
              <Suspense fallback={null}>
                <Registro key={id} secao={id} />
              </Suspense>
            }
          />,
        ])}
        <Route path={ROTA_SOBRE_MIM} element={<SobreMim />} />
        <Route path={ROTA_RASCUNHO} element={<Rascunho />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
