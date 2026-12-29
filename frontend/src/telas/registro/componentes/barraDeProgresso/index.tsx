import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { progressoDaRolagem } from '../../utils/progressoDaRolagem'
import './styles.css'

// A faixa fina no topo da janela que cresce conforme a pagina desce, mostrando quanto falta. So
// visual: o leitor de tela nao a anuncia. A largura muda direto no elemento (sem redesenhar o React)
// e no maximo uma vez por quadro.
function BarraDeProgresso() {
  const barra = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    let quadro = 0

    const atualizar = () => {
      quadro = 0
      const raiz = document.documentElement
      const progresso = progressoDaRolagem(window.scrollY, raiz.scrollHeight, window.innerHeight)
      if (barra.current) {
        barra.current.style.transform = `scaleX(${progresso})`
      }
    }
    const pedirAtualizacao = () => {
      quadro ||= requestAnimationFrame(atualizar)
    }

    atualizar()
    window.addEventListener('scroll', pedirAtualizacao, { passive: true })
    window.addEventListener('resize', pedirAtualizacao)
    // A altura da pagina muda sem rolagem (a tela de um registro chega depois, as imagens carregam).
    const observador = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(pedirAtualizacao)
    observador?.observe(document.body)

    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', pedirAtualizacao)
      window.removeEventListener('resize', pedirAtualizacao)
      observador?.disconnect()
    }
  }, [pathname])

  return <div ref={barra} className="barra-de-progresso" aria-hidden="true" />
}

export default BarraDeProgresso
