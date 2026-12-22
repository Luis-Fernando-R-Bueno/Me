// Busca por texto, sem acentos e sem diferenca de maiusculas. Funcoes puras.

// Sem acento e em minusculas, para "IDEIA" e "idéia" acharem "ideia".
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// As palavras digitadas, ja normalizadas e sem espacos sobrando. Busca vazia: nenhuma palavra.
export function palavrasDaBusca(busca: string): string[] {
  return normalizar(busca).split(/\s+/).filter(Boolean)
}

// Se o texto tem todas as palavras, em qualquer ordem e em qualquer parte. Sem palavras: sim.
export function temTodasAsPalavras(texto: string, palavras: string[]): boolean {
  const alvo = normalizar(texto)
  return palavras.every((palavra) => alvo.includes(palavra))
}
