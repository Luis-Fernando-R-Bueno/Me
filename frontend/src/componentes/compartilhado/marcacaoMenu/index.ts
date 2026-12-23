import { ROTA_SOBRE_MIM } from '../../../rotas'
import { SECOES } from '../../registros/secoesDados'

// Os itens do menu do topo (e das paginas do menu no rodape): a pagina About me primeiro, so como
// "About" (a pagina continua com o titulo About me), e as secoes do site na ordem inversa (Shower
// thought e Posts por ultimo).
export const ITENS_DO_MENU = [
  { nome: 'About', rota: ROTA_SOBRE_MIM },
  ...SECOES.map(({ titulo, rota }) => ({ nome: titulo, rota })).reverse(),
]

// Se o item do menu fica marcado no endereco atual: na propria pagina e, numa secao, em qualquer
// registro dela.
export function itemAtivo(rotaDoItem: string, endereco: string): boolean {
  return endereco === rotaDoItem || endereco.startsWith(`${rotaDoItem}/`)
}
