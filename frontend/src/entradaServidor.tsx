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
  recursosDaParte,
} from './paginas'

// O conteudo do #root no endereco dado: a mesma arvore do main.tsx, com o roteador parado nele. O
// prerender espera as partes que o App baixa a parte (lazy: a tela de registro e o texto dos shower
// thoughts nas listas) e escreve o texto delas; o renderToString deixaria so o espaco vazio, para o
// navegador desenhar. Sem limite de tamanho por parte (progressiveChunkSize): com ele, o React manda
// as partes grandes depois do resto, com um script para encaixa-las, e a pagina so ficaria inteira com
// JavaScript.
export async function desenharPagina(rota: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={rota}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  return new Response(prelude).text()
}
