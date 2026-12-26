import { useEffect, useRef, type RefObject } from 'react'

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
// cartoes sobem juntos pela mola, e o do alto some e reaparece na base, numa sequencia sem fim; com a
// pagina parada, arrastar na horizontal tambem gira a mola, que segue girando ao soltar. O CSS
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
  cartoesPorVolta: 7,
  // O vao entre a borda de um cartao e a do seguinte (px): a linha preta que separa um do outro.
  separacao: 2,
  // Quanto cada cartao fica mais alto que o anterior, em fracao da altura do cartao.
  subidaPorCartao: 0.3,
  // O quanto a mola, com os cartoes encostados, se abre para cada lado na tela, no maximo (px); numa
  // area estreita, ate a borda dela, descontada a metade do cartao.
  raioMaximo: 520,
  // A mola e o carrossel maiores, com os cartoes crescendo junto (encostados, com a separacao): o
  // tamanho dos cartoes do CSS, vezes isto, no maximo; menos, se a mola passar das bordas da area ou o
  // cartao, da alturaMaxima dela (em fracao da altura da area).
  aumento: 1.3,
  alturaMaxima: 0.8,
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
  // O giro com o mouse ou o dedo: quanto o ponteiro anda na horizontal antes de contar como arraste (px;
  // menos, e um clique), a maior velocidade do giro ao soltar (lugares por ms) e o quanto ele demora
  // para perder metade da velocidade depois de solto (ms), ate parar abaixo de giroParado (lugares por
  // ms).
  limiarDoArraste: 6,
  giroMaximo: 0.03,
  meiaVidaDoGiro: 280,
  giroParado: 0.0003,
  // A troca entre a espiral e o carrossel (o botao ao lado da mola): quanto os cartoes levam para ir de
  // um lugar ao outro (ms; o mesmo das transicoes do CSS de quem usa).
  duracaoDaTroca: 800,
} as const

// Cada cartao e curvo, um pedaco do cilindro da mola: feito de faixas verticais estreitas, cada uma
// plana e um pouco mais girada em volta do eixo que a anterior, como os gomos de uma superficie curva
// (o CSS de quem usa as poe no lugar, pela curvaDoCartao). Com mais faixas, a curva fica mais lisa.
export const FATIAS_POR_CARTAO = 8

// Quantos cartoes a mola tem, no maximo: os registros repetem do comeco ate essa quantidade, e os que
// nao cabem numa area estreita ficam escondidos.
export const MAXIMO_DE_CARTOES = ESPIRAL.voltas * ESPIRAL.cartoesPorVolta + 1

// Na parte: o palco da espiral montado (sem ele, os cartoes ficam numa grade).
export const ATRIBUTO_ESTADO = 'data-espiral'
// A area do palco em que os cartoes se posicionam e cada cartao da espiral.
export const ATRIBUTO_PALCO = 'data-espiral-palco'
export const ATRIBUTO_CARTAO = 'data-espiral-cartao'
// Na parte, durante a troca entre a espiral e o carrossel (as transicoes, no CSS).
export const ATRIBUTO_TROCANDO = 'data-espiral-trocando'
// Na parte, com o carrossel (sem o esmaecido da borda de baixo, que apagaria as legendas, no CSS).
export const ATRIBUTO_CARROSSEL = 'data-espiral-carrossel'
// Na parte, enquanto a mola e girada com o mouse ou o dedo (o cursor de agarrar, no CSS).
export const ATRIBUTO_ARRASTANDO = 'data-espiral-arrastando'
// Para o CSS das faixas de cada cartao (ver curvaDoCartao): na parte, o arco de cada cartao e a
// distancia do eixo ate as faixas; em cada cartao, o angulo dele em volta do eixo e a opacidade.
export const VARIAVEL_ARCO = '--espiral-arco'
export const VARIAVEL_RAIO = '--espiral-raio'
export const VARIAVEL_ANGULO = '--espiral-angulo'
export const VARIAVEL_OPACIDADE = '--espiral-opacidade'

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
  // O tamanho dos cartoes, vezes o do CSS (o aumento): o raio e o do prisma com os cartoes desse
  // tamanho; quem desenha os cartoes os aumenta junto (scale).
  tamanho: number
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

// O prisma de uma face por cartao que cabe na area, aberto ate o limite (px, para cada lado do eixo):
// com ate porVolta faces, menos se nao couber (pelo menos 3; e, se nem assim couber, o raio encolhe).
function prismaNaArea(porVoltaMaximo: number, larguraDoCartao: number, limite: number): { porVolta: number; raio: number } {
  const ate = Math.max(limite, 0)
  const abertura = (raio: number) => aberturaDe(raio, perspectivaPara(raio, larguraDoCartao))
  let porVolta = Math.max(porVoltaMaximo, 3)
  while (porVolta > 3 && abertura(raioPara(porVolta, larguraDoCartao)) > ate) {
    porVolta -= 1
  }
  let raio = raioPara(porVolta, larguraDoCartao)
  for (let tentativa = 0; tentativa < 6 && abertura(raio) > ate; tentativa += 1) {
    raio *= ate / abertura(raio)
  }
  return { porVolta, raio }
}

// O prisma com os cartoes aumentados: o maior tamanho (de 1 ao aumento) com que o prisma de porVolta
// faces, uma por cartao, ainda cabe na area (com a metade do cartao aumentado na borda) e o cartao nao
// passa da alturaMaxima dela. Com o prisma ja encolhido para caber (raio menor que o dos cartoes
// encostados), nada cresce.
function aumentado(
  { largura, altura, larguraDoCartao, alturaDoCartao }: Medidas,
  porVolta: number,
  raio: number,
  aumento: number,
): { raio: number; tamanho: number; larguraDoCartao: number; alturaDoCartao: number } {
  const cabe = (tamanho: number) => {
    const aberto = raioPara(porVolta, larguraDoCartao * tamanho)
    return (
      aberturaDe(aberto, perspectivaPara(aberto, larguraDoCartao * tamanho)) <= (largura - larguraDoCartao * tamanho) / 2 &&
      alturaDoCartao * tamanho <= ESPIRAL.alturaMaxima * altura
    )
  }
  let tamanho = 1
  if (raio >= raioPara(porVolta, larguraDoCartao) - 0.01 && aumento > 1) {
    if (cabe(aumento)) {
      tamanho = aumento
    } else {
      let menor = 1
      let maior = aumento
      for (let passo = 0; passo < 24; passo += 1) {
        const meio = (menor + maior) / 2
        if (cabe(meio)) {
          menor = meio
        } else {
          maior = meio
        }
      }
      tamanho = menor
    }
  }
  return {
    raio: tamanho > 1 ? raioPara(porVolta, larguraDoCartao * tamanho) : raio,
    tamanho,
    larguraDoCartao: larguraDoCartao * tamanho,
    alturaDoCartao: alturaDoCartao * tamanho,
  }
}

// Monta a mola nas medidas: o prisma com uma face por cartao e cada cartao mais alto que o anterior.
// Numa area estreita, cabem menos por volta (pelo menos 3; e, se nem assim couber, o raio encolhe). A
// mola e mais alta que a area, e a camera (de 0, no alto, a 1, na base) diz que parte dela aparece.
// Parada, ela cabe inteira na area. Com o aumento, os cartoes (e a mola com eles) crescem, ate as
// bordas da area.
export function montarMola(medidas: Medidas, camera: number, parado = false, aumento: number = ESPIRAL.aumento): Mola {
  const { voltas, cartoesPorVolta, subidaPorCartao, raioMaximo } = ESPIRAL
  const { largura, altura } = medidas
  const prisma = prismaNaArea(cartoesPorVolta, medidas.larguraDoCartao, Math.min((largura - medidas.larguraDoCartao) / 2, raioMaximo))
  const { porVolta } = prisma
  const { raio, tamanho, larguraDoCartao, alturaDoCartao } = aumentado(medidas, porVolta, prisma.raio, aumento)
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
    tamanho,
  }
}

// O carrossel: a mola achatada num anel, com os cartoes (quantos, os registros sem repeticao) todos na
// mesma altura, um ao lado do outro em volta do eixo, no meio da area. O anel pode passar do raio
// maximo da mola, ate as bordas da area; se nem assim couberem todos, cabem menos (pelo menos 3). O
// aumento cresce os cartoes como na mola.
export function montarAnel(medidas: Medidas, quantos: number, aumento: number = ESPIRAL.aumento): Mola {
  const { largura, altura } = medidas
  const prisma = prismaNaArea(quantos, medidas.larguraDoCartao, (largura - medidas.larguraDoCartao) / 2)
  const { porVolta } = prisma
  const { raio, tamanho, larguraDoCartao } = aumentado(medidas, porVolta, prisma.raio, aumento)
  const perspectiva = perspectivaPara(raio, larguraDoCartao)
  const inclinacao = ESPIRAL.inclinacao * GRAU
  const elipse = raio * Math.sin(inclinacao) * escalaNaProfundidade(raio * Math.cos(inclinacao) - raio, perspectiva)
  // O cartao da frente, que fica a elipse abaixo do eixo, no meio da altura.
  return { eixo: largura / 2, base: altura / 2 - elipse, raio, perspectiva, elipse, subida: 0, porVolta, quantidade: porVolta, tamanho }
}

// Onde fica um cartao no lugar s do anel (de 0 a porVolta, que da a volta inteira e e o mesmo lugar
// que 0): sempre inteiro, sem sumir e reaparecer (no anel, o fim da volta encosta no comeco).
export function posicaoNoAnel(lugar: number, mola: Mola): PosicaoNaEspiral {
  const angulo = (lugar / mola.porVolta) * 360
  const frente = (Math.cos(angulo * GRAU) + 1) / 2
  const { x, y } = pontoNaTela(lugar, 0, 0, mola)
  return {
    x,
    y,
    alturaDoEixo: mola.base,
    angulo,
    escala: 1,
    luz: ESPIRAL.luzAtras + (1 - ESPIRAL.luzAtras) * frente,
    opacidade: 1,
    camada: Math.round(frente * 1000),
  }
}

// A curva dos cartoes na mola: o cilindro em que eles se enrolam (com a mesma volta do prisma de uma
// face por cartao, entao o vao entre um cartao e o seguinte continua o mesmo), o arco que cada cartao
// (do tamanho na mola, com o aumento) cobre nele (graus; a largura do cartao, enrolada) e a distancia do eixo ate cada faixa (px), para as
// faixas, planas, encostarem uma na outra pela borda.
export function curvaDoCartao(mola: Mola, larguraDoCartao: number): { arco: number; raio: number } {
  const metade = Math.PI / mola.porVolta
  const cilindro = mola.raio * (Math.tan(metade) / metade)
  const arco = larguraDoCartao / Math.max(cilindro, 1)
  const passo = arco / FATIAS_POR_CARTAO
  if (passo <= 0) {
    return { arco: 0, raio: cilindro }
  }
  return { arco: arco / GRAU, raio: larguraDoCartao / FATIAS_POR_CARTAO / (2 * Math.tan(passo / 2)) }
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
// escondidos. Ao desligar, tudo volta a grade. Com carrossel, a mola vira o anel (montarAnel), e os
// cartoes deslizam de um lugar ao outro na troca (ATRIBUTO_TROCANDO, com as transicoes no CSS).
export default function useEspiral(parte: RefObject<HTMLElement | null>, carrossel = false) {
  const modo = useRef(carrossel)
  const trocar = useRef(() => {})
  useEffect(() => {
    const elemento = parte.current
    if (!elemento) {
      return
    }
    const cartoes = Array.from(elemento.querySelectorAll<HTMLElement>(`[${ATRIBUTO_CARTAO}]`))
    const palco = elemento.querySelector<HTMLElement>(`[${ATRIBUTO_PALCO}]`) ?? elemento
    const parado = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Os registros sem repeticao (as repeticoes so enchem a mola): os do anel.
    const noAnel = cartoes.filter((cartao) => cartao.getAttribute('aria-hidden') !== 'true').length || cartoes.length
    // O angulo de cada cartao no quadro anterior: o novo fica na volta mais perto dele (o mesmo lugar,
    // contado de outra volta), para a troca deslizar ate o lugar novo sem dar voltas a mais.
    const angulos: number[] = []

    let quadro = 0
    // O giro com o mouse ou o dedo (em lugares do caminho), somado ao da rolagem, e quantos pixels de
    // arraste valem um lugar (na frente da mola, um lugar e um cartao para o lado, com o vao).
    let giro = 0
    let pixelsPorLugar = 1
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
      const larguraDoCartao = Math.max(0, ...cartoes.map((cartao) => cartao.offsetWidth))
      const medidas = {
        largura: width,
        altura: height,
        larguraDoCartao,
        alturaDoCartao: Math.max(0, ...cartoes.map((cartao) => cartao.offsetHeight)),
      }
      const anel = modo.current
      elemento.toggleAttribute(ATRIBUTO_CARROSSEL, anel)
      const mola = anel ? montarAnel(medidas, noAnel) : montarMola(medidas, caminho, parado)
      // Um lugar, na frente da mola: a face do prisma (com a mola fechada, o cartao e o vao).
      pixelsPorLugar = Math.max(2 * mola.raio * Math.tan(Math.PI / mola.porVolta), 1)
      const andado = parado ? 0 : progressoDaParte(caixa.top, caixa.height, window.innerHeight) * ESPIRAL.passos + giro
      const naMola = Math.min(cartoes.length, mola.quantidade)
      // O cilindro e o arco de cada cartao, os mesmos para todos (as faixas, no CSS). As faixas ficam
      // dentro do cartao aumentado (o scale3d do transform): o raio delas, no tamanho do CSS.
      const curva = curvaDoCartao(mola, larguraDoCartao * mola.tamanho)
      // O aumento em 3D (scale3d, com a profundidade): o scale comum nao aumenta o translateZ das faixas,
      // e elas sairiam do cilindro (os cartoes, maiores, se sobreporiam).
      const tamanho = mola.tamanho.toFixed(4)
      elemento.style.setProperty(VARIAVEL_ARCO, `${curva.arco.toFixed(3)}deg`)
      elemento.style.setProperty(VARIAVEL_RAIO, `${(curva.raio / mola.tamanho).toFixed(1)}px`)

      cartoes.forEach((cartao, indice) => {
        if (indice >= naMola) {
          cartao.style.display = 'none'
          return
        }
        cartao.style.removeProperty('display')
        const lugar = (((indice + andado) % naMola) + naMola) % naMola
        const posicao = anel ? posicaoNoAnel(lugar, mola) : posicaoNaEspiral(lugar, naMola, mola)
        const { alturaDoEixo, escala, opacidade, camada } = posicao
        const anterior = angulos[indice]
        const angulo = anterior === undefined ? posicao.angulo : posicao.angulo + 360 * Math.round((anterior - posicao.angulo) / 360)
        angulos[indice] = angulo
        // As contas do pontoNaTela, com a origem no canto do palco (transform-origin: 0 0, no CSS), ate o
        // giro em volta do eixo: o cartao fica com o meio no eixo, e cada faixa dele vai para o cilindro
        // (no CSS). O angulo e a opacidade vao para as faixas: a luz de cada uma sai do angulo dela, e a
        // opacidade no cartao inteiro o achataria (o 3D das faixas precisa do cartao sem ela).
        cartao.style.transform =
          `translate(${mola.eixo.toFixed(1)}px, ${alturaDoEixo.toFixed(1)}px) perspective(${mola.perspectiva.toFixed(0)}px) ` +
          `translateZ(${(-mola.raio).toFixed(1)}px) rotateX(${-ESPIRAL.inclinacao}deg) rotateY(${angulo.toFixed(2)}deg) ` +
          `scale(${escala.toFixed(3)}) scale3d(${tamanho}, ${tamanho}, ${tamanho}) translate(-50%, -50%)`
        cartao.style.setProperty(VARIAVEL_ANGULO, `${angulo.toFixed(2)}deg`)
        cartao.style.setProperty(VARIAVEL_OPACIDADE, opacidade.toFixed(3))
        cartao.style.zIndex = String(camada)
      })
    }
    const pedir = () => {
      if (!quadro) {
        quadro = requestAnimationFrame(desenhar)
      }
    }

    // Girar a mola arrastando na horizontal, com a pagina parada: o arraste anda com os cartoes (para a
    // direita, os da frente vao para a direita), e, ao soltar, a mola continua girando com a velocidade
    // do arraste, perdendo-a aos poucos, como uma roleta. Na vertical, o dedo rola a pagina (touch-action,
    // no CSS). Um arraste nao abre o cartao em que comecou (o clique depois dele e cancelado); um toque
    // parado, sim. A area e a tela toda do palco (o pai da area dos cartoes).
    const areaDoGiro = palco.parentElement ?? elemento
    let inercia = 0
    let velocidade = 0
    let ultimoQuadroDoGiro = 0
    let arraste: { id: number; x: number; y: number; giro: number; ativo: boolean; ultimoX: number; ultimoTempo: number } | null = null
    let cancelarClique = false
    const redesenhar = () => {
      cancelAnimationFrame(quadro)
      desenhar()
    }
    const pararInercia = () => {
      cancelAnimationFrame(inercia)
      inercia = 0
    }
    const girarSozinho = (agora: number) => {
      const passado = ultimoQuadroDoGiro ? Math.min(agora - ultimoQuadroDoGiro, 50) : 16
      ultimoQuadroDoGiro = agora
      giro += velocidade * passado
      velocidade *= 0.5 ** (passado / ESPIRAL.meiaVidaDoGiro)
      redesenhar()
      inercia = Math.abs(velocidade) > ESPIRAL.giroParado ? requestAnimationFrame(girarSozinho) : 0
    }
    const comecar = (evento: PointerEvent) => {
      if (evento.button !== 0 || arraste) {
        return
      }
      pararInercia()
      cancelarClique = false
      arraste = { id: evento.pointerId, x: evento.clientX, y: evento.clientY, giro, ativo: false, ultimoX: evento.clientX, ultimoTempo: evento.timeStamp }
      velocidade = 0
    }
    const mover = (evento: PointerEvent) => {
      if (!arraste || evento.pointerId !== arraste.id) {
        return
      }
      const dx = evento.clientX - arraste.x
      const dy = evento.clientY - arraste.y
      if (!arraste.ativo) {
        // Mais na vertical que na horizontal: e a rolagem, e nao um giro.
        if (Math.abs(dy) > ESPIRAL.limiarDoArraste && Math.abs(dy) > Math.abs(dx)) {
          arraste = null
          return
        }
        if (Math.abs(dx) <= ESPIRAL.limiarDoArraste) {
          return
        }
        arraste.ativo = true
        areaDoGiro.setPointerCapture(evento.pointerId)
        elemento.setAttribute(ATRIBUTO_ARRASTANDO, '')
      }
      // A velocidade do giro, dos ultimos movimentos (para a roleta seguir na mao, ao soltar).
      const passado = evento.timeStamp - arraste.ultimoTempo
      if (passado > 0) {
        const instante = (evento.clientX - arraste.ultimoX) / pixelsPorLugar / passado
        velocidade = 0.8 * instante + 0.2 * velocidade
      }
      arraste.ultimoX = evento.clientX
      arraste.ultimoTempo = evento.timeStamp
      giro = arraste.giro + dx / pixelsPorLugar
      pedir()
    }
    const soltar = (evento: PointerEvent) => {
      if (!arraste || evento.pointerId !== arraste.id) {
        return
      }
      const { ativo, ultimoTempo } = arraste
      arraste = null
      if (!ativo) {
        return
      }
      // O clique que o navegador manda logo depois de soltar (se mandar) e cancelado; o seguinte, nao.
      cancelarClique = true
      window.setTimeout(() => {
        cancelarClique = false
      }, 0)
      elemento.removeAttribute(ATRIBUTO_ARRASTANDO)
      if (areaDoGiro.hasPointerCapture(evento.pointerId)) {
        areaDoGiro.releasePointerCapture(evento.pointerId)
      }
      // Parado antes de soltar, a roleta nao segue.
      if (evento.type === 'pointercancel' || evento.timeStamp - ultimoTempo > 80) {
        velocidade = 0
      }
      velocidade = Math.min(Math.max(velocidade, -ESPIRAL.giroMaximo), ESPIRAL.giroMaximo)
      if (Math.abs(velocidade) > ESPIRAL.giroParado) {
        ultimoQuadroDoGiro = 0
        inercia = requestAnimationFrame(girarSozinho)
      }
    }
    const segurarClique = (evento: MouseEvent) => {
      if (cancelarClique) {
        cancelarClique = false
        evento.preventDefault()
        evento.stopPropagation()
      }
    }
    // O link arrastado nao vira um arrastar e soltar do navegador.
    const semArrastarLink = (evento: DragEvent) => evento.preventDefault()

    // A troca entre a espiral e o carrossel: as transicoes ligadas (ATRIBUTO_TROCANDO) pelo tempo dela, e
    // os cartoes no lugar novo no quadro seguinte (ja com elas ligadas). Parado, troca de uma vez.
    let fimDaTroca = 0
    trocar.current = () => {
      if (!parado) {
        elemento.setAttribute(ATRIBUTO_TROCANDO, '')
        window.clearTimeout(fimDaTroca)
        fimDaTroca = window.setTimeout(() => elemento.removeAttribute(ATRIBUTO_TROCANDO), ESPIRAL.duracaoDaTroca + 50)
      }
      pedir()
    }

    elemento.setAttribute(ATRIBUTO_ESTADO, 'ativa')
    desenhar()
    if (!parado) {
      window.addEventListener('scroll', pedir, { passive: true })
      areaDoGiro.addEventListener('pointerdown', comecar)
      areaDoGiro.addEventListener('pointermove', mover)
      areaDoGiro.addEventListener('pointerup', soltar)
      areaDoGiro.addEventListener('pointercancel', soltar)
      areaDoGiro.addEventListener('click', segurarClique, true)
      areaDoGiro.addEventListener('dragstart', semArrastarLink)
    }
    window.addEventListener('resize', pedir)

    return () => {
      cancelAnimationFrame(quadro)
      pararInercia()
      trocar.current = () => {}
      window.clearTimeout(fimDaTroca)
      elemento.removeAttribute(ATRIBUTO_TROCANDO)
      elemento.removeAttribute(ATRIBUTO_CARROSSEL)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
      areaDoGiro.removeEventListener('pointerdown', comecar)
      areaDoGiro.removeEventListener('pointermove', mover)
      areaDoGiro.removeEventListener('pointerup', soltar)
      areaDoGiro.removeEventListener('pointercancel', soltar)
      areaDoGiro.removeEventListener('click', segurarClique, true)
      areaDoGiro.removeEventListener('dragstart', semArrastarLink)
      elemento.removeAttribute(ATRIBUTO_ESTADO)
      elemento.removeAttribute(ATRIBUTO_ARRASTANDO)
      elemento.style.removeProperty(VARIAVEL_ARCO)
      elemento.style.removeProperty(VARIAVEL_RAIO)
      cartoes.forEach((cartao) => {
        cartao.style.removeProperty('display')
        cartao.style.removeProperty('transform')
        cartao.style.removeProperty(VARIAVEL_ANGULO)
        cartao.style.removeProperty(VARIAVEL_OPACIDADE)
        cartao.style.removeProperty('z-index')
      })
    }
  }, [parte])

  // O botao trocou o modo: a mola vai para o lugar novo.
  useEffect(() => {
    if (modo.current !== carrossel) {
      modo.current = carrossel
      trocar.current()
    }
  }, [carrossel])
}
