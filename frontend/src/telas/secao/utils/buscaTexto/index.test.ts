import { normalizar, palavrasDaBusca, temTodasAsPalavras } from '.'

describe('buscaTexto', () => {
  it('ignora acentos e maiusculas', () => {
    expect(normalizar('Apostila e Ação')).toBe('apostila e acao')
  })

  it('separa as palavras e ignora os espacos sobrando', () => {
    expect(palavrasDaBusca('  Planilha   SITE ')).toEqual(['planilha', 'site'])
    expect(palavrasDaBusca('   ')).toEqual([])
  })

  it('acha o texto com todas as palavras, em qualquer ordem', () => {
    expect(temTodasAsPalavras('Trocando uma planilha por um site', ['site', 'planilha'])).toBe(true)
    expect(temTodasAsPalavras('Trocando uma planilha por um site', ['site', 'agenda'])).toBe(false)
    expect(temTodasAsPalavras('Qualquer texto', [])).toBe(true)
  })
})
