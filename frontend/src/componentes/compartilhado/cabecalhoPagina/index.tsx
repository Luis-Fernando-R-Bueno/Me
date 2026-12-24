import type { ReactNode } from 'react'
import './styles.css'

type CabecalhoPaginaProps = {
  // O que vem antes de tudo (a flecha de volta de um registro).
  antes?: ReactNode
  titulo: ReactNode
  descricao?: string
  // Titulo menor, para os titulos longos (o de um registro).
  compacto?: boolean
  // A cor do titulo, a mesma da forma dele no menu: destaque (o vermelho de About), posts (o
  // verde-oliva de Posts) ou shower-thought (o quase branco de Shower thought). Sem ela, o texto
  // claro de sempre.
  cor?: 'destaque' | 'posts' | 'shower-thought'
  // Na coluna de leitura no meio da pagina (.conteudo--coluna), como o texto embaixo: todas as
  // paginas menos a inicial.
  coluna?: boolean
  // O que vem embaixo da descricao (a data de um registro).
  children?: ReactNode
}

// A abertura de uma pagina: o titulo grande (o h1), parado, e, quando tem, a descricao em cinza. O da
// pagina inicial, montado com partes, tem a propria animacao.
function CabecalhoPagina({
  antes,
  titulo,
  descricao,
  compacto = false,
  cor,
  coluna = false,
  children,
}: CabecalhoPaginaProps) {
  const classes = [
    'conteudo',
    coluna && 'conteudo--coluna',
    'cabecalho-pagina',
    compacto && 'cabecalho-pagina--compacto',
    cor && `cabecalho-pagina--${cor}`,
  ]
  return (
    <header className={classes.filter(Boolean).join(' ')}>
      {antes}
      <h1 className="cabecalho-pagina__titulo">{titulo}</h1>
      {descricao && <p className="cabecalho-pagina__descricao">{descricao}</p>}
      {children}
    </header>
  )
}

export default CabecalhoPagina
