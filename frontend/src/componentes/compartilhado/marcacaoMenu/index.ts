import { ROTA_SOBRE_MIM } from '../../../rotas'
import { SECOES } from '../../registros/secoesDados'
import { TITULO_SOBRE_MIM } from '../../sobreMim/sobreMimDados'

// Os itens do menu do topo: as secoes do site, na mesma ordem, e o About me por ultimo.
export const ITENS_DO_MENU = [
  ...SECOES.map(({ titulo, rota }) => ({ nome: titulo, rota })),
  { nome: TITULO_SOBRE_MIM, rota: ROTA_SOBRE_MIM },
]

// Se o item do menu fica marcado no endereco atual: na propria pagina e, numa secao, em qualquer
// registro dela.
export function itemAtivo(rotaDoItem: string, endereco: string): boolean {
  return endereco === rotaDoItem || endereco.startsWith(`${rotaDoItem}/`)
}
