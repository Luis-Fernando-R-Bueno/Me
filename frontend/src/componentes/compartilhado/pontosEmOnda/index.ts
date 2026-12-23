// A textura de pontos em onda (Point Wave Noise), do fundo do rodape: uma grade de pontos claros, um pouco
// desalinhada, atravessada por ondas de compressao: os pontos se juntam e se afastam na direcao em que
// cada onda anda, e a onda se ve pela densidade (onde se juntam, os pontos ficam mais claros e maiores).
// Por cima, uma ondulacao larga, na vertical, e um ruido que entorta as frentes das ondas. Aqui ficam
// os parametros, a conta de cada ponto e o laco que desenha no canvas; o componente (texturaPontos) so
// cria o canvas e liga o laco.

// Uma onda que viaja: a direcao (normalizada na conta), a distancia entre duas frentes, quanto cada
// ponto se desloca e quantos pixels por segundo a frente anda.
type Onda = { direcao: readonly [number, number]; comprimento: number; amplitude: number; velocidade: number }

// Os parametros visuais, num lugar so. Medidas em pixels de CSS e tempo em segundos.
export const PARAMETROS_PONTOS = {
  // Distancia entre os pontos: maior em telas menores, para nao pesar no celular (espacamentoParaLargura).
  espacamento: { celular: 16, tablet: 14.5, computador: 13 },
  // O raio medio e quanto ele cresce onde os pontos se juntam (e diminui onde se afastam), em fracao.
  raio: 1.2,
  variacaoRaio: 0.2,
  // As ondas de compressao, que fazem a densidade mudar. Amplitude vezes 2*pi / comprimento da o quanto
  // os pontos se juntam (0,35 ja e bem forte; perto de 0,2, discreto). As duas andam quase na vertical,
  // uma descendo e outra subindo, em inclinacoes diferentes: as faixas de pontos juntos ficam deitadas,
  // de lado a lado do rodape, e nao em pe.
  ondas: [
    { direcao: [0.3, 1], comprimento: 200, amplitude: 7, velocidade: 36 },
    { direcao: [-0.45, -1], comprimento: 300, amplitude: 5, velocidade: 24 },
  ] satisfies readonly Onda[],
  // A ondulacao larga, so na vertical, que curva de leve as fileiras.
  ondulacao: { comprimento: 640, amplitude: 3, velocidade: 30 },
  // O ruido que entorta as frentes das ondas: a escala (menor, curvas mais largas), quanto desloca a
  // fase (em radianos) e quanto anda por segundo.
  ruido: { escala: 0.004, deformacao: 2.4, velocidade: 0.12 },
  // Opacidade media dos pontos e quanto ela sobe onde se juntam e desce onde se afastam.
  opacidadeMedia: 0.52,
  variacaoOpacidade: 0.25,
  // O desvio fixo de cada ponto em relacao a grade, em fracao do espacamento, para ela nao parecer
  // geometrica demais.
  desalinhamento: 0.16,
  // Quantos tons de opacidade o desenho usa (cada tom e um preenchimento por quadro).
  tons: 8,
  // O maior devicePixelRatio considerado, para telas muito densas nao custarem caro a toa.
  densidadeMaxima: 2,
} as const

// O maximo que um ponto sai do lugar, somando tudo: a folga da grade (montarGrade).
export const ALCANCE_PONTOS =
  PARAMETROS_PONTOS.ondas.reduce((soma, onda) => soma + onda.amplitude, 0) + PARAMETROS_PONTOS.ondulacao.amplitude

// As ondas com a direcao normalizada, o numero de onda (2*pi / comprimento) e o quanto cada uma junta
// os pontos no maximo (amplitude vezes numero de onda), calculados uma vez.
const ONDAS = PARAMETROS_PONTOS.ondas.map((onda) => {
  const tamanho = Math.hypot(onda.direcao[0], onda.direcao[1])
  const numero = (2 * Math.PI) / onda.comprimento
  return { ux: onda.direcao[0] / tamanho, uy: onda.direcao[1] / tamanho, numero, ...onda, aperto: onda.amplitude * numero }
})
const APERTO_TOTAL = ONDAS.reduce((soma, onda) => soma + onda.aperto, 0)

// Quebras de largura usadas para escolher o espacamento.
const LARGURA_CELULAR = 600
const LARGURA_TABLET = 1024

export function espacamentoParaLargura(largura: number): number {
  const { espacamento } = PARAMETROS_PONTOS
  if (largura < LARGURA_CELULAR) {
    return espacamento.celular
  }
  return largura < LARGURA_TABLET ? espacamento.tablet : espacamento.computador
}

// Um numero entre 0 e 1 que parece aleatorio, mas e sempre o mesmo para o mesmo par.
function sorteio(x: number, y: number): number {
  const valor = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return valor - Math.floor(valor)
}

// Ruido de valor em duas dimensoes, entre 0 e 1: os sorteios dos cantos da celula, misturados com uma
// curva suave, para variar sem quinas.
export function ruido(x: number, y: number): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const fx = x - xi
  const fy = y - yi
  const sx = fx * fx * (3 - 2 * fx)
  const sy = fy * fy * (3 - 2 * fy)
  const cima = sorteio(xi, yi) + (sorteio(xi + 1, yi) - sorteio(xi, yi)) * sx
  const baixo = sorteio(xi, yi + 1) + (sorteio(xi + 1, yi + 1) - sorteio(xi, yi + 1)) * sx
  return cima + (baixo - cima) * sy
}

// aperto: de -1 (pontos o mais afastados) a 1 (o mais juntos).
export type PontoEmOnda = { dx: number; dy: number; opacidade: number; aperto: number }

// Onde o ponto da grade (x, y) esta e quanto aparece no instante t (em segundos). Cada onda desloca o
// ponto na propria direcao, em seno da fase; a derivada desse deslocamento diz o quanto os vizinhos
// estao juntos (aperto), que manda na opacidade e no tamanho. As ondas tem direcoes, comprimentos e
// velocidades que nao se encaixam, e o ruido entorta as frentes, para o movimento nao se repetir de
// forma previsivel.
export function pontoEmOnda(x: number, y: number, t: number): PontoEmOnda {
  const p = PARAMETROS_PONTOS
  const desvio =
    (ruido(x * p.ruido.escala + t * p.ruido.velocidade, y * p.ruido.escala * 1.3 - t * p.ruido.velocidade * 0.7) * 2 - 1) *
    p.ruido.deformacao
  let dx = 0
  let dy = 0
  let aperto = 0
  for (const onda of ONDAS) {
    const fase = onda.numero * (x * onda.ux + y * onda.uy - onda.velocidade * t) + desvio
    const deslocamento = onda.amplitude * Math.sin(fase)
    dx += onda.ux * deslocamento
    dy += onda.uy * deslocamento
    // Onde o deslocamento diminui na direcao da onda, os pontos se juntam.
    aperto -= onda.aperto * Math.cos(fase)
  }
  const { ondulacao } = p
  dy += ondulacao.amplitude * Math.sin(((2 * Math.PI) / ondulacao.comprimento) * (x - ondulacao.velocidade * t) + desvio * 0.5)
  const apertoNormal = aperto / APERTO_TOTAL
  const opacidade = p.opacidadeMedia + p.variacaoOpacidade * apertoNormal
  return { dx, dy, opacidade: Math.min(1, Math.max(0, opacidade)), aperto: apertoNormal }
}

// As posicoes de repouso dos pontos numa area de largura x altura, com uma folga em volta do tamanho
// do alcance (para as bordas nunca ficarem vazias) e o desvio fixo de cada ponto.
export function montarGrade(largura: number, altura: number, espacamento: number): Float32Array {
  const folga = ALCANCE_PONTOS + espacamento
  const colunas = Math.ceil((largura + 2 * folga) / espacamento) + 1
  const linhas = Math.ceil((altura + 2 * folga) / espacamento) + 1
  const grade = new Float32Array(colunas * linhas * 2)
  const desvio = PARAMETROS_PONTOS.desalinhamento * espacamento
  let i = 0
  for (let linha = 0; linha < linhas; linha++) {
    for (let coluna = 0; coluna < colunas; coluna++) {
      grade[i++] = coluna * espacamento - folga + (sorteio(coluna, linha + 0.5) * 2 - 1) * desvio
      grade[i++] = linha * espacamento - folga + (sorteio(coluna + 0.5, linha) * 2 - 1) * desvio
    }
  }
  return grade
}

// Desenha um quadro: os pontos separados por tom de opacidade, um preenchimento por tom; o raio de
// cada ponto acompanha o aperto.
export function desenharPontos(
  contexto: CanvasRenderingContext2D,
  grade: Float32Array,
  largura: number,
  altura: number,
  t: number,
) {
  const { raio, variacaoRaio, tons } = PARAMETROS_PONTOS
  const margem = raio * (1 + variacaoRaio)
  const caminhos: Path2D[] = Array.from({ length: tons }, () => new Path2D())
  for (let i = 0; i < grade.length; i += 2) {
    const ponto = pontoEmOnda(grade[i], grade[i + 1], t)
    const x = grade[i] + ponto.dx
    const y = grade[i + 1] + ponto.dy
    if (x < -margem || y < -margem || x > largura + margem || y > altura + margem) {
      continue
    }
    const tom = Math.min(tons - 1, Math.floor(ponto.opacidade * tons))
    const tamanho = raio * (1 + variacaoRaio * ponto.aperto)
    caminhos[tom].moveTo(x + tamanho, y)
    caminhos[tom].arc(x, y, tamanho, 0, Math.PI * 2)
  }
  contexto.clearRect(0, 0, largura, altura)
  caminhos.forEach((caminho, tom) => {
    contexto.fillStyle = `rgba(255, 255, 255, ${((tom + 0.5) / tons).toFixed(3)})`
    contexto.fill(caminho)
  })
}

// Liga a textura ao canvas: acompanha o tamanho dele (com a densidade da tela), so anima enquanto ele
// aparece na tela e, com o sistema pedindo menos movimento, desenha um quadro parado. Devolve a funcao
// que desliga tudo (um laco so por canvas).
export function animarPontos(canvas: HTMLCanvasElement, contexto: CanvasRenderingContext2D): () => void {
  const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)')
  let largura = 0
  let altura = 0
  let grade: Float32Array = new Float32Array(0)
  let quadro = 0
  let visivel = false
  let inicio = performance.now()
  // O instante do quadro parado (e de onde a animacao continua, ao voltar).
  let pausa = 0

  const desenhar = (agora: number) => desenharPontos(contexto, grade, largura, altura, (agora - inicio) / 1000)

  const parar = () => {
    if (quadro) {
      cancelAnimationFrame(quadro)
      quadro = 0
      pausa = performance.now()
    }
  }

  const passo = (agora: number) => {
    desenhar(agora)
    quadro = requestAnimationFrame(passo)
  }

  const comecar = () => {
    if (quadro || !visivel || menosMovimento.matches || !largura || !altura) {
      return
    }
    // Continua de onde parou, sem saltar o tempo em que ficou fora da tela.
    inicio += performance.now() - pausa
    quadro = requestAnimationFrame(passo)
  }

  const redimensionar = () => {
    const caixa = canvas.getBoundingClientRect()
    const densidade = Math.min(window.devicePixelRatio || 1, PARAMETROS_PONTOS.densidadeMaxima)
    largura = caixa.width
    altura = caixa.height
    canvas.width = Math.round(largura * densidade)
    canvas.height = Math.round(altura * densidade)
    contexto.setTransform(densidade, 0, 0, densidade, 0, 0)
    grade = montarGrade(largura, altura, espacamentoParaLargura(largura))
    // Mudar o tamanho apaga o canvas: redesenha logo, parado ou nao.
    desenhar(quadro ? performance.now() : pausa)
    comecar()
  }

  const mudouPreferencia = () => {
    if (menosMovimento.matches) {
      parar()
    } else {
      comecar()
    }
  }

  pausa = inicio
  const tamanho = new ResizeObserver(redimensionar)
  const tela = new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting
    if (visivel) {
      comecar()
    } else {
      parar()
    }
  })
  tamanho.observe(canvas)
  tela.observe(canvas)
  menosMovimento.addEventListener('change', mudouPreferencia)

  return () => {
    parar()
    tamanho.disconnect()
    tela.disconnect()
    menosMovimento.removeEventListener('change', mudouPreferencia)
  }
}
