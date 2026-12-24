import { ROTA_POSTS, ROTA_SHOWER_THOUGHT } from '../../../rotas'

// As secoes do site, na ordem do menu e da pagina inicial. O id e o nome da pasta dos arquivos
// (src/conteudo/<id>) e o comeco do endereco de cada registro. A cor (classe .cor-*) e a dos cartoes
// da espiral; a corDoTitulo, a do titulo da pagina da secao (a mesma da forma dela no menu); a busca
// e o nome do campo de busca da pagina da secao, para o leitor de tela, e o texto de exemplo dele.
export const SECOES = [
  {
    id: 'posts',
    titulo: 'Posts',
    descricao: 'Textos sobre o que estou desenvolvendo e aprendendo.',
    rota: ROTA_POSTS,
    cor: 'lima',
    corDoTitulo: 'posts',
    verTudo: 'Ver todos os posts',
    busca: { rotulo: 'Buscar nos posts', exemplo: 'Busque um post' },
  },
  {
    id: 'shower-thought',
    titulo: 'Shower thought',
    descricao: 'Ideias, anotações e reflexões curtas.',
    rota: ROTA_SHOWER_THOUGHT,
    cor: 'ceu',
    corDoTitulo: 'shower-thought',
    verTudo: 'Ver todas as ideias',
    busca: { rotulo: 'Buscar nas ideias', exemplo: 'Busque uma ideia' },
  },
] as const

export type Secao = (typeof SECOES)[number]
export type IdSecao = Secao['id']

export function secaoDoId(id: IdSecao): Secao {
  return SECOES.find((secao) => secao.id === id)!
}

export function idDeSecaoValido(id: string): id is IdSecao {
  return SECOES.some((secao) => secao.id === id)
}
