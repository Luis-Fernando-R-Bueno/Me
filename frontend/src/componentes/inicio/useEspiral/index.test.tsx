// @vitest-environment jsdom
import { fireEvent, render } from '@testing-library/react'
import { useRef } from 'react'
import useEspiral, {
  ATRIBUTO_ESTADO,
  ESPIRAL,
  FATIAS_POR_CARTAO,
  MAXIMO_DE_CARTOES,
  VARIAVEL_ARCO,
  VARIAVEL_OPACIDADE,
  VARIAVEL_RAIO,
  ATRIBUTO_FORA,
  ATRIBUTO_LADO,
  ATRIBUTO_TROCANDO,
  completarAte,
  curvaDoCartao,
  ladoVisivel,
  montarAnel,
  montarMola,
  pontoNaTela,
  posicaoNaEspiral,
  posicaoNoAnel,
  progressoDaParte,
  progressoPreso,
} from '.'

describe('completarAte', () => {
  it('repete a lista do comeco ate a quantidade, marcando as repeticoes', () => {
    expect(completarAte(['a', 'b', 'c'], 5)).toEqual([
      { item: 'a', repetido: false },
      { item: 'b', repetido: false },
      { item: 'c', repetido: false },
      { item: 'a', repetido: true },
      { item: 'b', repetido: true },
    ])
  })

  it('com a lista maior, so os primeiros; sem nada, nenhum', () => {
    expect(completarAte([1, 2, 3], 2).map(({ item }) => item)).toEqual([1, 2])
    expect(completarAte([], 10)).toEqual([])
  })
})

// Um palco largo, de 1400 por 800, com cartoes de 240 por 300; a camera no alto da mola. Sem folga (1):
// os cartoes encostados, com a separacao entre eles.
const medidas = { largura: 1400, altura: 800, larguraDoCartao: 240, alturaDoCartao: 300 }
const mola = montarMola(medidas, 0, false, 1)
const { quantidade, porVolta } = mola
const eixo = medidas.largura / 2
const meiaLargura = medidas.larguraDoCartao / 2
// O lugar do caminho em que a mola esta num angulo, em voltas.
const lugarDoAngulo = (voltas: number) => voltas * porVolta
const ultimo = quantidade - 1

// A distancia na tela entre a borda direita de um cartao e a esquerda do seguinte, as duas na mesma
// altura do cartao (a do meio).
function vaoEntre(lugar: number, area = mola, largura = medidas.larguraDoCartao) {
  const direita = pontoNaTela(lugar, largura / 2, 0, area)
  const esquerda = pontoNaTela(lugar + 1, -largura / 2, 0, area)
  return Math.hypot(esquerda.x - direita.x, esquerda.y - (direita.y - area.subida))
}

describe('montarMola', () => {
  it('cabem os cartoes por volta de cada volta, e cada um fica mais alto que o anterior uma fracao do cartao', () => {
    expect(porVolta).toBe(ESPIRAL.cartoesPorVolta)
    expect(quantidade).toBe(MAXIMO_DE_CARTOES)
    expect(mola.subida).toBeCloseTo(ESPIRAL.subidaPorCartao * medidas.alturaDoCartao)
  })

  it('numa area estreita, cabem menos por volta, pelo menos 3, e a mola nao passa da area', () => {
    const estreita = { ...medidas, largura: 560 }
    const celular = { ...medidas, largura: 300, larguraDoCartao: 170 }

    expect(montarMola(estreita, 0).porVolta).toBeLessThan(ESPIRAL.cartoesPorVolta)
    expect(montarMola(estreita, 0).porVolta).toBeGreaterThanOrEqual(3)
    expect(montarMola(celular, 0).porVolta).toBe(3)
    for (const area of [estreita, celular, medidas]) {
      const montada = montarMola(area, 0)
      for (let lugar = 0; lugar <= montada.quantidade - 1; lugar += 0.05) {
        const { x } = posicaoNaEspiral(lugar, montada.quantidade, montada)
        expect(Math.abs(x - area.largura / 2)).toBeLessThanOrEqual((area.largura - area.larguraDoCartao) / 2 + 0.001)
      }
    }
  })

  it('a camera desce do alto da mola, no comeco, ate a base, no fim; parada, a mola cabe na area', () => {
    const visivel = medidas.altura - medidas.alturaDoCartao
    const noAlto = posicaoNaEspiral(ultimo, quantidade, montarMola(medidas, 0, false, 1))
    const naBase = posicaoNaEspiral(0, quantidade, montarMola(medidas, 1, false, 1))
    const parada = montarMola(medidas, 0.5, true, 1)

    // O alto da mola (na frente, no fim da ultima volta) no alto da area, a elipse abaixo dele.
    expect(noAlto.y).toBeCloseTo(medidas.alturaDoCartao / 2 + 2 * mola.elipse)
    expect(naBase.y).toBeCloseTo(medidas.alturaDoCartao / 2 + visivel)
    expect(posicaoNaEspiral(0, quantidade, parada).y).toBeCloseTo(medidas.alturaDoCartao / 2 + visivel)
    expect(posicaoNaEspiral(ultimo, quantidade, parada).y).toBeCloseTo(medidas.alturaDoCartao / 2 + 2 * parada.elipse)
  })

  it('o aumento cresce os cartoes com a mola, encostados, sem passar das bordas nem da altura da area', () => {
    const aumentada = montarMola(medidas, 0)
    const larguraNaMola = medidas.larguraDoCartao * aumentada.tamanho
    expect(aumentada.tamanho).toBeCloseTo(ESPIRAL.aumento)
    expect(aumentada.porVolta).toBe(mola.porVolta)
    expect(aumentada.raio).toBeGreaterThan(mola.raio)
    expect(aumentada.subida).toBeCloseTo(mola.subida * aumentada.tamanho)
    // Sem brechas: os cartoes, maiores, continuam encostados.
    for (let lugar = 0; lugar < aumentada.quantidade - 1; lugar += 0.1) {
      expect(vaoEntre(lugar, aumentada, larguraNaMola)).toBeLessThanOrEqual(ESPIRAL.separacao + 0.01)
    }
    expect(vaoEntre(porVolta - 0.5, aumentada, larguraNaMola)).toBeGreaterThan(0.9 * ESPIRAL.separacao)
    // Abaixo de 1, nada encolhe; sem aumento, o tamanho do CSS.
    expect(montarMola(medidas, 0, false, 0.5).tamanho).toBe(1)
    expect(mola.tamanho).toBe(1)
    // Numa area apertada, crescem menos, ate as bordas (com a metade do cartao aumentado) e a altura.
    for (const area of [{ ...medidas, largura: 900 }, { ...medidas, altura: 400 }, medidas]) {
      for (const montada of [montarMola(area, 0), montarAnel(area, 10)]) {
        const largura = area.larguraDoCartao * montada.tamanho
        expect(montada.tamanho).toBeGreaterThanOrEqual(1)
        expect(montada.tamanho).toBeLessThanOrEqual(ESPIRAL.aumento)
        expect(area.alturaDoCartao * montada.tamanho).toBeLessThanOrEqual(ESPIRAL.alturaMaxima * area.altura + 0.01)
        for (let lugar = 0; lugar < montada.quantidade - 1; lugar += 0.05) {
          const { x } = montada.subida === 0 ? posicaoNoAnel(lugar, montada) : posicaoNaEspiral(lugar, montada.quantidade, montada)
          expect(Math.abs(x - area.largura / 2)).toBeLessThanOrEqual((area.largura - largura) / 2 + 0.5)
        }
      }
    }
    expect(montarAnel({ ...medidas, altura: 400 }, 10).tamanho).toBeLessThan(ESPIRAL.aumento)
  })

})

describe('montarAnel e posicaoNoAnel', () => {
  const anel = montarAnel(medidas, 10, 1)

  it('poe todos os registros numa volta so, sem subir, com o cartao da frente no meio da area', () => {
    expect(anel.porVolta).toBe(10)
    expect(anel.quantidade).toBe(10)
    expect(anel.subida).toBe(0)
    const alturas = [0, 2.5, 5, 7.5].map((lugar) => posicaoNoAnel(lugar, anel).alturaDoEixo)
    expect(alturas.every((altura) => altura === anel.base)).toBe(true)
    expect(posicaoNoAnel(0, anel).y).toBeCloseTo(medidas.altura / 2)
  })

  it('cada cartao encosta no seguinte pela borda, com a separacao, e o anel nao passa da area', () => {
    for (let lugar = 0; lugar < anel.porVolta; lugar += 0.1) {
      expect(vaoEntre(lugar, anel)).toBeLessThanOrEqual(ESPIRAL.separacao + 0.01)
      expect(Math.abs(posicaoNoAnel(lugar, anel).x - eixo)).toBeLessThanOrEqual((medidas.largura - medidas.larguraDoCartao) / 2 + 0.001)
    }
    // Numa area estreita, cabem menos (pelo menos 3).
    const estreito = montarAnel({ ...medidas, largura: 560 }, 10)
    expect(estreito.porVolta).toBeLessThan(10)
    expect(estreito.porVolta).toBeGreaterThanOrEqual(3)
  })

  it('o anel da a volta inteira, sem sumir: o fim da volta encosta no comeco', () => {
    const frente = posicaoNoAnel(0, anel)
    const atras = posicaoNoAnel(5, anel)

    expect(posicaoNoAnel(2.5, anel).angulo).toBeCloseTo(90)
    expect(posicaoNoAnel(9.9999, anel).x).toBeCloseTo(frente.x, 0)
    expect(posicaoNoAnel(9.9999, anel).y).toBeCloseTo(frente.y, 0)
    expect(frente.camada).toBeGreaterThan(atras.camada)
    for (let lugar = 0; lugar < anel.porVolta; lugar += 0.25) {
      expect(posicaoNoAnel(lugar, anel).opacidade).toBe(1)
      expect(posicaoNoAnel(lugar, anel).escala).toBe(1)
    }
  })
})

describe('posicaoNaEspiral', () => {
  it('orbita um so eixo vertical, no meio da area: a direita, a esquerda e, na frente e atras, no eixo', () => {
    const direita = posicaoNaEspiral(lugarDoAngulo(0.25), quantidade, mola).x
    const esquerda = posicaoNaEspiral(lugarDoAngulo(0.75), quantidade, mola).x

    expect(posicaoNaEspiral(lugarDoAngulo(0), quantidade, mola).x).toBeCloseTo(eixo)
    expect(direita).toBeGreaterThan(eixo)
    expect(posicaoNaEspiral(lugarDoAngulo(0.5), quantidade, mola).x).toBeCloseTo(eixo)
    expect(esquerda).toBeLessThan(eixo)
    expect(direita - eixo).toBeCloseTo(eixo - esquerda)
    // O lado de tras fica mais perto do eixo: um pouco antes do lado direito, mais longe que depois.
    const naFrente = posicaoNaEspiral(lugarDoAngulo(0.2), quantidade, mola).x - eixo
    const atras = posicaoNaEspiral(lugarDoAngulo(0.3), quantidade, mola).x - eixo
    expect(naFrente).toBeGreaterThan(atras)
  })

  it('cada cartao fica mais alto que o anterior, e cada volta mais alta que a de baixo', () => {
    const naFrente = [0, 1, 2].map((volta) => posicaoNaEspiral(lugarDoAngulo(volta), quantidade, mola).y)
    expect(naFrente[1]).toBeCloseTo(naFrente[0] - porVolta * mola.subida)
    expect(naFrente[2]).toBeLessThan(naFrente[1])
    // Vista de cima: na frente, o cartao fica abaixo do eixo; atras, acima.
    const frente = posicaoNaEspiral(lugarDoAngulo(1), quantidade, mola)
    const atras = posicaoNaEspiral(lugarDoAngulo(1.5), quantidade, mola)
    expect(frente.y).toBeGreaterThan(frente.alturaDoEixo)
    expect(atras.y).toBeLessThan(atras.alturaDoEixo)
  })

  it('cada cartao encosta no seguinte pela borda, com a separacao, em qualquer ponto da volta', () => {
    for (let lugar = 0; lugar < ultimo; lugar += 0.1) {
      expect(vaoEntre(lugar)).toBeLessThanOrEqual(ESPIRAL.separacao + 0.01)
    }
    // Na frente, quase a separacao inteira (a quina entre os dois fica um pouco para tras); atras,
    // menor, como tudo la.
    expect(vaoEntre(porVolta - 0.5)).toBeGreaterThan(0.9 * ESPIRAL.separacao)
    expect(vaoEntre(porVolta / 2 - 0.5)).toBeLessThan(ESPIRAL.separacao)
    // Tambem numa area estreita, com menos cartoes por volta.
    const celular = { ...medidas, largura: 360, larguraDoCartao: 170, alturaDoCartao: 212 }
    const estreita = montarMola(celular, 0, false, 1)
    for (let lugar = 0; lugar < estreita.quantidade - 1; lugar += 0.1) {
      expect(vaoEntre(lugar, estreita, celular.larguraDoCartao)).toBeLessThanOrEqual(ESPIRAL.separacao + 0.01)
    }
  })

  it('na frente, o cartao fica do tamanho dele; atras, menor; e cada um virado para fora da mola', () => {
    const naFrente = lugarDoAngulo(1)
    const largura = pontoNaTela(naFrente, meiaLargura, 0, mola).x - pontoNaTela(naFrente, -meiaLargura, 0, mola).x
    // Quase exato: vista de cima, a frente fica um pouco para tras.
    expect(Math.abs(largura - medidas.larguraDoCartao)).toBeLessThan(0.01 * medidas.larguraDoCartao)
    const atras = lugarDoAngulo(1.5)
    // Atras aparece o verso: a borda direita do cartao fica a esquerda.
    const larguraAtras = pontoNaTela(atras, -meiaLargura, 0, mola).x - pontoNaTela(atras, meiaLargura, 0, mola).x
    expect(larguraAtras).toBeGreaterThan(0)
    expect(larguraAtras).toBeLessThan(0.7 * medidas.larguraDoCartao)
    expect(posicaoNaEspiral(lugarDoAngulo(0.25), quantidade, mola).angulo).toBeCloseTo(90)
  })

  it('o da frente fica por cima; o de tras, por baixo, mas sem ficar transparente', () => {
    const frente = posicaoNaEspiral(lugarDoAngulo(1), quantidade, mola)
    const atras = posicaoNaEspiral(lugarDoAngulo(1.5), quantidade, mola)

    expect(frente.camada).toBeGreaterThan(atras.camada)
    // Cada cartao e uma camada: nao se ve um atraves do outro.
    expect(frente.opacidade).toBe(1)
    expect(atras.opacidade).toBe(1)
    expect(frente.escala).toBe(1)
  })

  it('nos lados da mola, onde um vizinho passa por cima do outro, fica por cima o mais perto da frente', () => {
    const antesDoLado = posicaoNaEspiral(lugarDoAngulo(0.2), quantidade, mola)
    const depoisDoLado = posicaoNaEspiral(lugarDoAngulo(0.3), quantidade, mola)
    expect(antesDoLado.camada).toBeGreaterThan(depoisDoLado.camada)
  })

  it('entre o alto e a base, some subindo alem do alto e reaparece abaixo da base, sem ficar em cima de outro', () => {
    const alto = posicaoNaEspiral(ultimo, quantidade, mola)
    const saindo = posicaoNaEspiral(ultimo + 0.25, quantidade, mola)
    const voltando = posicaoNaEspiral(ultimo + 0.75, quantidade, mola)
    const base = posicaoNaEspiral(0, quantidade, mola)

    // Continua pelo caminho da mola: acima do alto, um pouco mais adiante na volta (a direita), e abaixo
    // da base, um pouco antes (a esquerda).
    expect(saindo.y).toBeLessThan(alto.y - 0.2 * mola.subida)
    expect(saindo.x).toBeGreaterThan(alto.x)
    expect(saindo.opacidade).toBeCloseTo(0.5)
    expect(saindo.escala).toBeLessThan(alto.escala)
    expect(voltando.y).toBeGreaterThan(base.y + 0.2 * mola.subida)
    expect(voltando.x).toBeLessThan(base.x)
    expect(voltando.opacidade).toBeCloseTo(0.5)
    expect(posicaoNaEspiral(ultimo + 0.5, quantidade, mola).opacidade).toBeCloseTo(0)
  })
})
describe('progressoPreso', () => {
  it('vai de 0, com o topo da parte no topo da tela, a 1, com o fim dela no fim da tela', () => {
    expect(progressoPreso(0, 4800, 800)).toBe(0)
    expect(progressoPreso(-2000, 4800, 800)).toBeCloseTo(0.5)
    expect(progressoPreso(-4000, 4800, 800)).toBe(1)
  })

  it('fica em 0 antes de prender e em 1 depois de soltar; sem percurso, 0', () => {
    expect(progressoPreso(500, 4800, 800)).toBe(0)
    expect(progressoPreso(-6000, 4800, 800)).toBe(1)
    expect(progressoPreso(0, 800, 800)).toBe(0)
  })
})

describe('progressoDaParte', () => {
  it('vai de 0, com a parte entrando por baixo, a 1, com ela saindo por cima', () => {
    expect(progressoDaParte(800, 3200, 800)).toBe(0)
    expect(progressoDaParte(-1200, 3200, 800)).toBeCloseTo(0.5)
    expect(progressoDaParte(-3200, 3200, 800)).toBe(1)
  })

  it('fica entre 0 e 1 antes e depois', () => {
    expect(progressoDaParte(2000, 3200, 800)).toBe(0)
    expect(progressoDaParte(-9000, 3200, 800)).toBe(1)
  })
})

describe('curvaDoCartao', () => {
  const medidas = { largura: 1600, altura: 900, larguraDoCartao: 300, alturaDoCartao: 375 }

  it('enrola o cartao num arco menor que a parte dele na volta, deixando o vao entre os cartoes', () => {
    const mola = montarMola(medidas, 0, false, 1)
    const { arco, raio } = curvaDoCartao(mola, medidas.larguraDoCartao)
    const parteDaVolta = 360 / mola.porVolta

    expect(arco).toBeLessThan(parteDaVolta)
    // O vao, no cilindro, e a separacao do useEspiral (a menos da diferenca entre o arco e as faixas).
    const cilindro = (medidas.larguraDoCartao / arco) * (180 / Math.PI)
    expect(((parteDaVolta - arco) * Math.PI) / 180 * cilindro).toBeCloseTo(ESPIRAL.separacao, 1)
    // As faixas, planas, ficam pouco mais longe do eixo que a face do prisma de antes.
    expect(raio).toBeGreaterThan(mola.raio)
    expect(raio).toBeLessThan(mola.raio * 1.1)
  })

  it('as faixas encostam uma na outra: a largura de cada uma e a corda do pedaco dela no arco', () => {
    const mola = montarMola(medidas, 0, false, 1)
    const { arco, raio } = curvaDoCartao(mola, medidas.larguraDoCartao)
    const passo = ((arco / FATIAS_POR_CARTAO) * Math.PI) / 180

    expect(2 * raio * Math.tan(passo / 2)).toBeCloseTo(medidas.larguraDoCartao / FATIAS_POR_CARTAO, 6)
  })

  it('sem cartao, nada a enrolar', () => {
    const mola = montarMola(medidas, 0)
    expect(curvaDoCartao(mola, 0).arco).toBe(0)
  })
})

describe('ladoVisivel', () => {
  const { arco } = curvaDoCartao(mola, medidas.larguraDoCartao)

  it('de frente, so a frente; de costas, so o verso; de perfil, os dois', () => {
    expect(ladoVisivel(0, arco, mola)).toBe('frente')
    expect(ladoVisivel(360, arco, mola)).toBe('frente')
    expect(ladoVisivel(-20, arco, mola)).toBe('frente')
    expect(ladoVisivel(90, arco, mola)).toBe('ambos')
    expect(ladoVisivel(-90, arco, mola)).toBe('ambos')
    expect(ladoVisivel(180, arco, mola)).toBe('verso')
    expect(ladoVisivel(-180, arco, mola)).toBe('verso')
    expect(ladoVisivel(540, arco, mola)).toBe('verso')
  })

  it('a folga vai alem do perfil para os dois lados: um cartao largo (com o arco maior) chega antes nele', () => {
    // O angulo do perfil: o olho na linha da face do prisma.
    const perfil = Math.acos(mola.raio / (mola.raio + mola.perspectiva)) * (180 / Math.PI)
    expect(ladoVisivel(perfil - arco / 2 - ESPIRAL.folgaDoLado - 1, arco, mola)).toBe('frente')
    expect(ladoVisivel(perfil - arco / 2 - ESPIRAL.folgaDoLado + 1, arco, mola)).toBe('ambos')
    expect(ladoVisivel(perfil + arco / 2 + ESPIRAL.folgaDoLado - 1, arco, mola)).toBe('ambos')
    expect(ladoVisivel(perfil + arco / 2 + ESPIRAL.folgaDoLado + 1, arco, mola)).toBe('verso')
    expect(ladoVisivel(perfil - arco / 2 - ESPIRAL.folgaDoLado - 1, arco + 10, mola)).toBe('ambos')
  })
})

function Parte({ quantidade = 3, unicos = quantidade, carrossel = false }: { quantidade?: number; unicos?: number; carrossel?: boolean }) {
  const parte = useRef<HTMLElement>(null)
  useEspiral(parte, carrossel)
  return (
    <section ref={parte} data-testid="parte">
      <div>
        <ul data-espiral-palco="">
          {Array.from({ length: quantidade }, (_, indice) => (
            <li key={indice} data-espiral-cartao="" aria-hidden={indice >= unicos ? 'true' : undefined}>
              Cartao {indice}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

describe('useEspiral', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  // Um palco de 1400 por 800, com cartoes de 240 por 300 e cada quadro desenhado na hora, com o topo do
  // palco (e da parte) em topo. rolar muda o topo e manda a rolagem.
  function montarTela(topo: number) {
    const largura = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(240)
    const altura = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(300)
    const caixa = vi.spyOn(Element.prototype, 'getBoundingClientRect')
    caixa.mockReturnValue({ width: 1400, height: 800, top: topo } as DOMRect)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((quadro) => {
      quadro(0)
      return 0
    })
    const rolar = (novo: number) => {
      caixa.mockReturnValue({ width: 1400, height: 800, top: novo } as DOMRect)
      fireEvent.scroll(window)
    }
    return { largura, altura, rolar }
  }
  const mostrados = (parte: HTMLElement) =>
    [...parte.querySelectorAll<HTMLElement>('li')].filter((cartao) => cartao.style.display !== 'none')
  const fora = (cartao: HTMLElement) => cartao.hasAttribute(ATRIBUTO_FORA)

  it('monta o palco e poe cada cartao num lugar da mola; ao desligar, tudo volta a grade', () => {
    const { getByTestId, unmount } = render(<Parte />)
    const parte = getByTestId('parte')
    const cartoes = [...parte.querySelectorAll<HTMLElement>('li')]

    expect(parte).toHaveAttribute(ATRIBUTO_ESTADO, 'ativa')
    for (const cartao of cartoes) {
      expect(cartao.style.transform).toMatch(
        /^translate\(.+\) perspective\(\d+px\) translateZ\(-?[\d.]+px\) rotateX\(-?[\d.]+deg\) rotateY\(-?[\d.]+deg\) scale\(.+\) translate\(-50%, -50%\)$/,
      )
      expect(cartao.style.getPropertyValue(VARIAVEL_OPACIDADE)).not.toBe('')
      expect(cartao.style.opacity).toBe('')
      expect(cartao.style.zIndex).not.toBe('')
    }
    expect(parte.style.getPropertyValue(VARIAVEL_ARCO)).toMatch(/deg$/)
    expect(parte.style.getPropertyValue(VARIAVEL_RAIO)).toMatch(/px$/)

    unmount()

    expect(parte).not.toHaveAttribute(ATRIBUTO_ESTADO)
    for (const cartao of cartoes) {
      expect(cartao.style.transform).toBe('')
      expect(cartao.style.getPropertyValue(VARIAVEL_OPACIDADE)).toBe('')
    }
    expect(parte.style.getPropertyValue(VARIAVEL_ARCO)).toBe('')
  })

  it('so mostra os cartoes que cabem na mola; ao desligar, todos voltam', () => {
    // Um palco estreito, de 360 por 800, e cartoes de 170 por 212: 3 por volta.
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(170)
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(212)
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ width: 360, height: 800, top: 0 } as DOMRect)
    const cabem = montarMola({ largura: 360, altura: 800, larguraDoCartao: 170, alturaDoCartao: 212 }, 0).quantidade

    const { getByTestId, unmount } = render(<Parte quantidade={MAXIMO_DE_CARTOES} />)
    const cartoes = [...getByTestId('parte').querySelectorAll<HTMLElement>('li')]

    expect(cabem).toBeLessThan(MAXIMO_DE_CARTOES)
    expect(cartoes.filter((cartao) => cartao.style.display === 'none')).toHaveLength(MAXIMO_DE_CARTOES - cabem)
    expect(cartoes.slice(0, cabem).every((cartao) => cartao.style.display === '' && cartao.style.transform !== '')).toBe(true)

    unmount()

    expect(cartoes.every((cartao) => cartao.style.display === '')).toBe(true)
  })

  it('no carrossel, so os registros sem repeticao, todos na mesma altura; a troca desliza e volta', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(240)
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(300)
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue({ width: 1400, height: 800, top: 0 } as DOMRect)
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((quadro) => {
      quadro(0)
      return 0
    })
    vi.useFakeTimers()

    const { getByTestId, rerender } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const parte = getByTestId('parte')
    const cartoes = [...parte.querySelectorAll<HTMLElement>('li')]
    const alturas = () => new Set(cartoes.slice(0, 10).map((cartao) => cartao.style.transform.split(' perspective')[0]))
    expect(alturas().size).toBeGreaterThan(1)

    rerender(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} carrossel />)

    expect(parte).toHaveAttribute(ATRIBUTO_TROCANDO)
    expect(cartoes.slice(10).every((cartao) => cartao.style.display === 'none')).toBe(true)
    expect(cartoes.slice(0, 10).every((cartao) => cartao.style.display === '')).toBe(true)
    // O transform comeca pelo lugar do eixo na tela: no anel, o mesmo para todos.
    expect(alturas().size).toBe(1)
    vi.advanceTimersByTime(ESPIRAL.duracaoDaTroca + 100)
    expect(parte).not.toHaveAttribute(ATRIBUTO_TROCANDO)

    rerender(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)

    expect(cartoes.every((cartao) => cartao.style.display === '')).toBe(true)
    vi.useRealTimers()
  })

  it('mede os cartoes so ao ligar e ao mudar o tamanho da janela, e nao a cada rolagem', () => {
    const tela = montarTela(0)
    const estilo = vi.spyOn(window, 'getComputedStyle')
    const { getByTestId } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const primeiro = mostrados(getByTestId('parte'))[0]

    expect(tela.largura).toHaveBeenCalled()
    expect(tela.altura).toHaveBeenCalled()
    expect(estilo).toHaveBeenCalled()
    tela.largura.mockClear()
    tela.altura.mockClear()
    estilo.mockClear()

    // A rolagem redesenha (o cartao anda), sem medir de novo.
    const antes = primeiro.style.transform
    tela.rolar(-300)
    expect(primeiro.style.transform).not.toBe(antes)
    expect(tela.largura).not.toHaveBeenCalled()
    expect(tela.altura).not.toHaveBeenCalled()
    expect(estilo).not.toHaveBeenCalled()

    fireEvent(window, new Event('resize'))
    expect(tela.largura).toHaveBeenCalled()
    expect(tela.altura).toHaveBeenCalled()
    expect(estilo).toHaveBeenCalled()
  })

  it('marca os cartoes todos acima ou abaixo da tela e os desmarca quando eles voltam', () => {
    // O palco bem abaixo da tela: todos fora.
    const tela = montarTela(5000)
    const { getByTestId } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const cartoes = mostrados(getByTestId('parte'))
    expect(cartoes.length).toBeGreaterThan(0)
    expect(cartoes.every(fora)).toBe(true)

    // Com o palco na tela e a camera no alto da mola: os do alto voltam; os da base, abaixo da tela
    // (a mola e mais alta que ela), continuam fora.
    tela.rolar(0)
    const voltaram = cartoes.filter((cartao) => !fora(cartao))
    expect(voltaram.length).toBeGreaterThan(0)
    expect(voltaram.length).toBeLessThan(cartoes.length)
    // So a marca: o cartao em si nao e escondido (o CSS tira so a capa e a legenda curva, e o link
    // continua no Tab e no leitor de tela).
    expect(cartoes.every((cartao) => cartao.style.display === '' && cartao.style.visibility === '')).toBe(true)

    // O palco bem acima da tela: todos fora de novo.
    tela.rolar(-5000)
    expect(cartoes.every(fora)).toBe(true)
  })

  it('na troca de modo, nada e marcado fora da tela, com os dois lados de cada cartao; no fim, tudo e marcado de novo', () => {
    montarTela(5000)
    // So o relogio do fim da troca: os quadros continuam desenhados na hora (montarTela).
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    const { getByTestId, rerender } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const parte = getByTestId('parte')
    expect(mostrados(parte).every(fora)).toBe(true)

    rerender(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} carrossel />)
    const noAnel = mostrados(parte)
    expect(parte).toHaveAttribute(ATRIBUTO_TROCANDO)
    expect(noAnel.some(fora)).toBe(false)
    expect(noAnel.every((cartao) => cartao.getAttribute(ATRIBUTO_LADO) === 'ambos')).toBe(true)

    vi.advanceTimersByTime(ESPIRAL.duracaoDaTroca + 100)
    expect(parte).not.toHaveAttribute(ATRIBUTO_TROCANDO)
    expect(noAnel.every(fora)).toBe(true)
    // No anel, os de tras ficam de costas.
    expect(noAnel.some((cartao) => cartao.getAttribute(ATRIBUTO_LADO) === 'verso')).toBe(true)
  })

  it('marca o lado de cada cartao: de frente, de perfil e de costas', () => {
    montarTela(0)
    const { getByTestId } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const lados = new Set(mostrados(getByTestId('parte')).map((cartao) => cartao.getAttribute(ATRIBUTO_LADO)))

    expect(lados).toEqual(new Set(['frente', 'ambos', 'verso']))
  })

  it('ao desligar, tira as marcas de fora da tela e de lado', () => {
    const tela = montarTela(0)
    const { getByTestId, unmount } = render(<Parte quantidade={MAXIMO_DE_CARTOES} unicos={10} />)
    const cartoes = [...getByTestId('parte').querySelectorAll<HTMLElement>('li')]
    tela.rolar(5000)
    expect(cartoes.some(fora)).toBe(true)
    expect(cartoes.some((cartao) => cartao.hasAttribute(ATRIBUTO_LADO))).toBe(true)

    unmount()

    expect(cartoes.some(fora)).toBe(false)
    expect(cartoes.some((cartao) => cartao.hasAttribute(ATRIBUTO_LADO))).toBe(false)
  })

  it('com o sistema pedindo menos movimento, a espiral fica montada, mas parada', () => {
    const original = window.matchMedia
    window.matchMedia = ((consulta: string) => ({ matches: consulta.includes('reduce') })) as typeof window.matchMedia
    const adicionar = vi.spyOn(window, 'addEventListener')

    const { getByTestId } = render(<Parte />)

    expect(getByTestId('parte')).toHaveAttribute(ATRIBUTO_ESTADO, 'ativa')
    expect(adicionar.mock.calls.map(([evento]) => evento)).not.toContain('scroll')
    window.matchMedia = original
  })
})
