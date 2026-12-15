import { SECOES } from '../../registros/secoesDados'

// Os itens do menu do topo: as secoes do site, na mesma ordem.
export const ITENS_DO_MENU = SECOES.map(({ titulo, rota }) => ({ nome: titulo, rota }))

// Se o item do menu fica marcado no endereco atual: na propria secao e em qualquer registro dela.
export function itemAtivo(rotaDoItem: string, endereco: string): boolean {
  return endereco === rotaDoItem || endereco.startsWith(`${rotaDoItem}/`)
}
