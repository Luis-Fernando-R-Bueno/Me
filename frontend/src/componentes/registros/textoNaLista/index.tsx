import { Suspense, lazy } from 'react'

// O texto em Markdown e baixado a parte, como na pagina de um registro, mas sem o destaque de codigo,
// que e a maior parte dele: os shower thoughts sao curtos e quase nunca tem codigo (na pagina deles,
// o codigo aparece colorido). No HTML gerado no build, o texto ja vem pronto.
const TextoMarkdown = lazy(() => import('../textoMarkdown'))

type TextoNaListaProps = {
  texto: string
  // O que aparece enquanto o texto chega (so ao abrir a pagina por um link, no navegador).
  resumo: string
}

// O texto de um registro aberto na propria lista (um shower thought).
function TextoNaLista({ texto, resumo }: TextoNaListaProps) {
  return (
    <Suspense fallback={<p>{resumo}</p>}>
      <TextoMarkdown texto={texto} />
    </Suspense>
  )
}

export default TextoNaLista
