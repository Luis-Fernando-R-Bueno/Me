import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import type Matter from 'matter-js'

// A demolicao do nome da abertura: o O do fim de FERNANDO e uma bola pesada pendurada num cabo, que se
// agarra com o mouse ou o dedo, se puxa e se solta (a velocidade da soltura vira o lancamento). Ela
// balanca como um pendulo e, ao bater numa letra com forca, a solta: a letra cai, gira, quica e se
// amontoa no chao da abertura, e as letras soltas derrubam as vizinhas do mesmo jeito. A fisica e 2D,
// da Matter.js (baixada a parte, so na pagina inicial, depois de a pagina abrir). As letras continuam
// sendo texto: copias delas, numa camada por cima da abertura, seguem a posicao e o giro de cada corpo
// a cada quadro, e as de verdade ficam escondidas no lugar (o leitor de tela le o nome inteiro, que
// esta no titulo). As pecas ficam numa camada por cima do menu e batem na borda da janela; o cabo sai
// de fora da tela. O CSS das pecas (a camada, as letras, o cabo e a bola) fica em componentes/aberturaInicio.
// Com o sistema pedindo menos movimento, nada disso acontece, e o nome fica parado, com a bola no
// lugar do O. A camada e refeita ao mudar o tamanho da janela (com o nome em pe, se ele ainda nao
// caiu, ou com as letras caindo, se ja). Ao reconstruir, as letras voltam ao lugar, animadas.

export const DEMOLICAO = {
  // A bola e muito mais densa que as letras: empurra sem perder o embalo.
  densidadeDaBola: 0.04,
  densidadeDaLetra: 0.001,
  // A velocidade (px por passo) a partir da qual uma batida solta a letra parada.
  velocidadeQueDerruba: 1,
  // O quanto da velocidade de quem bate passa para a letra solta e o giro que ela ganha, por px de
  // velocidade na horizontal.
  empurrao: 0.9,
  giro: 0.025,
  // Onde o cabo se prende: acima do alto da tela, alem do menu (px acima do alto da area, alem da
  // altura do menu), para a linha passar por cima dele e sair da tela.
  ancoraAcimaDoMenu: 80,
  atritoDoAr: 0.002,
  quique: 0.15,
  atrito: 0.6,
  // A rigidez da mola entre o ponteiro e a bola agarrada: menor, a bola vem atras com mais atraso.
  puxao: 0.15,
  // O passo da fisica (ms), sempre o mesmo, e quantos passos cabem num quadro, no maximo.
  passo: 1000 / 60,
  passosPorQuadro: 3,
  // A maior velocidade de uma letra ou da bola (px por passo), para nada atravessar as bordas de tao
  // rapido.
  velocidadeMaxima: 30,
  // A reconstrucao: quanto cada peca leva para voltar ao lugar (ms), quanto depois da anterior ela sai
  // (ms) e o quanto o arco do caminho sobe (px).
  duracaoDaVolta: 800,
  atrasoDaVolta: 70,
  arcoDaVolta: 60,
} as const

// Na letra que cai e no lugar da bola (o O do fim), no nome (componentes/saudacaoInicio).
export const ATRIBUTO_LETRA = 'data-demolicao-letra'
export const ATRIBUTO_BOLA = 'data-demolicao-bola'
// Num elemento da abertura que as pecas nao podem cobrir (o botao Reconstruir): vira um obstaculo,
// em que elas batem e param em cima, enquanto ele estiver na tela.
export const ATRIBUTO_OBSTACULO = 'data-demolicao-obstaculo'

// As medidas de uma letra, em pixels: o tamanho da fonte, a caixa dela na linha (largura e altura, sem
// o esticamento), o esticamento na horizontal e, do canvas (measureText), o desenho da letra a partir
// do comeco dela e da linha de base (esquerda, direita, subida e descida) e a subida e a descida da
// fonte.
export type MedidaDaLetra = {
  tamanho: number
  largura: number
  altura: number
  esticamento: number
  esquerda: number
  direita: number
  subida: number
  descida: number
  subidaDaFonte: number
  descidaDaFonte: number
}

// O corpo da letra na fisica: o retangulo do desenho dela (sem o espaco da linha em volta), ja
// esticado, e onde fica o centro dele em relacao ao centro da caixa da letra.
export type CorpoDaLetra = { largura: number; altura: number; deslocamentoX: number; deslocamentoY: number }

export function corpoDaLetra(medida: MedidaDaLetra): CorpoDaLetra {
  const { largura, altura, esticamento, esquerda, direita, subida, descida, subidaDaFonte, descidaDaFonte } = medida
  // Com a altura da linha igual a da caixa, a fonte fica no meio dela.
  const linhaDeBase = (altura - (subidaDaFonte + descidaDaFonte)) / 2 + subidaDaFonte
  return {
    largura: (esquerda + direita) * esticamento,
    altura: subida + descida,
    deslocamentoX: ((direita - esquerda) / 2 - largura / 2) * esticamento,
    deslocamentoY: linhaDeBase + (descida - subida) / 2 - altura / 2,
  }
}

type Matter = typeof Matter

type Peca = {
  letra: HTMLElement
  copia: HTMLElement
  corpo: Matter.Body
  inicio: Matter.Vector
  deslocamento: Matter.Vector
  largura: number
  altura: number
  esticamento: number
}

// O que a montagem devolve: como desmontar e como reconstruir o nome, animado (com o que fazer no fim).
type Montagem = { desmontar: () => void; reconstruir: (aoTerminar: () => void) => void }
const MONTAGEM_VAZIA: Montagem = { desmontar: () => {}, reconstruir: (aoTerminar) => aoTerminar() }

// Monta a fisica na area (a abertura): as letras paradas no lugar, a bola no cabo, o chao e as paredes
// nas bordas da area, e a camada com as copias.
function construir(M: Matter, area: HTMLElement, aoDemolir: () => void, caido: boolean): Montagem {
  const { Bodies, Body, Composite, Constraint, Engine, Events, Sleeping } = M
  const caixa = area.getBoundingClientRect()
  const letras = Array.from(area.querySelectorAll<HTMLElement>(`[${ATRIBUTO_LETRA}]`))
  const marcaDaBola = area.querySelector<HTMLElement>(`[${ATRIBUTO_BOLA}]`)
  const contexto = document.createElement('canvas').getContext('2d')
  if (caixa.width === 0 || caixa.height === 0 || !marcaDaBola || letras.length === 0 || !contexto) {
    return MONTAGEM_VAZIA
  }

  const motor = Engine.create({ enableSleeping: true })
  // A camada das pecas, fixa na tela e por cima do menu: as letras e a bola batem na borda da janela,
  // e nao na do menu. Ela e cortada embaixo, onde a abertura deixa de aparecer (embaixo dela ou onde a
  // parte seguinte, a frase gigante, ja a cobre). Dentro dela, o palco acompanha a abertura na tela, e
  // as pecas ficam nas posicoes da fisica, contadas a partir do canto da abertura.
  const camada = document.createElement('div')
  camada.className = 'demolicao'
  camada.setAttribute('aria-hidden', 'true')
  const palco = document.createElement('div')
  palco.className = 'demolicao__palco'
  camada.append(palco)
  const cabo = document.createElement('div')
  cabo.className = 'demolicao__cabo'
  palco.append(cabo)
  const bolaNaTela = document.createElement('div')
  bolaNaTela.className = 'demolicao__bola'

  const noArea = (retangulo: DOMRect) => ({
    x: retangulo.left - caixa.left + retangulo.width / 2,
    y: retangulo.top - caixa.top + retangulo.height / 2,
  })

  const pecas: Peca[] = letras.map((letra) => {
    const retangulo = letra.getBoundingClientRect()
    const estilo = getComputedStyle(letra)
    const tamanho = parseFloat(estilo.fontSize)
    const largura = letra.offsetWidth
    const altura = letra.offsetHeight
    const esticamento = largura > 0 ? retangulo.width / largura : 1
    const texto = (letra.textContent ?? '').toLocaleUpperCase('pt-BR')
    contexto.font = `${estilo.fontWeight} ${tamanho}px ${estilo.fontFamily}`
    const desenho = contexto.measureText(texto)
    const forma = corpoDaLetra({
      tamanho,
      largura,
      altura,
      esticamento,
      esquerda: desenho.actualBoundingBoxLeft,
      direita: desenho.actualBoundingBoxRight,
      subida: desenho.actualBoundingBoxAscent,
      descida: desenho.actualBoundingBoxDescent,
      subidaDaFonte: desenho.fontBoundingBoxAscent,
      descidaDaFonte: desenho.fontBoundingBoxDescent,
    })
    const centro = noArea(retangulo)
    const inicio = { x: centro.x + forma.deslocamentoX, y: centro.y + forma.deslocamentoY }
    const corpo = Bodies.rectangle(inicio.x, inicio.y, Math.max(forma.largura, 1), Math.max(forma.altura, 1), {
      density: DEMOLICAO.densidadeDaLetra,
      friction: DEMOLICAO.atrito,
      restitution: DEMOLICAO.quique,
    })
    // Parada no lugar ate levar uma batida (criada solta, para guardar a massa de quando soltar); com
    // o nome ja derrubado, cai de uma vez.
    if (!caido) {
      Body.setStatic(corpo, true)
    }

    const copia = document.createElement('span')
    copia.className = 'demolicao__letra'
    copia.textContent = texto
    // A copia na cor da letra (o nome tem letras coloridas).
    copia.style.color = estilo.color
    copia.style.fontSize = `${tamanho}px`
    copia.style.width = `${largura}px`
    copia.style.height = `${altura}px`
    palco.append(copia)
    letra.style.visibility = 'hidden'

    return { letra, copia, corpo, inicio, deslocamento: { x: forma.deslocamentoX, y: forma.deslocamentoY }, largura, altura, esticamento }
  })

  // A bola, no lugar do O, pendurada no alto da area, bem acima dela. O raio nao passa da letra
  // anterior, para a bola nao comecar encostada nela.
  const retanguloDaBola = marcaDaBola.getBoundingClientRect()
  const diametro = retanguloDaBola.height
  const repouso = noArea(retanguloDaBola)
  const anterior = pecas[pecas.length - 1]
  const bordaDaAnterior = anterior.inicio.x + (anterior.corpo.bounds.max.x - anterior.corpo.bounds.min.x) / 2
  const raio = Math.max(Math.min(diametro / 2, repouso.x - bordaDaAnterior - 1), 4)
  const bola = Bodies.circle(repouso.x, repouso.y, raio, {
    density: DEMOLICAO.densidadeDaBola,
    frictionAir: DEMOLICAO.atritoDoAr,
    friction: 0.1,
    restitution: DEMOLICAO.quique,
  })
  // A area comeca embaixo do menu (e, presa, atras dele): a ancora fica acima do menu, fora da tela.
  const alturaDoMenu = parseFloat(getComputedStyle(area).getPropertyValue('--menu-altura')) || 0
  const ancora = { x: repouso.x, y: -(alturaDoMenu + DEMOLICAO.ancoraAcimaDoMenu) }
  const fio = Constraint.create({ pointA: ancora, bodyB: bola, length: repouso.y - ancora.y, stiffness: 1, damping: 0 })
  bolaNaTela.style.width = `${diametro}px`
  bolaNaTela.style.height = `${diametro}px`
  bolaNaTela.style.color = getComputedStyle(marcaDaBola).color
  palco.append(bolaNaTela)
  marcaDaBola.style.visibility = 'hidden'

  // A area fechada: o chao na borda de baixo da abertura, o teto no alto da janela (acima do menu; ele
  // acompanha a rolagem, ate a abertura ficar presa) e as paredes nos lados, grossas.
  const { width: largura, height: altura } = caixa
  let topo = -caixa.top
  const teto = Bodies.rectangle(largura / 2, topo - 100, largura * 3, 200, { isStatic: true })
  const bordas = [
    Bodies.rectangle(largura / 2, altura + 100, largura * 3, 200, { isStatic: true, friction: 0.8 }),
    teto,
    Bodies.rectangle(-100, altura / 2, 200, altura * 3, { isStatic: true }),
    Bodies.rectangle(largura + 100, altura / 2, 200, altura * 3, { isStatic: true }),
  ]
  // O alto da janela, contado a partir do canto da abertura, e o teto nele.
  const acompanharJanela = (naJanela: DOMRect) => {
    topo = -naJanela.top
    Body.setPosition(teto, { x: largura / 2, y: topo - 100 })
  }
  // O obstaculo (o botao de reconstruir), enquanto ele existir: um corpo parado no lugar dele.
  let obstaculo: Matter.Body | null = null
  const acompanharObstaculo = (naJanela: DOMRect) => {
    const elemento = area.querySelector<HTMLElement>(`[${ATRIBUTO_OBSTACULO}]`)
    if (!elemento && obstaculo) {
      Composite.remove(motor.world, obstaculo)
      obstaculo = null
    } else if (elemento && !obstaculo) {
      const retangulo = elemento.getBoundingClientRect()
      obstaculo = Bodies.rectangle(
        retangulo.left - naJanela.left + retangulo.width / 2,
        retangulo.top - naJanela.top + retangulo.height / 2,
        retangulo.width,
        retangulo.height,
        { isStatic: true, chamfer: { radius: retangulo.height / 2 } },
      )
      Composite.add(motor.world, obstaculo)
    }
  }
  const soltos = () => [bola, ...pecas.map(({ corpo }) => corpo).filter((corpo) => !corpo.isStatic)]

  // Depois de cada passo, o que escapou (rapido demais, ou puxado pelo ponteiro) volta para dentro da
  // area, quicando na borda, e nada passa da velocidade maxima.
  const manterDentro = () => {
    for (const corpo of soltos()) {
      if (corpo.speed > DEMOLICAO.velocidadeMaxima) {
        const reducao = DEMOLICAO.velocidadeMaxima / corpo.speed
        Body.setVelocity(corpo, { x: corpo.velocity.x * reducao, y: corpo.velocity.y * reducao })
      }
      const { min, max } = corpo.bounds
      const dx = min.x < 0 ? -min.x : max.x > largura ? largura - max.x : 0
      const dy = min.y < topo ? topo - min.y : max.y > altura ? altura - max.y : 0
      if (dx !== 0 || dy !== 0) {
        Body.translate(corpo, { x: dx, y: dy })
        Body.setVelocity(corpo, {
          x: dx !== 0 ? Math.sign(dx) * Math.abs(corpo.velocity.x) * DEMOLICAO.quique : corpo.velocity.x,
          y: dy !== 0 ? Math.sign(dy) * Math.abs(corpo.velocity.y) * DEMOLICAO.quique : corpo.velocity.y,
        })
      }
    }
  }
  Composite.add(motor.world, [...pecas.map(({ corpo }) => corpo), bola, fio, ...bordas])
  document.body.append(camada)

  // A reconstrucao: cada letra sai de onde esta e volta ao lugar dela, num arco (sobe um pouco e
  // assenta), desvirando pelo caminho mais curto, uma depois da outra, na ordem do nome; a bola vem por
  // ultimo, ao lugar do O, e so entao volta a balancar no cabo. Pelo caminho, tudo fica parado para a
  // fisica (static): nada bate em nada, e a bola nao se agarra. No fim, o nome esta como no comeco, com
  // as letras paradas ate a proxima batida.
  type Trajeto = { corpo: Matter.Body; de: Matter.Vector; para: Matter.Vector; deAngulo: number; paraAngulo: number; atraso: number }
  let volta: { comeco: number; trajetos: Trajeto[]; aoTerminar: () => void } | null = null
  const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
  const reconstruir = (aoTerminar: () => void) => {
    if (volta) {
      return
    }
    soltar()
    const trajetos: Trajeto[] = [...pecas.map(({ corpo, inicio }) => ({ corpo, para: inicio })), { corpo: bola, para: repouso }].map(
      ({ corpo, para }, ordem) => {
        // O angulo de pe mais perto do atual (uma volta inteira vale o mesmo que nenhuma).
        const deAngulo = corpo.angle
        const paraAngulo = Math.round(deAngulo / (2 * Math.PI)) * 2 * Math.PI
        // So o que esta solto (de novo, o Matter guardaria a massa infinita de parado como a original).
        if (!corpo.isStatic) {
          Body.setStatic(corpo, true)
        }
        return { corpo, de: { ...corpo.position }, para, deAngulo, paraAngulo, atraso: ordem * DEMOLICAO.atrasoDaVolta }
      },
    )
    volta = { comeco: performance.now(), trajetos, aoTerminar }
    ligar()
  }
  const andarNaVolta = (agora: number) => {
    if (!volta) {
      return
    }
    let terminou = true
    for (const { corpo, de, para, deAngulo, paraAngulo, atraso } of volta.trajetos) {
      const bruto = Math.min(Math.max((agora - volta.comeco - atraso) / DEMOLICAO.duracaoDaVolta, 0), 1)
      terminou &&= bruto === 1
      const t = suave(bruto)
      // O arco: sobe ate arcoDaVolta no meio do caminho (as que ja estao no lugar nao se mexem).
      const arco = de.x === para.x && de.y === para.y ? 0 : Math.sin(Math.PI * bruto) * DEMOLICAO.arcoDaVolta
      Body.setPosition(corpo, { x: de.x + (para.x - de.x) * t, y: de.y + (para.y - de.y) * t - arco })
      Body.setAngle(corpo, deAngulo + (paraAngulo - deAngulo) * t)
    }
    if (terminou) {
      const { aoTerminar } = volta
      volta = null
      for (const { corpo } of pecas) {
        Body.setAngle(corpo, 0)
      }
      Body.setStatic(bola, false)
      Body.setAngle(bola, 0)
      Body.setVelocity(bola, { x: 0, y: 0 })
      Body.setAngularVelocity(bola, 0)
      aoTerminar()
    }
  }

  // A batida: a letra parada que leva um golpe forte de algo solto (a bola ou outra letra) se solta,
  // com parte da velocidade de quem bateu.
  const pecaDoCorpo = new Map(pecas.map((peca) => [peca.corpo, peca]))
  const soltarSeBater = (parada: Matter.Body, outra: Matter.Body) => {
    if (!parada.isStatic || !pecaDoCorpo.has(parada) || outra.isStatic || outra.speed < DEMOLICAO.velocidadeQueDerruba) {
      return
    }
    Body.setStatic(parada, false)
    Body.setVelocity(parada, { x: outra.velocity.x * DEMOLICAO.empurrao, y: outra.velocity.y * DEMOLICAO.empurrao })
    Body.setAngularVelocity(parada, outra.velocity.x * DEMOLICAO.giro)
    aoDemolir()
  }
  Events.on(motor, 'collisionStart', ({ pairs }) => {
    for (const { bodyA, bodyB } of pairs) {
      soltarSeBater(bodyA.parent, bodyB.parent)
      soltarSeBater(bodyB.parent, bodyA.parent)
    }
  })

  const desenhar = () => {
    for (const { copia, corpo, deslocamento, largura: larguraDaCaixa, altura: alturaDaCaixa, esticamento } of pecas) {
      const { x, y } = corpo.position
      const angulo = corpo.angle
      // O centro da caixa da letra: o do corpo, menos o deslocamento, girado com ela.
      const centroX = x - (deslocamento.x * Math.cos(angulo) - deslocamento.y * Math.sin(angulo))
      const centroY = y - (deslocamento.x * Math.sin(angulo) + deslocamento.y * Math.cos(angulo))
      copia.style.transform =
        `translate(${(centroX - larguraDaCaixa / 2).toFixed(1)}px, ${(centroY - alturaDaCaixa / 2).toFixed(1)}px) ` +
        `rotate(${angulo.toFixed(4)}rad) scaleX(${esticamento.toFixed(4)})`
    }
    const { x, y } = bola.position
    bolaNaTela.style.transform = `translate(${(x - diametro / 2).toFixed(1)}px, ${(y - diametro / 2).toFixed(1)}px)`
    // O cabo: da ancora ao centro da bola.
    const dx = x - ancora.x
    const dy = y - ancora.y
    cabo.style.height = `${Math.hypot(dx, dy).toFixed(1)}px`
    cabo.style.transform = `translate(${ancora.x.toFixed(1)}px, ${ancora.y.toFixed(1)}px) rotate(${(-Math.atan2(dx, dy)).toFixed(4)}rad)`
    acompanharAbertura()
  }

  // O palco no lugar da abertura na tela, e a camada cortada onde ela deixa de aparecer. O corte conta
  // da altura da propria camada (100%), e nao do innerHeight, inteiro: com zoom, a janela tem altura
  // fracionada, e sobrava uma fracao de pixel do cabo no alto. Coberta de todo (menos de um pixel a
  // mostra), a camada some. Tambem a cada rolagem, para nao ficar um quadro atras dela.
  const acompanharAbertura = () => {
    const naJanela = area.getBoundingClientRect()
    const seguinte = area.nextElementSibling?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
    const fimVisivel = Math.max(Math.min(naJanela.bottom, seguinte), 0)
    palco.style.transform = `translate(${naJanela.left.toFixed(1)}px, ${naJanela.top.toFixed(1)}px)`
    camada.style.clipPath = `inset(0 0 calc(100% - ${fimVisivel.toFixed(1)}px) 0)`
    camada.style.visibility = fimVisivel < 1 ? 'hidden' : ''
  }
  window.addEventListener('scroll', acompanharAbertura, { passive: true })

  // O laco: passos de tamanho fixo (o mesmo em telas de 60 Hz ou 120 Hz), so com a abertura na tela.
  let quadro = 0
  let ultimoQuadro = 0
  let acumulado = 0
  let naTela = true
  const animar = (agora: number) => {
    quadro = 0
    acumulado += ultimoQuadro ? Math.min(agora - ultimoQuadro, DEMOLICAO.passo * DEMOLICAO.passosPorQuadro) : DEMOLICAO.passo
    ultimoQuadro = agora
    const naJanela = area.getBoundingClientRect()
    acompanharJanela(naJanela)
    acompanharObstaculo(naJanela)
    andarNaVolta(agora)
    while (acumulado >= DEMOLICAO.passo) {
      Engine.update(motor, DEMOLICAO.passo)
      manterDentro()
      acumulado -= DEMOLICAO.passo
    }
    desenhar()
    if (naTela) {
      quadro = requestAnimationFrame(animar)
    }
  }
  const ligar = () => {
    if (!quadro) {
      ultimoQuadro = 0
      quadro = requestAnimationFrame(animar)
    }
  }
  const observador =
    typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entrada]) => {
          naTela = entrada.isIntersecting
          camada.hidden = !naTela
          if (naTela) {
            ligar()
          }
        })
      : null
  observador?.observe(area)

  // Agarrar, puxar e soltar a bola: uma mola entre o ponteiro e ela, que some na soltura (a bola segue
  // com a velocidade que tinha).
  let puxador: Matter.Constraint | null = null
  // O ponteiro, dentro da area: puxada para fora, a bola para na borda.
  const noPonteiro = (evento: PointerEvent) => {
    const agora = area.getBoundingClientRect()
    return {
      x: Math.min(Math.max(evento.clientX - agora.left, 0), largura),
      y: Math.min(Math.max(evento.clientY - agora.top, -agora.top), altura),
    }
  }
  const agarrar = (evento: PointerEvent) => {
    evento.preventDefault()
    if (volta) {
      return
    }
    bolaNaTela.setPointerCapture(evento.pointerId)
    bolaNaTela.classList.add('demolicao__bola--agarrada')
    Sleeping.set(bola, false)
    puxador = Constraint.create({ pointA: noPonteiro(evento), bodyB: bola, length: 0, stiffness: DEMOLICAO.puxao, damping: 0.1 })
    Composite.add(motor.world, puxador)
    ligar()
  }
  const puxar = (evento: PointerEvent) => {
    if (puxador) {
      puxador.pointA = noPonteiro(evento)
      Sleeping.set(bola, false)
    }
  }
  const soltar = () => {
    if (puxador) {
      Composite.remove(motor.world, puxador)
      puxador = null
    }
    bolaNaTela.classList.remove('demolicao__bola--agarrada')
  }
  bolaNaTela.addEventListener('pointerdown', agarrar)
  bolaNaTela.addEventListener('pointermove', puxar)
  bolaNaTela.addEventListener('pointerup', soltar)
  bolaNaTela.addEventListener('pointercancel', soltar)

  desenhar()
  ligar()

  const desmontar = () => {
    cancelAnimationFrame(quadro)
    quadro = 0
    naTela = false
    volta = null
    observador?.disconnect()
    window.removeEventListener('scroll', acompanharAbertura)
    Events.off(motor, 'collisionStart')
    Composite.clear(motor.world, false)
    Engine.clear(motor)
    camada.remove()
    for (const { letra } of pecas) {
      letra.style.removeProperty('visibility')
    }
    marcaDaBola.style.removeProperty('visibility')
  }
  return { desmontar, reconstruir }
}

// Liga a demolicao na area (a abertura) e diz se o nome ja foi derrubado (para mostrar o botao de
// reconstruir); reconstruir poe o nome de pe de novo, animado (as letras voltam ao lugar uma a uma), com
// a bola pendurada no lugar do O, como no comeco. Derrubado, ao mudar o tamanho da janela, a camada e refeita com as letras caindo.
export default function useDemolicao(area: RefObject<HTMLElement | null>) {
  const [demolido, setDemolido] = useState(false)
  const reconstrucao = useRef<() => void>(() => {})
  const reconstruir = useCallback(() => reconstrucao.current(), [])

  useEffect(() => {
    const elemento = area.current
    const parado = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!elemento || parado) {
      return
    }

    let cancelado = false
    let montagem = MONTAGEM_VAZIA
    let espera = 0
    let carregado: Matter | null = null
    let caido = false
    const demolir = () => {
      caido = true
      setDemolido(true)
    }
    const montar = () => {
      montagem.desmontar()
      montagem = carregado ? construir(carregado, elemento, demolir, caido) : MONTAGEM_VAZIA
    }
    // As letras voltam ao lugar, animadas, na mesma montagem (mudando o tamanho da janela no meio, a
    // camada e refeita com o nome em pe).
    reconstrucao.current = () => {
      caido = false
      setDemolido(false)
      montagem.reconstruir(() => {})
    }
    // Ao mudar o tamanho da janela, tudo muda de lugar: refaz (com o nome em pe, se ainda nao caiu).
    const aoRedimensionar = () => {
      window.clearTimeout(espera)
      espera = window.setTimeout(montar, 200)
    }

    const iniciar = async () => {
      // As medidas das letras so valem com a fonte delas carregada.
      await document.fonts?.ready
      const { default: M } = await import('matter-js')
      if (cancelado) {
        return
      }
      carregado = M
      montar()
      window.addEventListener('resize', aoRedimensionar)
    }
    void iniciar()

    return () => {
      cancelado = true
      reconstrucao.current = () => {}
      window.clearTimeout(espera)
      window.removeEventListener('resize', aoRedimensionar)
      montagem.desmontar()
    }
  }, [area])

  return { demolido, reconstruir }
}
