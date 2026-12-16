// Entrada do build das paginas (vite build --ssr): desenha cada tela em HTML, no Node, para o
// gerarPaginas.mjs gravar um arquivo por endereco (ver src/paginas.ts). No navegador, o main.tsx
// assume esse HTML (hydrate) em vez de desenhar de novo.
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export {
  PAGINAS,
  PAGINA_NAO_ENCONTRADA,
  arquivoDaPagina,
  montarHtml,
  montarLlmsTxt,
  montarRobotsTxt,
  montarSitemap,
  recursosDaTelaRegistro,
} from './paginas'

// O conteudo do #root no endereco dado: a mesma arvore do main.tsx, com o roteador parado nele. O
// prerender espera a tela de registro, que o App baixa a parte (lazy), e escreve o texto dela; o
// renderToString deixaria so o espaco vazio, para o navegador desenhar.
export async function desenharPagina(rota: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={rota}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return new Response(prelude).text()
}
