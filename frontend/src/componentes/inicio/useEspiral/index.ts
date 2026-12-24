import { useEffect, type RefObject } from 'react'

// A espiral de cartoes, uma mola vertical: um eixo vertical no meio do palco e os cartoes em volta
// dele, um ao lado do outro ao longo das voltas da mola, so com uma linha preta entre um e o
// seguinte, e cada um bem mais alto que o anterior, como os degraus de uma escada em caracol. A mola
// e vista um pouco de cima e de perto, entao cada volta aparece como uma elipse: o cartao na frente
// da mola fica mais baixo, maior, por cima e nitido; o de tras, mais alto, menor, mais perto do eixo,
// por baixo e apagado. Cada cartao gira em volta do proprio eixo vertical, virado para fora da mola:
// de frente no meio, de lado nas bordas. Sem objetos 3D: a posicao, o tamanho, o giro, a
// transparencia e a ordem de cada cartao, cada um com a propria perspectiva. A
// mola e mais alta que a tela: com o palco preso, ela sobe enquanto a pagina rola, como uma camera
// descendo por ela, do alto ate a base. Ao mesmo tempo, todos os cartoes sobem juntos pela mola, e o
// do alto some e reaparece na base, numa sequencia sem fim. O que cruza o meio da tela e o cartao
// central: maior, inteiro e por cima de todos. O CSS de quem usa (inicio/espiralRegistros) monta o
// palco quando a parte ganha o data-espiral; aqui ficam a mola, a camera e a posicao de cada cartao a
// cada quadro. Com o sistema pedindo menos movimento, a mola cabe inteira na tela, parada. Sem
// JavaScript, nada disso acontece, e os cartoes ficam numa grade. So no rascunho da pagina inicial.

export const ESPIRAL = {
  // Quantas voltas a mola da, de baixo ate em cima.
  voltas: 4,
  // Quantos cartoes cabem em cada volta, no maximo: o raio da mola e o que deixa esses cartoes um ao
  // lado do outro. Numa area estreita, cabem menos (pelo menos 3), para eles nao se cobrirem.
  cartoesPorVolta: 9,
  // O vao entre um cartao e o seguinte, na frente da mola (px): a linha preta que separa um do outro.
  separacao: 2,
  // Quanto cada cartao fica mais alto que o anterior, em fracao da altura do cartao.
  subidaPorCartao: 0.3,
  // O quanto a mola se abre para cada lado na tela, no maximo (px); numa area estreita, ate a borda
  // dela, descontada a metade do cartao.
  raioMaximo: 520,
  // A altura da elipse de cada volta, em fracao do raio: quanto a mola e vista de cima.
  achatamento: 0.12,
  // O tamanho e a transparencia do cartao atras do eixo; na frente, 1. O tamanho tambem aproxima do
  // eixo o lado de tras da mola, como numa foto de perto.
  escalaAtras: 0.6,
  opacidadeAtras: 0.35,
  // A distancia de quem olha para cada cartao girado (px, a perspectiva do CSS): menor, o lado do
  // cartao que se afasta encolhe mais.
  perspectiva: 500,
  // O cartao central, o que cruza o meio da tela: o tamanho dele (em relacao ao da frente) e ate onde
  // o destaque vai, em lugares do caminho (ele cresce ao chegar ao meio, fica de frente e volta ao
  // tamanho e ao giro ao sair).
  destaqueCentral: 1.3,
  alcanceDoDestaque: 0.45,
  // Quantas posicoes os cartoes andam enquanto a parte passa pela tela (da borda de baixo, ao entrar,
  // a borda de cima, ao sair).
  passos: 10,
  // As ultimas telas do palco preso, com a camera parada na base da mola: a do rodape subindo por cima
  // (layoutPrincipal/styles.css). Assim a mola termina como comeca, com a ponta dela inteira na tela.
  telasNoFim: 1,
} as const

// Quantos cartoes a mola tem, no maximo: os registros repetem do comeco ate essa quantidade, e os que
// nao cabem numa area estreita ficam escondidos.
export const MAXIMO_DE_CARTOES = ESPIRAL.voltas * ESPIRAL.cartoesPorVolta + 1

// Na parte: o palco da espiral montado (sem ele, os cartoes ficam numa grade).
export const ATRIBUTO_ESTADO = 'data-espiral'
// A area do palco em que os cartoes se posicionam e cada cartao da espiral.
export const ATRIBUTO_PALCO = 'data-espiral-palco'
export const ATRIBUTO_CARTAO = 'data-espiral-cartao'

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

// O tamanho da area do palco e o de um cartao (do tamanho da frente), em pixels.
export type Medidas = { largura: number; altura: number; larguraDoCartao: number; alturaDoCartao: number }

// A mola montada na area do palco, em pixels: o eixo, a altura do eixo no primeiro lugar (o centro
// da elipse da primeira volta), o raio (a abertura para cada lado e um pouco menor, pelo lado de tras
// mais perto do eixo), a altura da elipse, quanto o eixo sobe de um lugar ao seguinte, quantos
// lugares ha em cada volta e quantos cartoes cabem nela.
export type Mola = {
  eixo: number
  base: number
  raio: number
  elipse: number
  subida: number
  porVolta: number
  quantidade: number
}

// A altura do foco na area do palco (o meio da tela): o cartao que passa pelo lugar da mola nessa
// altura e o central.
export type Foco = { y: number }

// O tamanho de um ponto da mola pela distancia: 1 na frente, escalaAtras atras.
function profundidade(frente: number): number {
  return ESPIRAL.escalaAtras + (1 - ESPIRAL.escalaAtras) * frente
}

// A maior abertura da mola para um lado, em fracao do raio: com o lado de tras mais perto do eixo, o
// ponto mais longe dele fica um pouco na frente do lado.
const ABERTURA = Math.max(
  ...Array.from({ length: 721 }, (_, indice) => {
    const angulo = (indice / 720) * Math.PI
    return Math.sin(angulo) * profundidade((Math.cos(angulo) + 1) / 2)
  }),
)

// O raio em que dois cartoes vizinhos, um de cada lado da frente da mola, ficam a separacao um do
// outro na tela: girados, eles ocupam menos largura, e a distancia e em linha reta, e nao pela volta
// (que com poucos cartoes por volta e maior).
function raioPara(porVolta: number, larguraDoCartao: number): number {
  const meio = Math.PI / porVolta
  const passo = larguraDoCartao * Math.cos(meio) + ESPIRAL.separacao
  return passo / (2 * Math.sin(meio) * profundidade((Math.cos(meio) + 1) / 2))
}

// Monta a mola nas medidas: os cartoes de uma volta um ao lado do outro, na frente, com a separacao,
// e cada um mais alto que o anterior. Numa area estreita, cabem menos por volta (pelo menos 3). A mola
// e mais alta que a area, e a camera (de 0, no alto, a 1, na base) diz que parte dela aparece.
// Parada, ela cabe inteira na area.
export function montarMola(
  { largura, altura, larguraDoCartao, alturaDoCartao }: Medidas,
  camera: number,
  parado = false,
): Mola {
  const { voltas, cartoesPorVolta, subidaPorCartao, raioMaximo, achatamento } = ESPIRAL
  const raioQueCabe = Math.max(Math.min((largura - larguraDoCartao) / 2, raioMaximo), 0) / ABERTURA
  let porVolta: number = cartoesPorVolta
  while (larguraDoCartao > 0 && porVolta > 3 && raioPara(porVolta, larguraDoCartao) > raioQueCabe) {
    porVolta -= 1
  }
  const raio = larguraDoCartao > 0 ? Math.min(raioQueCabe, raioPara(porVolta, larguraDoCartao)) : raioQueCabe
  const quantidade = voltas * porVolta + 1
  const elipse = raio * achatamento

  // O que aparece da mola: a area menos metade do cartao em cima e embaixo.
  const visivel = Math.max(altura - alturaDoCartao, 0)
  const subida = parado ? Math.max(visivel - 2 * elipse, 0) / (quantidade - 1) : subidaPorCartao * alturaDoCartao
  const alturaDaMola = (quantidade - 1) * subida + 2 * elipse
  const descida = Math.min(Math.max(camera, 0), 1) * Math.max(alturaDaMola - visivel, 0)

  return {
    eixo: largura / 2,
    base: alturaDoCartao / 2 - descida + alturaDaMola - elipse,
    raio,
    elipse,
    subida,
    porVolta,
    quantidade,
  }
}

// Um ponto da mola: onde fica na area, quanto esta na frente do eixo (0, atras; 1, na frente) e o
// giro do cartao ali, em graus.
type PontoDaMola = { x: number; y: number; frente: number; giro: number }

// O giro de um cartao virado para fora da mola, no angulo dela: de -90 a 90 graus. Atras, aparece o
// verso do cartao, virado para quem olha, entao conta o mesmo que o giro de meia volta antes; nos
// lados, o cartao fica de perfil, e a troca de um sinal para o outro nao aparece.
function giroNoAngulo(angulo: number): number {
  const graus = (((angulo * 180) / Math.PI) % 180 + 180) % 180
  return graus > 90 ? graus - 180 : graus
}

// O ponto da mola em que esta o lugar do caminho (de 0, embaixo, a quantidade - 1, em cima): o
// primeiro na frente, e cada volta mais alta; na frente da mola, a elipse desce, e atras, sobe.
function pontoDaMola(caminho: number, mola: Mola): PontoDaMola {
  const angulo = (caminho / mola.porVolta) * 2 * Math.PI
  const frente = (Math.cos(angulo) + 1) / 2
  return {
    x: mola.eixo + mola.raio * Math.sin(angulo) * profundidade(frente),
    y: mola.base - caminho * mola.subida + mola.elipse * Math.cos(angulo),
    frente,
    giro: giroNoAngulo(angulo),
  }
}

// O lugar do caminho em que o eixo da mola esta na altura do foco. Pelo caminho, e nao pela altura na
// tela, porque dois cartoes em lados opostos da mola podem ficar na mesma altura: assim, so um e o
// central.
export function lugarNoFoco(foco: Foco, mola: Mola): number {
  return mola.subida > 0 ? (mola.base - foco.y) / mola.subida : 0
}

export type PosicaoNaEspiral = {
  // O centro do cartao na area do palco, em pixels.
  x: number
  y: number
  escala: number
  // O giro do cartao em volta do eixo vertical dele, em graus (0, de frente; 90, de perfil, com o
  // lado direito para longe).
  giro: number
  opacidade: number
  // A ordem de cima para baixo (z-index): o que passa na frente fica por cima, e o central, por cima
  // de todos.
  camada: number
}

// Onde fica um cartao no lugar s do caminho (de 0, embaixo, a quantidade - 1, em cima, com a
// quantidade de cartoes no caminho). Entre o alto e a base (s maior que quantidade - 1), o cartao
// continua subindo pela mola alem do alto e some, encolhendo, e reaparece abaixo da base, crescendo,
// no lugar de antes do primeiro: a volta nao atravessa a mola, e ele nunca fica em cima de outro. O que
// esta perto do foco (o meio da tela) e o cartao central: cresce ate o tamanho do destaque, inteiro,
// de frente e por cima de todos.
export function posicaoNaEspiral(lugar: number, quantidade: number, mola: Mola, foco?: Foco): PosicaoNaEspiral {
  const { opacidadeAtras, destaqueCentral, alcanceDoDestaque } = ESPIRAL
  const ultimo = Math.max(quantidade - 1, 1)

  let caminho = lugar
  let presenca = 1
  if (lugar > ultimo) {
    const volta = lugar - ultimo
    caminho = volta < 0.5 ? lugar : volta - 1
    presenca = volta < 0.5 ? 1 - 2 * volta : 2 * volta - 1
  }

  const { x, y, frente, giro } = pontoDaMola(caminho, mola)
  // De 1, no lugar do foco, a quase 0 a um alcance dali, pelo caminho.
  const destaque = foco ? Math.exp(-(((caminho - lugarNoFoco(foco, mola)) / alcanceDoDestaque) ** 2)) : 0
  const escalaNaMola = profundidade(frente)
  const opacidadeNaMola = opacidadeAtras + (1 - opacidadeAtras) * frente

  return {
    x,
    y,
    escala: (escalaNaMola + (destaqueCentral - escalaNaMola) * destaque) * (0.6 + 0.4 * presenca),
    giro: giro * (1 - destaque),
    opacidade: (opacidadeNaMola + (1 - opacidadeNaMola) * destaque) * presenca,
    // O destaque manda: perto do foco, o cartao passa por cima de todos, mesmo dos da frente. Em
    // milesimos, para dois vizinhos nao ficarem na mesma camada.
    camada: Math.round(frente * 1000 * (1 - destaque) + destaque * 3000),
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
      const mola = montarMola(
        {
          largura: width,
          altura: height,
          larguraDoCartao: Math.max(0, ...cartoes.map((cartao) => cartao.offsetWidth)),
          alturaDoCartao: Math.max(0, ...cartoes.map((cartao) => cartao.offsetHeight)),
        },
        // A camera chega a base telasNoFim telas antes de o palco soltar.
        parado ? 0 : progressoPreso(caixa.top, caixa.height - ESPIRAL.telasNoFim * window.innerHeight, window.innerHeight),
        parado,
      )
      const foco = { y: height / 2 }
      const andado = parado ? 0 : progressoDaParte(caixa.top, caixa.height, window.innerHeight) * ESPIRAL.passos
      const naMola = Math.min(cartoes.length, mola.quantidade)

      cartoes.forEach((cartao, indice) => {
        if (indice >= naMola) {
          cartao.style.display = 'none'
          return
        }
        cartao.style.removeProperty('display')
        const lugar = (((indice + andado) % naMola) + naMola) % naMola
        const { x, y, escala, giro, opacidade, camada } = posicaoNaEspiral(lugar, naMola, mola, foco)
        cartao.style.transform =
          `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) ` +
          `perspective(${ESPIRAL.perspectiva}px) rotateY(${giro.toFixed(2)}deg) scale(${escala.toFixed(3)})`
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
        cartao.style.removeProperty('z-index')
      })
    }
  }, [parte])
}
