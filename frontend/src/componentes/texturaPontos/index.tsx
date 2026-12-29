import { useEffect, useRef } from 'react'
import { animarPontos } from '../../utils/pontosEmOnda'
import './styles.css'

// A textura de pontos em onda (pontosEmOnda), como fundo de um bloco: o canvas ocupa o pai inteiro,
// atras do conteudo, sem receber o mouse e sem nada para o leitor de tela. No HTML gerado, o canvas vem
// vazio; no navegador, o laco liga ao montar e desliga ao desmontar. Sem o que ele precisa (o canvas
// 2D e os observadores de tamanho e de tela), fica so o fundo.
function TexturaPontos({ className = '' }: { className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = tela.current
    if (
      !canvas ||
      typeof window.matchMedia !== 'function' ||
      typeof ResizeObserver === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      typeof Path2D === 'undefined'
    ) {
      return
    }
    const contexto = canvas.getContext('2d')
    return contexto ? animarPontos(canvas, contexto) : undefined
  }, [])

  return <canvas ref={tela} className={`textura-pontos ${className}`.trim()} aria-hidden="true" />
}

export default TexturaPontos
