// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Inicio from '.'

describe('Inicio', () => {
  it('mostra a apresentacao e as secoes Posts e Shower thought, nessa ordem', () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    )

    expect(screen.getByText('Olá! Eu sou Luis Fernando Rodrigues Bueno.')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)).toEqual([
      'Posts',
      'Shower thought',
    ])
  })
})
