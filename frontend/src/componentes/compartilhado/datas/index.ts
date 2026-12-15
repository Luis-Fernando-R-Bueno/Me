// As datas dos registros (AAAA-MM-DD, sem hora) escritas em portugues. Os meses ficam fixos aqui, e
// nao no Intl, para o texto sair igual em qualquer navegador.
const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]
const MESES_CURTOS = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']

function partes(data: string) {
  const [ano, mes, dia] = data.split('-')
  return { ano, mes: Number(mes) - 1, dia }
}

// Nas listas: 05 dez. 2026.
export function formatarDataCurta(data: string): string {
  const { ano, mes, dia } = partes(data)
  return `${dia} ${MESES_CURTOS[mes]} ${ano}`
}

// Na pagina do registro: 5 de dezembro de 2026.
export function formatarDataLonga(data: string): string {
  const { ano, mes, dia } = partes(data)
  return `${Number(dia)} de ${MESES[mes]} de ${ano}`
}

// Se a data existe no calendario, no formato AAAA-MM-DD.
export function dataValida(data: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    return false
  }
  const dia = new Date(`${data}T00:00:00Z`)
  return !Number.isNaN(dia.getTime()) && dia.toISOString().slice(0, 10) === data
}

// O dia de hoje em Sao Paulo (AAAA-MM-DD), seja qual for o fuso do computador.
export function hojeEmSaoPaulo(agora: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(agora)
}
