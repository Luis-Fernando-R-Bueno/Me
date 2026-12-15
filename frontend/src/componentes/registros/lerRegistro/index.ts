// A leitura de um arquivo de registro (post ou shower thought).
//
// Cada registro e um arquivo Markdown em src/conteudo/<secao>/<slug>.md. O arquivo comeca pelo topo,
// entre duas linhas com ---, com o titulo, a data (AAAA-MM-DD) e o resumo; o resto e o texto.
import { dataValida } from '../../compartilhado/datas'
import { SECOES, idDeSecaoValido, type IdSecao } from '../secoesDados'

export type Registro = {
  secao: IdSecao
  slug: string
  titulo: string
  data: string
  resumo: string
  texto: string
}

// O slug: letras minusculas sem acento, numeros e hifens (ex.: primeira-trilha).
const FORMATO_DO_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

const CAMPOS_DO_TOPO = ['titulo', 'data', 'resumo'] as const

// Le um arquivo. O caminho termina em <secao>/<slug>.md. Um arquivo fora do formato para tudo com o
// caminho dele e o que falta, para o erro aparecer nos testes e no build antes de chegar ao site.
export function lerRegistro(caminho: string, conteudo: string): Registro {
  const [pasta, arquivo] = caminho.split('/').slice(-2)
  const slug = arquivo.replace(/\.md$/, '')
  const erro = (motivo: string) => new Error(`Registro ${pasta}/${arquivo}: ${motivo}`)

  if (!idDeSecaoValido(pasta)) {
    throw erro(`a pasta não é a de uma seção do site (${SECOES.map(({ id }) => id).join(' ou ')}).`)
  }
  if (!FORMATO_DO_SLUG.test(slug)) {
    throw erro('o nome do arquivo tem de ter só letras minúsculas sem acento, números e hifens.')
  }

  // O git ou o editor podem gravar o arquivo com CRLF.
  const partes = conteudo.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!partes) {
    throw erro('falta o topo, entre duas linhas com ---.')
  }

  const campos = new Map<string, string>()
  for (const linha of partes[1].split('\n')) {
    const separador = linha.indexOf(':')
    if (separador > 0) {
      // O valor pode vir entre aspas (ex.: titulo: "Trilha: o comeco").
      const valor = linha
        .slice(separador + 1)
        .trim()
        .replace(/^(["'])(.*)\1$/, '$2')
      campos.set(linha.slice(0, separador).trim(), valor)
    }
  }

  for (const campo of CAMPOS_DO_TOPO) {
    if (!campos.get(campo)) {
      throw erro(`falta o campo "${campo}" no topo.`)
    }
  }

  const data = campos.get('data')!
  if (!dataValida(data)) {
    throw erro(`a data "${data}" não está no formato AAAA-MM-DD ou não existe.`)
  }

  const texto = partes[2].trim()
  if (!texto) {
    throw erro('falta o texto, depois do topo.')
  }

  return { secao: pasta, slug, titulo: campos.get('titulo')!, data, resumo: campos.get('resumo')!, texto }
}

// Do mais novo para o mais antigo; no mesmo dia, pelo titulo.
export function ordenarPorData(registros: Registro[]): Registro[] {
  return [...registros].sort((a, b) => b.data.localeCompare(a.data) || a.titulo.localeCompare(b.titulo, 'pt-BR'))
}

// So os publicados: um registro com data futura fica fora do site ate o dia dele (em Sao Paulo).
export function publicados(registros: Registro[], hoje: string): Registro[] {
  return ordenarPorData(registros.filter((registro) => registro.data <= hoje))
}
