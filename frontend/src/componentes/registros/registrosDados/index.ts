// Os registros publicados no site: os arquivos de src/conteudo/<secao>/, lidos no build (o Vite le
// as pastas) e conferidos por lerRegistro.
import { hojeEmSaoPaulo } from '../../compartilhado/datas'
import { lerRegistro, publicados, type Registro } from '../lerRegistro'
import type { IdSecao } from '../secoesDados'

const ARQUIVOS = import.meta.glob<string>('../../../conteudo/*/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Do mais novo para o mais antigo, sem os de data futura.
export const REGISTROS = publicados(
  Object.entries(ARQUIVOS).map(([caminho, conteudo]) => lerRegistro(caminho, conteudo)),
  hojeEmSaoPaulo(),
)

export function registrosDaSecao(secao: IdSecao, registros: Registro[] = REGISTROS): Registro[] {
  return registros.filter((registro) => registro.secao === secao)
}

// O registro do endereco (/<secao>/<slug>), ou null quando nao existe.
export function registroDoEndereco(
  secao: IdSecao,
  slug: string | undefined,
  registros: Registro[] = REGISTROS,
): Registro | null {
  return registros.find((registro) => registro.secao === secao && registro.slug === slug) ?? null
}

// O anterior (mais antigo) e o seguinte (mais novo) na mesma secao, por data.
export function vizinhos(
  registro: Registro,
  registros: Registro[] = REGISTROS,
): { anterior: Registro | null; proximo: Registro | null } {
  const daSecao = registrosDaSecao(registro.secao, registros)
  const posicao = daSecao.indexOf(registro)
  return {
    anterior: daSecao[posicao + 1] ?? null,
    proximo: posicao > 0 ? daSecao[posicao - 1] : null,
  }
}

// Os registros agrupados pelo ano, do mais recente para o mais antigo.
export function agruparPorAno(registros: Registro[]): { ano: string; registros: Registro[] }[] {
  const grupos: { ano: string; registros: Registro[] }[] = []
  for (const registro of registros) {
    const ano = registro.data.slice(0, 4)
    const grupo = grupos.find((existente) => existente.ano === ano)
    if (grupo) {
      grupo.registros.push(registro)
    } else {
      grupos.push({ ano, registros: [registro] })
    }
  }
  return grupos
}
