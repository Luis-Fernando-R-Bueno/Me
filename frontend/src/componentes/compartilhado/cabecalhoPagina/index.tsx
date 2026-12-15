import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoPaginaProps = {
  titulo: string
  descricao?: string
  // O que vem embaixo da descricao (a data de um registro).
  children?: ReactNode
}

// O topo de uma pagina: o titulo (o h1) e, quando tem, a descricao.
function CabecalhoPagina({ titulo, descricao, children }: CabecalhoPaginaProps) {
  return (
    <header className="cabecalho-pagina">
      <h1>{titulo}</h1>
      {descricao && <p className="cabecalho-pagina__descricao">{descricao}</p>}
      {children}
    </header>
  )
}

export default CabecalhoPagina
