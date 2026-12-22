import type { ComponentProps, ReactNode } from 'react'
import Markdown, { type ExtraProps, type Options } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import LinkExterno from '../../compartilhado/linkExterno'
import { idDoTitulo } from '../titulosDoTexto'
import './styles.css'

type TextoMarkdownProps = {
  texto: string
  // Os plugins de HTML a mais (o destaque de codigo, so na pagina do registro).
  rehypePlugins?: Options['rehypePlugins']
}

// Um link do texto: o que leva para fora (endereco completo) abre em outra guia; o que leva a outra
// parte do site (/posts/...) ou da propria pagina (#...) abre na mesma.
function LinkDoTexto({ href, title, children }: ComponentProps<'a'>) {
  const Link = /^https?:/i.test(href ?? '') ? LinkExterno : 'a'
  return (
    <Link href={href} title={title}>
      {children}
    </Link>
  )
}

// O texto de um no do Markdown ja convertido, sem as marcacoes (para o id do subtitulo).
type No = { value?: string; children?: No[] }
function textoDoNo(no: No | undefined): string {
  return no?.value ?? (no?.children ?? []).map(textoDoNo).join('')
}

// Um subtitulo (# e ##): o h2, com o id que o sumario "Nesta pagina" usa (titulosDoTexto).
function Subtitulo({ node, children }: { children?: ReactNode } & ExtraProps) {
  return <h2 id={idDoTitulo(textoDoNo(node as No))}>{children}</h2>
}

// O texto de um registro em Markdown, com tabelas, listas de tarefas e links soltos (remark-gfm), sem
// o destaque de codigo: e o que as listas usam (os shower thoughts abertos), mais leve que o
// textoRegistro. O HTML escrito no meio do texto aparece como texto, sem virar codigo. O titulo da
// pagina ja e o h1: um "#" no texto vira h2.
function TextoMarkdown({ texto, rehypePlugins }: TextoMarkdownProps) {
  return (
    <div className="texto-registro">
      <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={rehypePlugins} components={{ h1: Subtitulo, h2: Subtitulo, a: LinkDoTexto }}>
        {texto}
      </Markdown>
    </div>
  )
}

export default TextoMarkdown
