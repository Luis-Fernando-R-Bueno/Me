import { UserRound } from 'lucide-react'

// Os textos da pagina About me: o titulo (o mesmo do menu), a descricao para buscadores e a
// apresentacao em ingles e em portugues, nessa ordem. A cor (classe .cor-*), o icone e o resumo sao os
// do cartao da pagina inicial.
export const TITULO_SOBRE_MIM = 'About me'
export const COR_SOBRE_MIM = 'lilas'
export const ICONE_SOBRE_MIM = UserRound
export const RESUMO_SOBRE_MIM = 'Quem sou eu'

export const DESCRICAO_SOBRE_MIM = 'About Luis Fernando Rodrigues Bueno and what this website is for.'

export type VersaoSobreMim = {
  // O idioma do texto (atributo lang), para o leitor de tela pronunciar certo, e o nome dele, na
  // etiqueta acima do texto.
  idioma: string
  nomeDoIdioma: string
  paragrafos: string[]
}

export const VERSOES_SOBRE_MIM: VersaoSobreMim[] = [
  {
    idioma: 'en',
    nomeDoIdioma: 'English',
    paragrafos: [
      "Hi! I'm Luis Fernando Rodrigues Bueno.",
      "This is my personal website, the place where I keep track of what I'm building and learning.",
      'In the posts, I write longer pieces about my projects and studies. In the shower thoughts, I keep ideas, notes and short reflections that come up along the way.',
    ],
  },
  {
    idioma: 'pt-br',
    nomeDoIdioma: 'Português',
    paragrafos: [
      'Olá! Eu sou Luis Fernando Rodrigues Bueno.',
      'Este é o meu site pessoal, o lugar onde eu registro o que estou desenvolvendo e aprendendo.',
      'Nos posts, escrevo textos mais completos sobre os meus projetos e estudos. Nos shower thoughts, guardo ideias, anotações e reflexões curtas que aparecem no dia a dia.',
    ],
  },
]
