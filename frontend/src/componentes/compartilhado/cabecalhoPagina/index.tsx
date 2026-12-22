import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoPaginaProps = {
  // O que vem antes de tudo (a flecha de volta de um registro).
  antes?: ReactNode
  // A etiqueta acima do titulo (ex.: "Site pessoal", "4 posts").
  selo?: ReactNode
  // A cor da etiqueta (ex.: "lima", da classe .cor-lima); sem ela, cinza.
  corDoSelo?: string
  titulo: ReactNode
  descricao?: string
  // Titulo menor, para os titulos longos (o de um registro).
  compacto?: boolean
  // O que vem embaixo da descricao (a data de um registro, a busca da pagina inicial).
  children?: ReactNode
}

// A abertura de uma pagina: a etiqueta, o titulo grande (o h1) e, quando tem, a descricao em cinza.
function CabecalhoPagina({ antes, selo, corDoSelo, titulo, descricao, compacto = false, children }: CabecalhoPaginaProps) {
  return (
    <header className={`conteudo cabecalho-pagina${compacto ? ' cabecalho-pagina--compacto' : ''}`}>
      {antes}
      {selo && <span className={`selo${corDoSelo ? ` cor-${corDoSelo}` : ''}`}>{selo}</span>}
      <h1 className="cabecalho-pagina__titulo">{titulo}</h1>
      {descricao && <p className="cabecalho-pagina__descricao">{descricao}</p>}
      {children}
    </header>
  )
}

export default CabecalhoPagina
