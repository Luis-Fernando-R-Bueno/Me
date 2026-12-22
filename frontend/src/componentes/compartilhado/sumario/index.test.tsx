// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { Lightbulb } from 'lucide-react'
import { MemoryRouter } from 'react-router-dom'
import Sumario from '.'

describe('Sumario', () => {
  it('leva cada item a sua parte da pagina, com o icone e a contagem so na tela', () => {
    const { container } = render(
      <MemoryRouter>
        <Sumario
          rotulo="Nesta página"
          itens={[
            { id: 'parte-ideias', titulo: 'Ideias', cor: 'ceu', Icone: Lightbulb, contagem: 3 },
            { id: 'parte-fim', titulo: 'Fim' },
          ]}
        />
      </MemoryRouter>,
    )

    const links = screen.getAllByRole('link')
    expect(screen.getByRole('navigation', { name: 'Nesta página' })).toBeInTheDocument()
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#parte-ideias', '#parte-fim'])
    expect(links[0]).toHaveAccessibleName('Ideias')
    expect(container.querySelectorAll('.sumario__icone')).toHaveLength(1)
    // Antes de medir a rolagem, a primeira parte fica marcada.
    expect(links[0]).toHaveAttribute('aria-current', 'location')
    expect(links[1]).not.toHaveAttribute('aria-current')
  })
})
