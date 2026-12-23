import { useEffect } from 'react'

// A rolagem lenta e suave, como a do vap (wearevap.com): a roda do mouse nao pula a pagina; cada giro
// soma ao destino, e a pagina desliza ate ele, desacelerando no fim (cada quadro anda uma fracao do
// que falta). So a roda: teclado, barra, toque e links rolam como sempre, e, se a pagina for rolada
// por outro meio no meio do deslize, ele para ali. Fica de fora com o sistema pedindo menos movimento,
// com o Ctrl apertado (zoom), na rolagem para o lado e dentro de algo que rola sozinho (um bloco de
// codigo, por exemplo) enquanto ele ainda tem para onde rolar. So no rascunho da pagina inicial
// (layoutPrincipal).

export const ROLAGEM_SUAVE = {
  // A fracao do que falta que a pagina anda a cada quadro de 60 Hz: menor, mais lento e mais longo.
  suavidade: 0.075,
  // Quanto cada giro da roda vale, em relacao ao normal do navegador.
  multiplicador: 1,
  // Abaixo desta distancia (em pixels), o deslize termina no destino.
  parada: 0.5,
} as const

// Quanto um giro da roda vale em pixels: o navegador pode contar em linhas ou em paginas.
const PIXELS_POR_LINHA = 16

export function deslocamentoDaRoda(evento: Pick<WheelEvent, 'deltaY' | 'deltaMode'>, alturaDaTela: number): number {
  if (evento.deltaMode === 1) {
    return evento.deltaY * PIXELS_POR_LINHA
  }
  if (evento.deltaMode === 2) {
    return evento.deltaY * alturaDaTela
  }
  return evento.deltaY
}

// A posicao do proximo quadro: anda a fracao do que falta, ajustada ao tempo desde o ultimo quadro
// (em ms), para o deslize ter a mesma duracao em telas de 60 Hz ou 120 Hz. Perto do destino, chega
// nele.
export function proximaPosicao(atual: number, destino: number, intervalo: number): number {
  const falta = destino - atual
  if (Math.abs(falta) <= ROLAGEM_SUAVE.parada) {
    return destino
  }
  const fator = 1 - (1 - ROLAGEM_SUAVE.suavidade) ** (intervalo / (1000 / 60))
  return atual + falta * fator
}

// Se o elemento sob o mouse (ou algum acima dele, ate a pagina) ainda pode rolar sozinho nesse
// sentido, a roda fica com ele.
function rolaSozinho(alvo: EventTarget | null, sentido: number): boolean {
  for (let elemento = alvo instanceof Element ? alvo : null; elemento && elemento !== document.documentElement; elemento = elemento.parentElement) {
    if (elemento === document.body) {
      return false
    }
    const { overflowY } = getComputedStyle(elemento)
    if ((overflowY === 'auto' || overflowY === 'scroll') && elemento.scrollHeight > elemento.clientHeight) {
      const noTopo = elemento.scrollTop <= 0
      const noFim = elemento.scrollTop + elemento.clientHeight >= elemento.scrollHeight - 1
      if ((sentido < 0 && !noTopo) || (sentido > 0 && !noFim)) {
        return true
      }
    }
  }
  return false
}

export default function useRolagemSuave(ativo: boolean) {
  useEffect(() => {
    if (!ativo || typeof window.matchMedia !== 'function' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let atual = window.scrollY
    let destino = atual
    let quadro = 0
    let anterior = 0

    const limite = () => Math.max(document.documentElement.scrollHeight - window.innerHeight, 0)

    const parar = () => {
      cancelAnimationFrame(quadro)
      quadro = 0
    }

    const passo = (agora: number) => {
      // Rolada por outro meio no meio do deslize (teclado, barra, um link): para ali.
      if (Math.abs(window.scrollY - atual) > 2) {
        parar()
        return
      }
      atual = proximaPosicao(atual, destino, anterior ? Math.min(agora - anterior, 100) : 1000 / 60)
      anterior = agora
      // Instantaneo: o scroll-behavior: smooth do global.css nao pode animar cada passo.
      window.scrollTo({ top: atual, behavior: 'instant' })
      quadro = atual === destino ? 0 : requestAnimationFrame(passo)
    }

    const aoGirar = (evento: WheelEvent) => {
      if (evento.ctrlKey || evento.defaultPrevented || Math.abs(evento.deltaX) > Math.abs(evento.deltaY)) {
        return
      }
      const deslocamento = deslocamentoDaRoda(evento, window.innerHeight) * ROLAGEM_SUAVE.multiplicador
      if (!deslocamento || rolaSozinho(evento.target, Math.sign(deslocamento))) {
        return
      }
      evento.preventDefault()
      if (!quadro) {
        atual = window.scrollY
        destino = atual
        anterior = 0
      }
      destino = Math.min(Math.max(destino + deslocamento, 0), limite())
      if (!quadro) {
        quadro = requestAnimationFrame(passo)
      }
    }

    window.addEventListener('wheel', aoGirar, { passive: false })
    return () => {
      window.removeEventListener('wheel', aoGirar)
      parar()
    }
  }, [ativo])
}
