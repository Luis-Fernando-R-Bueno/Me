// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BarraDeProgresso from '.'

describe('BarraDeProgresso', () => {
  it('comeca vazia e fica escondida do leitor de tela', () => {
    const { container } = render(
      <MemoryRouter>
        <BarraDeProgresso />
      </MemoryRouter>,
    )
    const barra = container.querySelector('.barra-de-progresso')

    expect(barra).toHaveAttribute('aria-hidden', 'true')
    expect(barra).toHaveStyle({ transform: 'scaleX(0)' })
  })
})
