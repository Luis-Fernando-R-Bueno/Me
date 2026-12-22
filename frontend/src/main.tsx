import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// A fonte do site (Inter Tight variavel), servida pelo proprio site. O reset zera os estilos padrao do
// navegador; o CSS global vem depois dele e antes do App, para que o CSS de cada componente possa
// sobrescreve-lo.
import '@fontsource-variable/inter-tight'
import './estilos/reset.css'
import './estilos/global.css'
import App from './App'

const raiz = document.getElementById('root') as HTMLElement
const site = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// No site publicado, cada endereco chega com o HTML da tela, gerado no build (o data-rota diz de
// qual endereco ele e; ver src/paginas.ts): o React so assume a pagina (hydrate), sem desenhar de
// novo. Desenha do zero quando o HTML nao e deste endereco: no npm run dev, que nao gera as paginas,
// e na pagina nao encontrada.
if (raiz.dataset.rota === window.location.pathname) {
  hydrateRoot(raiz, site)
} else {
  createRoot(raiz).render(site)
}
