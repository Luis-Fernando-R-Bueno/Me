import type { ReactNode } from 'react'
import TituloAnimado from '../tituloAnimado'
import './styles.css'

type CabecalhoPaginaProps = {
  // O que vem antes de tudo (a flecha de volta de um registro).
  antes?: ReactNode
  titulo: ReactNode
  descricao?: string
  // Titulo menor, para os titulos longos (o de um registro).
  compacto?: boolean
  // As letras do titulo rolam ao passar o mouse (tituloAnimado). Desligado na pagina de um registro.
  animado?: boolean
  // Na coluna de leitura no meio da pagina (.conteudo--coluna), como o texto embaixo: todas as
  // paginas menos a inicial.
  coluna?: boolean
  // O que vem embaixo da descricao (a data de um registro, a busca da pagina inicial).
  children?: ReactNode
}

// A abertura de uma pagina: o titulo grande (o h1) e, quando tem, a descricao em cinza. Um titulo so de
// texto rola as letras ao passar o mouse (tituloAnimado), menos o de um registro; o da pagina inicial,
// montado com partes, tem a propria animacao.
function CabecalhoPagina({
  antes,
  titulo,
  descricao,
  compacto = false,
  animado = true,
  coluna = false,
  children,
}: CabecalhoPaginaProps) {
  const classes = ['conteudo', coluna && 'conteudo--coluna', 'cabecalho-pagina', compacto && 'cabecalho-pagina--compacto']
  return (
    <header className={classes.filter(Boolean).join(' ')}>
      {antes}
      <h1 className="cabecalho-pagina__titulo">{animado && typeof titulo === 'string' ? <TituloAnimado texto={titulo} /> : titulo}</h1>
      {descricao && <p className="cabecalho-pagina__descricao">{descricao}</p>}
      {children}
    </header>
  )
}

export default CabecalhoPagina
