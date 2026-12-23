import { Lightbulb, NotebookPen } from 'lucide-react'
import { ROTA_POSTS, ROTA_SHOWER_THOUGHT } from '../../../rotas'
import { plural } from '../../compartilhado/plural'

// As secoes do site, na ordem do menu e da pagina inicial. O id e o nome da pasta dos arquivos
// (src/conteudo/<id>) e o comeco do endereco de cada registro. A cor (classe .cor-*) e o icone
// aparecem nos cartoes, no sumario e nos titulos; a unidade conta os registros (ex.: "4 posts"); a busca
// e o nome do campo de busca da pagina da secao, para o leitor de tela, e o texto de exemplo dele.
export const SECOES = [
  {
    id: 'posts',
    titulo: 'Posts',
    descricao: 'Textos sobre o que estou desenvolvendo e aprendendo.',
    rota: ROTA_POSTS,
    cor: 'lima',
    Icone: NotebookPen,
    unidade: ['post', 'posts'],
    verTudo: 'Ver todos os posts',
    busca: { rotulo: 'Buscar nos posts', exemplo: 'Busque um post' },
  },
  {
    id: 'shower-thought',
    titulo: 'Shower thought',
    descricao: 'Ideias, anotações e reflexões curtas.',
    rota: ROTA_SHOWER_THOUGHT,
    cor: 'ceu',
    Icone: Lightbulb,
    unidade: ['ideia', 'ideias'],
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

// Quantos registros, com a unidade da secao (ex.: "4 posts", "1 ideia").
export function contagemDaSecao(secao: Secao, quantidade: number): string {
  const [singular, varios] = secao.unidade
  return plural(quantidade, singular, varios)
}

// O id da secao na pagina inicial, para os cartoes e o sumario.
export function idNaInicio(secao: Secao): string {
  return `inicio-${secao.id}`
}
