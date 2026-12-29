// @vitest-environment jsdom
import { render } from '@testing-library/react'
import useRolagemSuave, { deslocamentoDaRoda, proximaPosicao, ROLAGEM_SUAVE } from '.'

describe('deslocamentoDaRoda', () => {
  it('converte linhas e paginas em pixels', () => {
    expect(deslocamentoDaRoda({ deltaY: 100, deltaMode: 0 }, 800)).toBe(100)
    expect(deslocamentoDaRoda({ deltaY: 3, deltaMode: 1 }, 800)).toBe(48)
    expect(deslocamentoDaRoda({ deltaY: -1, deltaMode: 2 }, 800)).toBe(-800)
  })
})

describe('proximaPosicao', () => {
  it('anda a fracao do que falta, a mesma distancia em 60 Hz e 120 Hz, e chega no destino', () => {
    expect(proximaPosicao(0, 1000, 1000 / 60)).toBeCloseTo(1000 * ROLAGEM_SUAVE.suavidade)
    const doisQuadros = proximaPosicao(proximaPosicao(0, 1000, 1000 / 120), 1000, 1000 / 120)
    expect(doisQuadros).toBeCloseTo(proximaPosicao(0, 1000, 1000 / 60))
    expect(proximaPosicao(999.7, 1000, 16)).toBe(1000)
    expect(proximaPosicao(500, 0, 1000 / 60)).toBeLessThan(500)
  })
})

describe('useRolagemSuave', () => {
  let quadros: FrameRequestCallback[]
  let rolagem: ReturnType<typeof vi.fn>
  let menosMovimento: boolean

  function Pagina({ ativo }: { ativo: boolean }) {
    useRolagemSuave(ativo)
    return null
  }

  beforeEach(() => {
    quadros = []
    menosMovimento = false
    rolagem = vi.fn(({ top }: ScrollToOptions) => {
      Object.defineProperty(window, 'scrollY', { value: top, configurable: true })
    })
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true })
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 5000, configurable: true })
    vi.stubGlobal('scrollTo', rolagem)
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => quadros.push(callback))
    vi.stubGlobal('cancelAnimationFrame', () => {
      quadros = []
    })
    vi.stubGlobal('matchMedia', () => ({ matches: menosMovimento }))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const girar = (init: WheelEventInit) => {
    const evento = new WheelEvent('wheel', { cancelable: true, ...init })
    window.dispatchEvent(evento)
    return evento
  }

  const rodarQuadros = (quantos: number) => {
    let agora = 0
    for (let i = 0; i < quantos && quadros.length; i++) {
      agora += 1000 / 60
      quadros.shift()?.(agora)
    }
  }

  it('segura o giro da roda e desliza ate o destino, somando os giros', () => {
    render(<Pagina ativo />)
    const evento = girar({ deltaY: 100 })
    expect(evento.defaultPrevented).toBe(true)
    girar({ deltaY: 100 })
    rodarQuadros(1)
    const primeiro = rolagem.mock.calls[0][0].top
    expect(primeiro).toBeGreaterThan(0)
    expect(primeiro).toBeLessThan(200)
    expect(rolagem.mock.calls[0][0].behavior).toBe('instant')
    rodarQuadros(500)
    expect(window.scrollY).toBe(200)
    expect(quadros).toHaveLength(0)
  })

  it('para no fim da pagina e para se outra coisa rolar a pagina no meio', () => {
    render(<Pagina ativo />)
    girar({ deltaY: 99999 })
    rodarQuadros(500)
    expect(window.scrollY).toBe(5000 - window.innerHeight)

    girar({ deltaY: -1000 })
    rodarQuadros(2)
    Object.defineProperty(window, 'scrollY', { value: 10, configurable: true })
    const chamadas = rolagem.mock.calls.length
    rodarQuadros(5)
    expect(rolagem.mock.calls.length).toBe(chamadas)
    expect(quadros).toHaveLength(0)
  })

  it('deixa o navegador rolar com Ctrl, para o lado, desligado e com menos movimento', () => {
    const { unmount } = render(<Pagina ativo />)
    expect(girar({ deltaY: 100, ctrlKey: true }).defaultPrevented).toBe(false)
    expect(girar({ deltaX: 100, deltaY: 10 }).defaultPrevented).toBe(false)
    unmount()
    // Desmontado, nao segura mais.
    expect(girar({ deltaY: 100 }).defaultPrevented).toBe(false)

    render(<Pagina ativo={false} />)
    expect(girar({ deltaY: 100 }).defaultPrevented).toBe(false)

    menosMovimento = true
    render(<Pagina ativo />)
    expect(girar({ deltaY: 100 }).defaultPrevented).toBe(false)
  })
})
