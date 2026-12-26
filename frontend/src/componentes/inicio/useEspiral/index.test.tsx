// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { useRef } from 'react'
import useEspiral, {
  ATRIBUTO_ESTADO,
  ESPIRAL,
  FATIAS_POR_CARTAO,
  MAXIMO_DE_CARTOES,
  VARIAVEL_ANGULO,
  VARIAVEL_ARCO,
  VARIAVEL_OPACIDADE,
  VARIAVEL_RAIO,
  completarAte,
  curvaDoCartao,
  montarMola,
  pontoNaTela,
  posicaoNaEspiral,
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

// Um palco largo, de 1400 por 800, com cartoes de 240 por 300; a camera no alto da mola.
const medidas = { largura: 1400, altura: 800, larguraDoCartao: 240, alturaDoCartao: 300 }
const mola = montarMola(medidas, 0)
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
    const estreita = { ...medidas, largura: 700 }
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
    const noAlto = posicaoNaEspiral(ultimo, quantidade, montarMola(medidas, 0))
    const naBase = posicaoNaEspiral(0, quantidade, montarMola(medidas, 1))
    const parada = montarMola(medidas, 0.5, true)

    // O alto da mola (na frente, no fim da ultima volta) no alto da area, a elipse abaixo dele.
    expect(noAlto.y).toBeCloseTo(medidas.alturaDoCartao / 2 + 2 * mola.elipse)
    expect(naBase.y).toBeCloseTo(medidas.alturaDoCartao / 2 + visivel)
    expect(posicaoNaEspiral(0, quantidade, parada).y).toBeCloseTo(medidas.alturaDoCartao / 2 + visivel)
    expect(posicaoNaEspiral(ultimo, quantidade, parada).y).toBeCloseTo(medidas.alturaDoCartao / 2 + 2 * parada.elipse)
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
    const estreita = montarMola(celular, 0)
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

  it('o da frente fica claro e por cima; o de tras, escuro e por baixo, mas sem ficar transparente', () => {
    const frente = posicaoNaEspiral(lugarDoAngulo(1), quantidade, mola)
    const atras = posicaoNaEspiral(lugarDoAngulo(1.5), quantidade, mola)

    expect(frente.luz).toBeCloseTo(1)
    expect(atras.luz).toBeCloseTo(ESPIRAL.luzAtras)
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
    const mola = montarMola(medidas, 0)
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
    const mola = montarMola(medidas, 0)
    const { arco, raio } = curvaDoCartao(mola, medidas.larguraDoCartao)
    const passo = ((arco / FATIAS_POR_CARTAO) * Math.PI) / 180

    expect(2 * raio * Math.tan(passo / 2)).toBeCloseTo(medidas.larguraDoCartao / FATIAS_POR_CARTAO, 6)
  })

  it('sem cartao, nada a enrolar', () => {
    const mola = montarMola(medidas, 0)
    expect(curvaDoCartao(mola, 0).arco).toBe(0)
  })
})

function Parte({ quantidade = 3 }: { quantidade?: number }) {
  const parte = useRef<HTMLElement>(null)
  useEspiral(parte)
  return (
    <section ref={parte} data-testid="parte">
      <div>
        <ul data-espiral-palco="">
          {Array.from({ length: quantidade }, (_, indice) => (
            <li key={indice} data-espiral-cartao="">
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
    vi.restoreAllMocks()
  })

  it('monta o palco e poe cada cartao num lugar da mola; ao desligar, tudo volta a grade', () => {
    const { getByTestId, unmount } = render(<Parte />)
    const parte = getByTestId('parte')
    const cartoes = [...parte.querySelectorAll<HTMLElement>('li')]

    expect(parte).toHaveAttribute(ATRIBUTO_ESTADO, 'ativa')
    for (const cartao of cartoes) {
      expect(cartao.style.transform).toMatch(
        /^translate\(.+\) perspective\(\d+px\) translateZ\(-?[\d.]+px\) rotateX\(-?[\d.]+deg\) rotateY\(-?[\d.]+deg\) scale\(.+\) translate\(-50%, -50%\)$/,
      )
      expect(cartao.style.getPropertyValue(VARIAVEL_ANGULO)).toMatch(/deg$/)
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
      expect(cartao.style.getPropertyValue(VARIAVEL_ANGULO)).toBe('')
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
