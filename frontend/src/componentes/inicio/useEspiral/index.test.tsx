// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { useRef } from 'react'
import useEspiral, {
  ATRIBUTO_ESTADO,
  ESPIRAL,
  MAXIMO_DE_CARTOES,
  completarAte,
  lugarNoFoco,
  montarMola,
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
// O lugar do caminho em que a mola esta num angulo, em voltas.
const lugarDoAngulo = (voltas: number) => voltas * porVolta
const ultimo = quantidade - 1

// O foco na altura em que o eixo da mola passa pelo lugar (o lugarNoFoco muda em linha reta com a
// altura).
function focoNoLugar(lugar: number) {
  const noZero = lugarNoFoco({ y: 0 }, mola)
  const noUm = lugarNoFoco({ y: 1 }, mola)
  return { y: (lugar - noZero) / (noUm - noZero) }
}

describe('montarMola', () => {
  it('cabem os cartoes por volta de cada volta, e cada um fica mais alto que o anterior uma fracao do cartao', () => {
    expect(porVolta).toBe(ESPIRAL.cartoesPorVolta)
    expect(quantidade).toBe(MAXIMO_DE_CARTOES)
    expect(mola.subida).toBeCloseTo(ESPIRAL.subidaPorCartao * medidas.alturaDoCartao)
  })

  it('numa area estreita, cabem menos por volta, pelo menos 3, e a mola nao passa da area', () => {
    const estreita = montarMola({ ...medidas, largura: 700 }, 0)
    const celular = montarMola({ ...medidas, largura: 300, larguraDoCartao: 170 }, 0)

    expect(estreita.porVolta).toBeLessThan(ESPIRAL.cartoesPorVolta)
    expect(estreita.porVolta).toBeGreaterThanOrEqual(3)
    expect(celular.porVolta).toBe(3)
    for (const [area, medidaDaArea] of [
      [estreita, { ...medidas, largura: 700 }],
      [celular, { ...medidas, largura: 300, larguraDoCartao: 170 }],
    ] as const) {
      for (let lugar = 0; lugar <= area.quantidade - 1; lugar += 0.05) {
        const { x } = posicaoNaEspiral(lugar, area.quantidade, area)
        expect(Math.abs(x - medidaDaArea.largura / 2)).toBeLessThanOrEqual((medidaDaArea.largura - medidaDaArea.larguraDoCartao) / 2 + 0.001)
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
  })

  it('dois vizinhos, um de cada lado da frente, ficam a separacao um do outro; atras, menores e mais perto', () => {
    // Girados, cada um ocupa menos largura na tela.
    const giro = posicaoNaEspiral(porVolta + 0.5, quantidade, mola).giro
    const passo = medidas.larguraDoCartao * Math.cos((giro * Math.PI) / 180) + ESPIRAL.separacao
    // Na frente, no fim da primeira volta.
    const naFrente = posicaoNaEspiral(porVolta + 0.5, quantidade, mola).x - posicaoNaEspiral(porVolta - 0.5, quantidade, mola).x
    expect(naFrente).toBeCloseTo(passo, 0)
    // Atras, os dois diminuem juntos: a distancia acompanha o tamanho.
    const meiaVolta = porVolta / 2
    const atras = posicaoNaEspiral(meiaVolta - 0.5, quantidade, mola)
    const distanciaAtras = atras.x - posicaoNaEspiral(meiaVolta + 0.5, quantidade, mola).x
    expect(Math.abs(distanciaAtras - passo * (atras.escala / posicaoNaEspiral(porVolta - 0.5, quantidade, mola).escala))).toBeLessThan(3)
  })

  it('cada cartao gira virado para fora da mola: de frente no meio, de perfil nos lados', () => {
    expect(posicaoNaEspiral(lugarDoAngulo(0), quantidade, mola).giro).toBeCloseTo(0)
    expect(posicaoNaEspiral(lugarDoAngulo(0.5), quantidade, mola).giro).toBeCloseTo(0)
    // Na frente, a direita do eixo, o lado direito do cartao se afasta; a esquerda, o esquerdo.
    expect(posicaoNaEspiral(lugarDoAngulo(0.1), quantidade, mola).giro).toBeCloseTo(36)
    expect(posicaoNaEspiral(lugarDoAngulo(0.9), quantidade, mola).giro).toBeCloseTo(-36)
    // Atras, a direita do eixo, o verso aparece, com o lado direito para perto.
    expect(posicaoNaEspiral(lugarDoAngulo(0.4), quantidade, mola).giro).toBeCloseTo(-36)
    expect(Math.abs(posicaoNaEspiral(lugarDoAngulo(0.25), quantidade, mola).giro)).toBeCloseTo(90)
    for (let lugar = 0; lugar <= ultimo; lugar += 0.1) {
      expect(Math.abs(posicaoNaEspiral(lugar, quantidade, mola).giro)).toBeLessThanOrEqual(90)
    }
  })

  it('o da frente fica maior, por cima e inteiro; o de tras, menor, por baixo e apagado', () => {
    // Na frente, na base (longe do meio, onde fica o cartao central).
    const frente = posicaoNaEspiral(lugarDoAngulo(0), quantidade, mola)
    const atras = posicaoNaEspiral(lugarDoAngulo(1.5), quantidade, mola)

    expect(frente.escala).toBeCloseTo(1)
    expect(frente.opacidade).toBeCloseTo(1)
    expect(atras.escala).toBeCloseTo(ESPIRAL.escalaAtras)
    expect(atras.opacidade).toBeCloseTo(ESPIRAL.opacidadeAtras)
    expect(frente.camada).toBeGreaterThan(atras.camada)
  })

  it('nos lados da mola, onde um vizinho passa por cima do outro, fica por cima o mais perto da frente', () => {
    const antesDoLado = posicaoNaEspiral(lugarDoAngulo(0.2), quantidade, mola)
    const depoisDoLado = posicaoNaEspiral(lugarDoAngulo(0.3), quantidade, mola)
    expect(antesDoLado.camada).toBeGreaterThan(depoisDoLado.camada)
  })

  it('o cartao que cruza o foco (o meio da tela) e o central: maior, inteiro, de frente e por cima de todos', () => {
    // Um lugar de lado na mola, e nao na frente.
    const lugarCentral = lugarDoAngulo(1.25)
    const foco = focoNoLugar(lugarCentral)
    expect(lugarNoFoco(foco, mola)).toBeCloseTo(lugarCentral)
    const central = posicaoNaEspiral(lugarCentral, quantidade, mola, foco)

    expect(central.escala).toBeCloseTo(ESPIRAL.destaqueCentral)
    expect(central.opacidade).toBeCloseTo(1)
    // De lado na mola, ele estaria de perfil; como central, fica de frente.
    expect(Math.abs(posicaoNaEspiral(lugarCentral, quantidade, mola).giro)).toBeCloseTo(90)
    expect(central.giro).toBeCloseTo(0)
    for (let lugar = 0; lugar <= ultimo; lugar += 0.5) {
      if (lugar !== lugarCentral) {
        expect(posicaoNaEspiral(lugar, quantidade, mola, foco).camada).toBeLessThan(central.camada)
      }
    }
    // Ele cresce ao chegar ao foco e volta ao tamanho ao sair; sem foco, nenhum destaque.
    expect(posicaoNaEspiral(lugarCentral - 0.2, quantidade, mola, foco).escala).toBeLessThan(central.escala)
    expect(posicaoNaEspiral(0, quantidade, mola, foco).escala).toBeCloseTo(posicaoNaEspiral(0, quantidade, mola).escala, 2)
    expect(posicaoNaEspiral(lugarCentral, quantidade, mola).escala).toBeLessThan(1)
  })

  it('o destaque segue o caminho da mola: o cartao do outro lado, meia volta adiante, nao cresce', () => {
    const lugarCentral = lugarDoAngulo(1)
    const foco = focoNoLugar(lugarCentral)
    const atras = lugarCentral + porVolta / 2

    expect(posicaoNaEspiral(atras, quantidade, mola, foco).escala).toBeCloseTo(posicaoNaEspiral(atras, quantidade, mola).escala)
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
    expect(saindo.opacidade).toBeCloseTo(alto.opacidade * 0.5)
    expect(saindo.escala).toBeLessThan(alto.escala)
    expect(voltando.y).toBeGreaterThan(base.y + 0.2 * mola.subida)
    expect(voltando.x).toBeLessThan(base.x)
    expect(voltando.opacidade).toBeCloseTo(base.opacidade * 0.5)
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
        /^translate\(.+\) translate\(-50%, -50%\) perspective\(\d+px\) rotateY\(-?[\d.]+deg\) scale\(.+\)$/,
      )
      expect(cartao.style.opacity).not.toBe('')
      expect(cartao.style.zIndex).not.toBe('')
    }

    unmount()

    expect(parte).not.toHaveAttribute(ATRIBUTO_ESTADO)
    for (const cartao of cartoes) {
      expect(cartao.style.transform).toBe('')
      expect(cartao.style.opacity).toBe('')
    }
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
