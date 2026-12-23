import { ordenarPorData, type Registro } from '../lerRegistro'
import { REGISTROS, agruparPorAno, registroDoEndereco, registrosDaSecao, ultimosIntercalados, vizinhos } from '.'
import { hojeEmSaoPaulo } from '../../compartilhado/datas'

const registro = (secao: Registro['secao'], slug: string, data: string): Registro => ({
  secao,
  slug,
  titulo: slug,
  data,
  resumo: '',
  texto: '',
})

const LISTA = ordenarPorData([
  registro('posts', 'primeiro', '2025-06-01'),
  registro('posts', 'segundo', '2026-01-10'),
  registro('shower-thought', 'ideia', '2026-02-01'),
  registro('posts', 'terceiro', '2026-03-05'),
])

describe('REGISTROS', () => {
  it('le os arquivos de src/conteudo, do mais novo para o mais antigo, sem data futura', () => {
    expect(REGISTROS).toEqual(ordenarPorData(REGISTROS))
    for (const { data } of REGISTROS) {
      expect(data <= hojeEmSaoPaulo()).toBe(true)
    }
  })
})

describe('registrosDaSecao', () => {
  it('fica so com os da secao, na mesma ordem', () => {
    expect(registrosDaSecao('posts', LISTA).map(({ slug }) => slug)).toEqual(['terceiro', 'segundo', 'primeiro'])
  })
})

describe('registroDoEndereco', () => {
  it('acha pelo par secao e slug', () => {
    expect(registroDoEndereco('posts', 'segundo', LISTA)?.slug).toBe('segundo')
    expect(registroDoEndereco('shower-thought', 'segundo', LISTA)).toBeNull()
    expect(registroDoEndereco('posts', undefined, LISTA)).toBeNull()
  })
})

describe('vizinhos', () => {
  it('o anterior e o mais antigo e o seguinte o mais novo, na mesma secao', () => {
    const { anterior, proximo } = vizinhos(registroDoEndereco('posts', 'segundo', LISTA)!, LISTA)

    expect(anterior?.slug).toBe('primeiro')
    expect(proximo?.slug).toBe('terceiro')
  })

  it('nas pontas, o lado sem vizinho fica vazio', () => {
    expect(vizinhos(registroDoEndereco('posts', 'primeiro', LISTA)!, LISTA).anterior).toBeNull()
    expect(vizinhos(registroDoEndereco('posts', 'terceiro', LISTA)!, LISTA).proximo).toBeNull()
    expect(vizinhos(registroDoEndereco('shower-thought', 'ideia', LISTA)!, LISTA)).toEqual({ anterior: null, proximo: null })
  })
})

describe('agruparPorAno', () => {
  it('agrupa pelo ano, do mais recente para o mais antigo', () => {
    expect(agruparPorAno(registrosDaSecao('posts', LISTA)).map(({ ano, registros }) => [ano, registros.length])).toEqual([
      ['2026', 2],
      ['2025', 1],
    ])
  })
})

describe('ultimosIntercalados', () => {
  const posts = ['p1', 'p2', 'p3'].map((slug, indice) => registro('posts', slug, `2026-03-0${9 - indice}`))
  const ideias = ['s1', 's2', 's3', 's4'].map((slug, indice) => registro('shower-thought', slug, `2026-02-0${9 - indice}`))
  const slugs = (registros: Registro[]) => registros.map(({ slug }) => slug)

  it('alterna post e shower thought, do mais novo para o mais antigo de cada um', () => {
    expect(slugs(ultimosIntercalados(2, ordenarPorData([...posts, ...ideias])))).toEqual(['p1', 's1', 'p2', 's2'])
  })

  it('quando uma secao acaba, a outra continua sozinha no fim', () => {
    expect(slugs(ultimosIntercalados(5, ordenarPorData([...posts, ...ideias])))).toEqual(['p1', 's1', 'p2', 's2', 'p3', 's3', 's4'])
  })

  it('pega no maximo a quantidade pedida de cada secao', () => {
    expect(ultimosIntercalados(5, REGISTROS).filter(({ secao }) => secao === 'posts').length).toBeLessThanOrEqual(5)
  })
})
