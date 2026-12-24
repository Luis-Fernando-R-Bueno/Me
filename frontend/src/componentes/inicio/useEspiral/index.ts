import { useEffect, type RefObject } from 'react'

// A espiral de cartoes, uma mola vertical: um eixo vertical no meio do palco e os cartoes em volta
// dele, ao longo das voltas da mola, como os degraus de uma escada em caracol. Cada cartao e uma face
// plana de um prisma em volta do eixo, virada para fora, e encosta no vizinho pela borda (so com uma
// linha preta entre os dois), em qualquer ponto da volta: na frente, de lado e atras. Cada um fica
// bem mais alto que o anterior. Os cartoes sao colocados em 3D com o CSS (rotateY em volta do eixo,
// com a perspectiva), e o olho fica sempre na altura do cartao, um pouco acima: cada volta aparece
// igual, como uma elipse vista de cima, com o lado da frente mais baixo, maior, claro e por cima, e o
// de tras mais alto, menor, mais perto do eixo, escuro e por baixo (cada cartao e uma camada: o da
// frente cobre o de tras). A mola e mais alta que a tela: com o palco preso, ela sobe enquanto a
// pagina rola, como uma camera descendo por ela, do alto ate a base. Ao mesmo tempo, todos os
// cartoes sobem juntos pela mola, e o do alto some e reaparece na base, numa sequencia sem fim. O CSS
// de quem usa (inicio/espiralRegistros) monta o palco quando a parte ganha o data-espiral; aqui ficam
// a mola, a camera e a posicao de cada cartao a cada quadro. Com o sistema pedindo menos movimento,
// a mola cabe inteira na tela, parada. Sem JavaScript, nada disso acontece, e os cartoes ficam numa
// grade. So na pagina inicial.

export const ESPIRAL = {
  // Quantas voltas a mola da, de baixo ate em cima.
  voltas: 3,
  // Quantos cartoes cabem em cada volta, no maximo: o raio da mola e o do prisma com uma face por
  // cartao, entao mais cartoes por volta deixam a mola mais larga. Numa area estreita, cabem menos
  // (pelo menos 3).
  cartoesPorVolta: 9,
  // O vao entre a borda de um cartao e a do seguinte (px): a linha preta que separa um do outro.
  separacao: 2,
  // Quanto cada cartao fica mais alto que o anterior, em fracao da altura do cartao.
  subidaPorCartao: 0.3,
  // O quanto a mola se abre para cada lado na tela, no maximo (px); numa area estreita, ate a borda
  // dela, descontada a metade do cartao.
  raioMaximo: 520,
  // O quanto a mola e vista de cima, em graus: a altura da elipse de cada volta.
  inclinacao: 8,
  // A distancia do olho ate a frente da mola, em raios (menor, o lado de tras e os lados dos cartoes
  // girados encolhem mais), e no minimo, em larguras do cartao, para uma mola estreita nao deformar.
  perspectiva: 2.5,
  perspectivaMinima: 4,
  // A luz do cartao atras do eixo (filter: brightness); na frente, 1. Escurece sem ficar
  // transparente.
  luzAtras: 0.35,
  // Quantas posicoes os cartoes andam enquanto a parte passa pela tela (da borda de baixo, ao entrar,
  // a borda de cima, ao sair).
  passos: 10,
  // As ultimas telas do palco preso, com a camera parada na base da mola, com o fim dela inteiro na
  // tela. Depois, o palco solta e sobe, e abaixo dele vem a faixa do fim da parte, o padding de baixo
  // dela (com o botao para os shower thoughts, em inicio/espiralRegistros). Assim a mola termina como
  // comeca. Ao mudar, mude junto a altura da parte (espiralRegistros/styles.css), para a camera descer
  // no mesmo ritmo.
  telasNoFim: 0.5,
} as const

// Quantos cartoes a mola tem, no maximo: os registros repetem do comeco ate essa quantidade, e os que
// nao cabem numa area estreita ficam escondidos.
export const MAXIMO_DE_CARTOES = ESPIRAL.voltas * ESPIRAL.cartoesPorVolta + 1

// Na parte: o palco da espiral montado (sem ele, os cartoes ficam numa grade).
export const ATRIBUTO_ESTADO = 'data-espiral'
// A area do palco em que os cartoes se posicionam e cada cartao da espiral.
export const ATRIBUTO_PALCO = 'data-espiral-palco'
export const ATRIBUTO_CARTAO = 'data-espiral-cartao'

const GRAU = Math.PI / 180

// A lista repetida do comeco ate ter a quantidade (com a marca de quais sao repeticoes, para o leitor
// de tela e o Tab nao passarem duas vezes pelo mesmo registro).
export function completarAte<T>(lista: T[], quantidade: number): { item: T; repetido: boolean }[] {
  if (lista.length === 0) {
    return []
  }
  return Array.from({ length: quantidade }, (_, posicao) => ({
    item: lista[posicao % lista.length],
    repetido: posicao >= lista.length,
  }))
}

// O tamanho da area do palco e o de um cartao, em pixels.
export type Medidas = { largura: number; altura: number; larguraDoCartao: number; alturaDoCartao: number }

// A mola montada na area do palco, em pixels: o eixo, a altura do eixo no primeiro lugar, o raio do
// prisma, a distancia do olho ate a frente da mola (a perspectiva), quanto o cartao da frente fica
// abaixo do eixo (a meia altura da elipse), quanto o eixo sobe de um lugar ao seguinte, quantos
// lugares ha em cada volta e quantos cartoes cabem nela.
export type Mola = {
  eixo: number
  base: number
  raio: number
  perspectiva: number
  elipse: number
  subida: number
  porVolta: number
  quantidade: number
}

// O raio do prisma com porVolta faces da largura do cartao, com a separacao entre uma face e a outra.
function raioPara(porVolta: number, larguraDoCartao: number): number {
  return (larguraDoCartao + ESPIRAL.separacao) / (2 * Math.tan(Math.PI / porVolta))
}

function perspectivaPara(raio: number, larguraDoCartao: number): number {
  return Math.max(ESPIRAL.perspectiva * raio, ESPIRAL.perspectivaMinima * larguraDoCartao, 1)
}

// O tamanho na tela de um ponto a uma distancia z da frente da mola (negativa, para tras).
function escalaNaProfundidade(z: number, perspectiva: number): number {
  return perspectiva / (perspectiva - z)
}

// O quanto o centro dos cartoes se afasta do eixo na tela, para um lado, no maximo: o ponto mais longe
// fica um pouco na frente do lado, que a perspectiva aumenta.
function aberturaDe(raio: number, perspectiva: number): number {
  const inclinacao = ESPIRAL.inclinacao * GRAU
  let maior = 0
  for (let grau = 0; grau <= 180; grau += 1) {
    const angulo = grau * GRAU
    const z = raio * Math.cos(angulo) * Math.cos(inclinacao) - raio
    maior = Math.max(maior, raio * Math.sin(angulo) * escalaNaProfundidade(z, perspectiva))
  }
  return maior
}

// Monta a mola nas medidas: o prisma com uma face por cartao e cada cartao mais alto que o anterior.
// Numa area estreita, cabem menos por volta (pelo menos 3; e, se nem assim couber, o raio encolhe). A
// mola e mais alta que a area, e a camera (de 0, no alto, a 1, na base) diz que parte dela aparece.
// Parada, ela cabe inteira na area.
export function montarMola(
  { largura, altura, larguraDoCartao, alturaDoCartao }: Medidas,
  camera: number,
  parado = false,
): Mola {
  const { voltas, cartoesPorVolta, subidaPorCartao, raioMaximo } = ESPIRAL
  const limite = Math.max(Math.min((largura - larguraDoCartao) / 2, raioMaximo), 0)
  const abertura = (raio: number) => aberturaDe(raio, perspectivaPara(raio, larguraDoCartao))
  let porVolta: number = cartoesPorVolta
  while (porVolta > 3 && abertura(raioPara(porVolta, larguraDoCartao)) > limite) {
    porVolta -= 1
  }
  let raio = raioPara(porVolta, larguraDoCartao)
  for (let tentativa = 0; tentativa < 6 && abertura(raio) > limite; tentativa += 1) {
    raio *= limite / abertura(raio)
  }
  const perspectiva = perspectivaPara(raio, larguraDoCartao)
  const inclinacao = ESPIRAL.inclinacao * GRAU
  const elipse = raio * Math.sin(inclinacao) * escalaNaProfundidade(raio * Math.cos(inclinacao) - raio, perspectiva)
  const quantidade = voltas * porVolta + 1

  // O que aparece da mola: a area menos metade do cartao em cima e embaixo.
  const visivel = Math.max(altura - alturaDoCartao, 0)
  const subida = parado ? Math.max(visivel - 2 * elipse, 0) / (quantidade - 1) : subidaPorCartao * alturaDoCartao
  const alturaDaMola = (quantidade - 1) * subida + 2 * elipse
  const descida = Math.min(Math.max(camera, 0), 1) * Math.max(alturaDaMola - visivel, 0)

  return {
    eixo: largura / 2,
    base: alturaDoCartao / 2 - descida + alturaDaMola - elipse,
    raio,
    perspectiva,
    elipse,
    subida,
    porVolta,
    quantidade,
  }
}

// Onde aparece na tela um ponto do cartao que esta no lugar do caminho: u e v sao o ponto no cartao, a
// partir do centro dele (u para a direita do cartao, v para baixo), em pixels. As mesmas contas do
// transform do CSS (ver useEspiral): o cartao vai para a face do prisma (translateZ do raio), gira em
// volta do eixo (rotateY), a volta se inclina para ser vista de cima (rotateX), a frente da mola vai
// para a altura do olho (translateZ, para tras, do raio) e a perspectiva projeta, com o olho na altura
// do eixo naquele lugar.
export function pontoNaTela(caminho: number, u: number, v: number, mola: Mola): { x: number; y: number } {
  const angulo = (caminho / mola.porVolta) * 2 * Math.PI
  const inclinacao = ESPIRAL.inclinacao * GRAU
  const x = u * Math.cos(angulo) + mola.raio * Math.sin(angulo)
  const z = -u * Math.sin(angulo) + mola.raio * Math.cos(angulo)
  const y = v * Math.cos(inclinacao) + z * Math.sin(inclinacao)
  const profundidade = -v * Math.sin(inclinacao) + z * Math.cos(inclinacao) - mola.raio
  const escala = escalaNaProfundidade(profundidade, mola.perspectiva)
  return { x: mola.eixo + x * escala, y: mola.base - caminho * mola.subida + y * escala }
}

export type PosicaoNaEspiral = {
  // O centro do cartao na tela, em pixels.
  x: number
  y: number
  // A altura do eixo da mola no lugar do cartao, em pixels.
  alturaDoEixo: number
  // O angulo do cartao em volta do eixo, em graus (0, na frente; 90, no lado direito).
  angulo: number
  // O tamanho do cartao, so ao sumir e reaparecer entre o alto e a base; na mola, 1.
  escala: number
  // O quanto o cartao fica claro (filter: brightness), de luzAtras, atras, a 1, na frente.
  luz: number
  // So o sumir e o reaparecer entre o alto e a base.
  opacidade: number
  // A ordem de cima para baixo (z-index): o que passa na frente fica por cima.
  camada: number
}

// Onde fica um cartao no lugar s do caminho (de 0, embaixo, a quantidade - 1, em cima, com a
// quantidade de cartoes no caminho). Entre o alto e a base (s maior que quantidade - 1), o cartao
// continua subindo pela mola alem do alto e some, encolhendo, e reaparece abaixo da base, crescendo,
// no lugar de antes do primeiro: a volta nao atravessa a mola.
export function posicaoNaEspiral(lugar: number, quantidade: number, mola: Mola): PosicaoNaEspiral {
  const ultimo = Math.max(quantidade - 1, 1)

  let caminho = lugar
  let presenca = 1
  if (lugar > ultimo) {
    const volta = lugar - ultimo
    caminho = volta < 0.5 ? lugar : volta - 1
    presenca = volta < 0.5 ? 1 - 2 * volta : 2 * volta - 1
  }

  const angulo = (caminho / mola.porVolta) * 360
  const frente = (Math.cos(angulo * GRAU) + 1) / 2
  const { x, y } = pontoNaTela(caminho, 0, 0, mola)

  return {
    x,
    y,
    alturaDoEixo: mola.base - caminho * mola.subida,
    angulo,
    escala: 0.6 + 0.4 * presenca,
    luz: ESPIRAL.luzAtras + (1 - ESPIRAL.luzAtras) * frente,
    opacidade: presenca,
    // Em milesimos, para dois vizinhos quase nunca ficarem na mesma camada.
    camada: Math.round(frente * 1000),
  }
}
// Quanto a parte ja passou pela tela, de 0 (o topo dela na borda de baixo da tela) a 1 (o fim dela na
// borda de cima).
export function progressoDaParte(topo: number, alturaDaParte: number, alturaDaTela: number): number {
  const total = alturaDaParte + alturaDaTela
  if (total <= 0) {
    return 0
  }
  return Math.min(Math.max((alturaDaTela - topo) / total, 0), 1)
}

// Quanto do tempo com o palco preso ja passou, de 0 (o topo da parte no topo da tela) a 1 (o fim da
// parte no fim da tela): o caminho da camera.
export function progressoPreso(topo: number, alturaDaParte: number, alturaDaTela: number): number {
  const percurso = alturaDaParte - alturaDaTela
  if (percurso <= 0) {
    return 0
  }
  return Math.min(Math.max(-topo / percurso, 0), 1)
}

// Liga a espiral na parte: monta o palco (data-espiral) e poe cada cartao no lugar dele a cada
// rolagem (uma vez por quadro) e ao mudar o tamanho da janela; os que nao cabem na mola ficam
// escondidos. Ao desligar, tudo volta a grade.
export default function useEspiral(parte: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const elemento = parte.current
    if (!elemento) {
      return
    }
    const cartoes = Array.from(elemento.querySelectorAll<HTMLElement>(`[${ATRIBUTO_CARTAO}]`))
    const palco = elemento.querySelector<HTMLElement>(`[${ATRIBUTO_PALCO}]`) ?? elemento
    const parado = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let quadro = 0
    const desenhar = () => {
      quadro = 0
      // O tamanho do cartao, o maior deles (o offset nao conta o transform, e os escondidos medem 0).
      const { width, height } = palco.getBoundingClientRect()
      const caixa = elemento.getBoundingClientRect()
      // A camera chega a base telasNoFim telas antes de o palco soltar. O palco preso nao entra no
      // padding de baixo da parte (a faixa do fim): ele solta onde ela comeca.
      const faixa = parseFloat(getComputedStyle(elemento).paddingBottom) || 0
      const caminho = parado
        ? 0
        : progressoPreso(caixa.top, caixa.height - faixa - ESPIRAL.telasNoFim * window.innerHeight, window.innerHeight)
      const mola = montarMola(
        {
          largura: width,
          altura: height,
          larguraDoCartao: Math.max(0, ...cartoes.map((cartao) => cartao.offsetWidth)),
          alturaDoCartao: Math.max(0, ...cartoes.map((cartao) => cartao.offsetHeight)),
        },
        caminho,
        parado,
      )
      const andado = parado ? 0 : progressoDaParte(caixa.top, caixa.height, window.innerHeight) * ESPIRAL.passos
      const naMola = Math.min(cartoes.length, mola.quantidade)

      cartoes.forEach((cartao, indice) => {
        if (indice >= naMola) {
          cartao.style.display = 'none'
          return
        }
        cartao.style.removeProperty('display')
        const lugar = (((indice + andado) % naMola) + naMola) % naMola
        const { alturaDoEixo, angulo, escala, luz, opacidade, camada } = posicaoNaEspiral(lugar, naMola, mola)
        // As contas do pontoNaTela, com a origem no canto do palco (transform-origin: 0 0, no CSS).
        cartao.style.transform =
          `translate(${mola.eixo.toFixed(1)}px, ${alturaDoEixo.toFixed(1)}px) perspective(${mola.perspectiva.toFixed(0)}px) ` +
          `translateZ(${(-mola.raio).toFixed(1)}px) rotateX(${-ESPIRAL.inclinacao}deg) rotateY(${angulo.toFixed(2)}deg) ` +
          `translateZ(${mola.raio.toFixed(1)}px) scale(${escala.toFixed(3)}) translate(-50%, -50%)`
        cartao.style.setProperty('--espiral-luz', luz.toFixed(3))
        cartao.style.opacity = opacidade.toFixed(3)
        cartao.style.zIndex = String(camada)
      })
    }
    const pedir = () => {
      if (!quadro) {
        quadro = requestAnimationFrame(desenhar)
      }
    }

    elemento.setAttribute(ATRIBUTO_ESTADO, 'ativa')
    desenhar()
    if (!parado) {
      window.addEventListener('scroll', pedir, { passive: true })
    }
    window.addEventListener('resize', pedir)

    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      elemento.removeAttribute(ATRIBUTO_ESTADO)
      cartoes.forEach((cartao) => {
        cartao.style.removeProperty('display')
        cartao.style.removeProperty('transform')
        cartao.style.removeProperty('opacity')
        cartao.style.removeProperty('--espiral-luz')
        cartao.style.removeProperty('z-index')
      })
    }
  }, [parte])
}
