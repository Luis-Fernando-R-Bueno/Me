// @vitest-environment jsdom
import { render } from '@testing-library/react'
import TexturaPontos from '.'

describe('TexturaPontos', () => {
  it('poe um canvas so visual, com a classe extra, sem desenhar onde falta o canvas 2D', () => {
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext')
    const { container } = render(<TexturaPontos className="extra" />)

    const canvas = container.querySelector('canvas')
    expect(canvas).toHaveAttribute('aria-hidden', 'true')
    expect(canvas).toHaveClass('textura-pontos', 'extra')
    // O jsdom nao tem Path2D nem os observadores: o componente nem pede o contexto.
    expect(getContext).not.toHaveBeenCalled()
    getContext.mockRestore()
  })
})
