import { normalizar } from '../../compartilhado/buscaTexto'

// Os subtitulos do texto de um registro (as linhas com # e ##, que viram h2 na pagina), para o
// sumario "Nesta pagina". Funcoes puras: o texto e o mesmo no build e no navegador.

// O id de um subtitulo, para o link do sumario: sem acento, em minusculas e com hifens.
export function idDoTitulo(titulo: string): string {
  return `parte-${normalizar(titulo)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`
}

// O texto de um titulo em Markdown sem as marcacoes: o link fica so com o texto, e o codigo, o negrito
// e o italico perdem os sinais.
function semMarcacao(titulo: string): string {
  return titulo
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*_~]/g, '')
    .trim()
}

export type TituloDoTexto = { id: string; titulo: string }

// Os subtitulos, na ordem do texto, sem contar as linhas dentro dos blocos de codigo.
export function titulosDoTexto(texto: string): TituloDoTexto[] {
  const titulos: TituloDoTexto[] = []
  let noCodigo = false

  for (const linha of texto.split(/\r?\n/)) {
    if (/^\s{0,3}(```|~~~)/.test(linha)) {
      noCodigo = !noCodigo
      continue
    }
    const achado = noCodigo ? null : /^ {0,3}#{1,2}\s+(.+?)(\s+#+)?\s*$/.exec(linha)
    if (achado) {
      const titulo = semMarcacao(achado[1])
      titulos.push({ id: idDoTitulo(titulo), titulo })
    }
  }
  return titulos
}
