import { corpoDaLetra } from '.'

// Uma letra de 100px de fonte, numa caixa de 50 por 100 (sem o esticamento), com a fonte de 90 para
// cima e 30 para baixo da linha de base.
const medida = {
  tamanho: 100,
  largura: 50,
  altura: 100,
  esticamento: 1,
  esquerda: -5,
  direita: 45,
  subida: 70,
  descida: 0,
  subidaDaFonte: 90,
  descidaDaFonte: 30,
}

describe('corpoDaLetra', () => {
  it('o corpo e o desenho da letra, sem o espaco da linha, com o centro no meio dele', () => {
    const corpo = corpoDaLetra(medida)

    expect(corpo.largura).toBe(40)
    expect(corpo.altura).toBe(70)
    // O desenho vai de 5 a 45 na caixa de 50: o centro dele, em 25, e o da caixa.
    expect(corpo.deslocamentoX).toBe(0)
    // A linha de base em 80 (a fonte, de 120, no meio da caixa de 100): o desenho vai de 10 a 80, com o
    // centro em 45, 5 acima do centro da caixa.
    expect(corpo.deslocamentoY).toBe(-5)
  })

  it('esticada, a letra fica mais larga, e o deslocamento na horizontal estica junto', () => {
    const corpo = corpoDaLetra({ ...medida, esquerda: 0, esticamento: 1.5 })

    expect(corpo.largura).toBeCloseTo(67.5)
    // O desenho de 0 a 45, com o centro em 22,5, 2,5 a esquerda do centro da caixa, vezes 1,5.
    expect(corpo.deslocamentoX).toBeCloseTo(-3.75)
    expect(corpo.altura).toBe(70)
  })
})
