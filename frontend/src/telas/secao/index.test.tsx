// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Secao from '.'

describe('Secao', () => {
  it('mostra o titulo e a descricao da secao, e a descricao vai para os buscadores', () => {
    render(
      <MemoryRouter initialEntries={['/shower-thought']}>
        <Secao id="shower-thought" />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Shower thought' })).toBeInTheDocument()
    expect(screen.getByText('Ideias, anotações e reflexões curtas.')).toBeInTheDocument()
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Ideias, anotações e reflexões curtas.',
    )
  })
})
