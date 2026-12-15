import Markdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
// O destaque de codigo no estilo monokai.
import 'highlight.js/styles/monokai.css'
import './styles.css'

type TextoRegistroProps = {
  texto: string
}

// O texto de um registro, em Markdown, com tabelas, listas de tarefas e links soltos (remark-gfm) e o
// codigo colorido (rehype-highlight). O HTML escrito no meio do texto aparece como texto, sem virar
// codigo. O titulo da pagina ja e o h1: um "#" no texto vira h2.
function TextoRegistro({ texto }: TextoRegistroProps) {
  return (
    <div className="texto-registro">
      <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]} components={{ h1: 'h2' }}>
        {texto}
      </Markdown>
    </div>
  )
}

export default TextoRegistro
