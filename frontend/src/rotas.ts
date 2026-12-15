// Caminhos das rotas do site. Ficam aqui (e nao no App.tsx) porque o App, o menu e as telas importam
// os mesmos caminhos.
export const ROTA_INICIO = '/'
// As duas secoes do site: a lista em /posts e /shower-thought e cada registro em
// /posts/<nome do arquivo> e /shower-thought/<nome do arquivo> (ver registros/registrosDados).
export const ROTA_POSTS = '/posts'
export const ROTA_SHOWER_THOUGHT = '/shower-thought'

// Quem faz o site.
export const ROTA_SOBRE_MIM = '/about-me'

export function rotaDoRegistro(secao: string, slug: string): string {
  return `/${secao}/${slug}`
}
