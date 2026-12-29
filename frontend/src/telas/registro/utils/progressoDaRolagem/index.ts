// Quanto da pagina ja passou, de 0 (no topo) a 1 (no fim), para a barra de progresso. Uma pagina que
// cabe inteira na janela fica em 0.
export function progressoDaRolagem(rolado: number, alturaDaPagina: number, alturaDaJanela: number): number {
  const total = alturaDaPagina - alturaDaJanela
  if (total <= 0) {
    return 0
  }
  return Math.min(1, Math.max(0, rolado / total))
}
