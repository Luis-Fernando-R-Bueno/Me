import { lerRegistro, ordenarPorData, publicados, type Registro } from '.'

const arquivo = (topo: string, texto = 'O texto.') => `---\n${topo}\n---\n\n${texto}\n`
const TOPO = 'titulo: Primeira trilha\ndata: 2026-12-15\nresumo: Um dia na serra.'

const registro = (titulo: string, data: string): Registro => ({
  secao: 'posts',
  slug: titulo,
  titulo,
  data,
  resumo: '',
  texto: '',
})

describe('lerRegistro', () => {
  it('separa o topo do texto e tira a secao e o slug do caminho', () => {
    expect(lerRegistro('../../conteudo/posts/primeira-trilha.md', arquivo(TOPO, '## Ida\n\nSubida.'))).toEqual({
      secao: 'posts',
      slug: 'primeira-trilha',
      titulo: 'Primeira trilha',
      data: '2026-12-15',
      resumo: 'Um dia na serra.',
      texto: '## Ida\n\nSubida.',
    })
  })

  it('aceita CRLF e valores entre aspas, com dois-pontos dentro', () => {
    const conteudo = arquivo('titulo: "Trilha: o começo"\ndata: 2026-12-15\nresumo: Ida.').replace(/\n/g, '\r\n')

    expect(lerRegistro('shower-thought/a.md', conteudo).titulo).toBe('Trilha: o começo')
  })

  it('para com o caminho do arquivo e o que falta', () => {
    expect(() => lerRegistro('posts/a.md', 'Sem topo.')).toThrow('Registro posts/a.md: falta o topo')
    expect(() => lerRegistro('posts/a.md', arquivo('titulo: A\ndata: 2026-12-15'))).toThrow('falta o campo "resumo"')
    expect(() => lerRegistro('posts/a.md', arquivo('titulo: A\ndata: 15/12/2026\nresumo: B'))).toThrow(
      'a data "15/12/2026"',
    )
    expect(() => lerRegistro('posts/a.md', arquivo(TOPO, ''))).toThrow('falta o texto')
    expect(() => lerRegistro('posts/Trilha Nova.md', arquivo(TOPO))).toThrow('o nome do arquivo')
    expect(() => lerRegistro('atividades/a.md', arquivo(TOPO))).toThrow('a pasta não é a de uma seção')
  })
})

describe('ordenarPorData', () => {
  it('poe o mais novo primeiro e, no mesmo dia, ordena pelo titulo', () => {
    const ordem = ordenarPorData([registro('b', '2026-01-01'), registro('c', '2026-03-01'), registro('a', '2026-01-01')])

    expect(ordem.map(({ titulo }) => titulo)).toEqual(['c', 'a', 'b'])
  })
})

describe('publicados', () => {
  it('deixa de fora os de data futura e inclui os de hoje', () => {
    const lista = publicados([registro('ontem', '2026-12-14'), registro('hoje', '2026-12-15'), registro('amanha', '2026-12-16')], '2026-12-15')

    expect(lista.map(({ titulo }) => titulo)).toEqual(['hoje', 'ontem'])
  })
})
