import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// O reset zera os estilos padrao do navegador; o CSS global vem depois dele e antes do App, para que
// o CSS de cada componente possa sobrescreve-lo.
import './estilos/reset.css'
import './estilos/global.css'
import App from './App'

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
