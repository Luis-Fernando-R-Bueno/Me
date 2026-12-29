// @vitest-environment jsdom
import { ALCANCE_PONTOS, animarPontos, espacamentoParaLargura, montarGrade, PARAMETROS_PONTOS, pontoEmOnda, ruido } from '.'

describe('espacamentoParaLargura', () => {
  it('afasta os pontos em telas menores', () => {
    expect(espacamentoParaLargura(390)).toBe(PARAMETROS_PONTOS.espacamento.celular)
    expect(espacamentoParaLargura(800)).toBe(PARAMETROS_PONTOS.espacamento.tablet)
    expect(espacamentoParaLargura(1440)).toBe(PARAMETROS_PONTOS.espacamento.computador)
  })
})

describe('ruido', () => {
  it('fica entre 0 e 1, e o mesmo para o mesmo ponto e varia aos poucos', () => {
    for (let i = 0; i < 200; i++) {
      const valor = ruido(i * 0.37, i * 0.19)
      expect(valor).toBeGreaterThanOrEqual(0)
      expect(valor).toBeLessThanOrEqual(1)
    }
    expect(ruido(3.3, 7.7)).toBe(ruido(3.3, 7.7))
    expect(Math.abs(ruido(3.3, 7.7) - ruido(3.31, 7.7))).toBeLessThan(0.05)
  })
})

describe('pontoEmOnda', () => {
  it('desloca o ponto no maximo o alcance e mantem a opacidade e o aperto nos limites', () => {
    for (let i = 0; i < 300; i++) {
      const ponto = pontoEmOnda(i * 13, i * 7, i * 0.5)
      expect(Math.hypot(ponto.dx, ponto.dy)).toBeLessThanOrEqual(ALCANCE_PONTOS)
      expect(ponto.opacidade).toBeGreaterThanOrEqual(0)
      expect(ponto.opacidade).toBeLessThanOrEqual(1)
      expect(Math.abs(ponto.aperto)).toBeLessThanOrEqual(1)
    }
  })

  it('deixa mais claros os pontos onde eles se juntam', () => {
    const pontos = Array.from({ length: 400 }, (_, i) => pontoEmOnda((i % 40) * 13, Math.floor(i / 40) * 13, 3))
    const juntos = pontos.filter((ponto) => ponto.aperto > 0.3)
    const afastados = pontos.filter((ponto) => ponto.aperto < -0.3)
    expect(juntos.length).toBeGreaterThan(0)
    expect(afastados.length).toBeGreaterThan(0)
    expect(Math.min(...juntos.map((ponto) => ponto.opacidade))).toBeGreaterThan(Math.max(...afastados.map((ponto) => ponto.opacidade)))
  })

  it('aperta de verdade: a distancia entre vizinhos na direcao da onda muda bastante', () => {
    // Dois pontos vizinhos ao longo da primeira onda, ao longo de um periodo dela.
    const [onda] = PARAMETROS_PONTOS.ondas
    const tamanho = Math.hypot(...onda.direcao)
    const [ux, uy] = [onda.direcao[0] / tamanho, onda.direcao[1] / tamanho]
    const distancias = Array.from({ length: 60 }, (_, i) => {
      const t = (i / 60) * (onda.comprimento / onda.velocidade)
      const a = pontoEmOnda(200, 100, t)
      const b = pontoEmOnda(200 + 13 * ux, 100 + 13 * uy, t)
      return Math.hypot(13 * ux + b.dx - a.dx, 13 * uy + b.dy - a.dy)
    })
    expect(Math.max(...distancias) - Math.min(...distancias)).toBeGreaterThan(4)
    // Sem os pontos se tocarem.
    expect(Math.min(...distancias)).toBeGreaterThan(PARAMETROS_PONTOS.raio * (1 + PARAMETROS_PONTOS.variacaoRaio) * 2)
  })

  it('anda com o tempo, sem saltos entre um quadro e outro', () => {
    const antes = pontoEmOnda(100, 50, 10)
    expect(pontoEmOnda(100, 50, 11)).not.toEqual(antes)
    // Um quadro (1/60 s) depois, o ponto anda menos de um pixel.
    const depois = pontoEmOnda(100, 50, 10 + 1 / 60)
    expect(Math.hypot(depois.dx - antes.dx, depois.dy - antes.dy)).toBeLessThan(1)
  })

  it('tem opacidade media perto da configurada', () => {
    let soma = 0
    const total = 4000
    for (let i = 0; i < total; i++) {
      soma += pontoEmOnda((i % 100) * 13, Math.floor(i / 100) * 13, 4).opacidade
    }
    expect(soma / total).toBeCloseTo(PARAMETROS_PONTOS.opacidadeMedia, 1)
  })
})

describe('montarGrade', () => {
  it('cobre a area com folga e desalinha um pouco cada ponto', () => {
    const espacamento = 13
    const grade = montarGrade(260, 130, espacamento)
    const xs = grade.filter((_, i) => i % 2 === 0)
    const ys = grade.filter((_, i) => i % 2 === 1)
    expect(Math.min(...xs)).toBeLessThan(-ALCANCE_PONTOS)
    expect(Math.max(...xs)).toBeGreaterThan(260 + ALCANCE_PONTOS)
    expect(Math.min(...ys)).toBeLessThan(-ALCANCE_PONTOS)
    expect(Math.max(...ys)).toBeGreaterThan(130 + ALCANCE_PONTOS)
    // Nenhum ponto sai mais que o desvio do lugar na grade.
    const desvio = PARAMETROS_PONTOS.desalinhamento * espacamento
    const folga = ALCANCE_PONTOS + espacamento
    const restoX = (xs[1] + folga) % espacamento
    expect(Math.min(restoX, espacamento - restoX)).toBeLessThanOrEqual(desvio + 1e-4)
    expect(montarGrade(260, 130, espacamento)).toEqual(grade)
  })
})

describe('animarPontos', () => {
  let quadros: FrameRequestCallback[]
  let aoMudarTamanho: ResizeObserverCallback
  let aoMudarTela: IntersectionObserverCallback
  let menosMovimento: boolean
  const desligados: string[] = []

  beforeEach(() => {
    quadros = []
    menosMovimento = false
    desligados.length = 0
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => quadros.push(callback))
    vi.stubGlobal('cancelAnimationFrame', () => {
      quadros = []
    })
    vi.stubGlobal(
      'Path2D',
      class {
        moveTo() {}
        arc() {}
      },
    )
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          aoMudarTamanho = callback
        }
        observe() {}
        disconnect() {
          desligados.push('tamanho')
        }
      },
    )
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          aoMudarTela = callback
        }
        observe() {}
        disconnect() {
          desligados.push('tela')
        }
      },
    )
    vi.stubGlobal('matchMedia', () => ({
      matches: menosMovimento,
      addEventListener: () => {},
      removeEventListener: () => desligados.push('preferencia'),
    }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  function montar() {
    const canvas = document.createElement('canvas')
    canvas.getBoundingClientRect = () => ({ width: 300, height: 120 }) as DOMRect
    const contexto = { setTransform: vi.fn(), clearRect: vi.fn(), fill: vi.fn(), fillStyle: '' }
    const desligar = animarPontos(canvas, contexto as unknown as CanvasRenderingContext2D)
    return { canvas, contexto, desligar }
  }

  const ficar = (visivel: boolean) =>
    aoMudarTela([{ isIntersecting: visivel } as IntersectionObserverEntry], {} as IntersectionObserver)
  const medir = () => aoMudarTamanho([], {} as ResizeObserver)

  it('acompanha o tamanho e a densidade da tela e so anima enquanto aparece', () => {
    vi.stubGlobal('devicePixelRatio', 3)
    const { canvas, contexto, desligar } = montar()
    medir()
    // A densidade para em 2.
    expect(canvas.width).toBe(600)
    expect(canvas.height).toBe(240)
    expect(contexto.setTransform).toHaveBeenCalledWith(2, 0, 0, 2, 0, 0)
    // Desenhou um quadro parado, mas so anima na tela.
    expect(contexto.fill).toHaveBeenCalledTimes(PARAMETROS_PONTOS.tons)
    expect(quadros).toHaveLength(0)

    ficar(true)
    expect(quadros).toHaveLength(1)
    // Um laco so, mesmo avisado de novo.
    ficar(true)
    expect(quadros).toHaveLength(1)
    quadros.shift()?.(performance.now())
    expect(quadros).toHaveLength(1)

    ficar(false)
    expect(quadros).toHaveLength(0)

    desligar()
    expect(desligados.sort()).toEqual(['preferencia', 'tamanho', 'tela'])
  })

  it('com o sistema pedindo menos movimento, desenha um quadro parado e nao anima', () => {
    menosMovimento = true
    const { contexto, desligar } = montar()
    medir()
    ficar(true)
    expect(contexto.fill).toHaveBeenCalledTimes(PARAMETROS_PONTOS.tons)
    expect(quadros).toHaveLength(0)
    desligar()
  })
})
