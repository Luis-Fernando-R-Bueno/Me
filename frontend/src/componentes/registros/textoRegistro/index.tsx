import rehypeHighlight from 'rehype-highlight'
import TextoMarkdown from '../textoMarkdown'
// O destaque de codigo no estilo monokai.
import 'highlight.js/styles/monokai.css'

const DESTAQUE_DE_CODIGO = [rehypeHighlight]

// O texto na pagina de um registro: o Markdown (textoMarkdown) com o codigo colorido (rehype-highlight).
function TextoRegistro({ texto }: { texto: string }) {
  return <TextoMarkdown texto={texto} rehypePlugins={DESTAQUE_DE_CODIGO} />
}

export default TextoRegistro
