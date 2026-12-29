import { dataValida, formatarDataCurta, formatarDataLonga, hojeEmSaoPaulo } from '.'

describe('formatarDataCurta', () => {
  it('escreve o dia com dois digitos e o mes abreviado', () => {
    expect(formatarDataCurta('2026-12-15')).toBe('15 dez. 2026')
    expect(formatarDataCurta('2026-05-03')).toBe('03 mai. 2026')
  })
})

describe('formatarDataLonga', () => {
  it('escreve a data por extenso', () => {
    expect(formatarDataLonga('2026-12-15')).toBe('15 de dezembro de 2026')
    expect(formatarDataLonga('2026-03-01')).toBe('1 de março de 2026')
  })
})

describe('dataValida', () => {
  it('pede AAAA-MM-DD e um dia que existe', () => {
    expect(dataValida('2026-12-15')).toBe(true)
    expect(dataValida('2028-02-29')).toBe(true)
    expect(dataValida('2026-02-30')).toBe(false)
    expect(dataValida('2026-12-5')).toBe(false)
  })
})

describe('hojeEmSaoPaulo', () => {
  it('usa o dia de Sao Paulo, e nao o UTC', () => {
    // 15/12/2026 as 01:00 UTC ainda e 14/12 em Sao Paulo (UTC-3).
    expect(hojeEmSaoPaulo(new Date('2026-12-15T01:00:00Z'))).toBe('2026-12-14')
    expect(hojeEmSaoPaulo(new Date('2026-12-15T12:00:00Z'))).toBe('2026-12-15')
  })
})
