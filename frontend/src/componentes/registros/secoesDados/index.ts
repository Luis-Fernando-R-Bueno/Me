import { ROTA_POSTS, ROTA_SHOWER_THOUGHT } from '../../../rotas'

// As secoes do site, na ordem do menu e da pagina inicial. O id e o nome da pasta dos arquivos
// (src/conteudo/<id>) e o comeco do endereco de cada registro.
export const SECOES = [
  {
    id: 'posts',
    titulo: 'Posts',
    descricao: 'Textos sobre o que estou desenvolvendo e aprendendo.',
    rota: ROTA_POSTS,
  },
  {
    id: 'shower-thought',
    titulo: 'Shower thought',
    descricao: 'Ideias, anotações e reflexões curtas.',
    rota: ROTA_SHOWER_THOUGHT,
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
