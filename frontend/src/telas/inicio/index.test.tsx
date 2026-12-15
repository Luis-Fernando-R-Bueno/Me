// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Inicio from '.'

describe('Inicio', () => {
  it('mostra a saudacao com o nome levando ao Instagram, sem ponto final, e as secoes', () => {
    const { container } = render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    )

    const apresentacao = container.querySelector('.introducao')
    expect(apresentacao).toHaveTextContent(/^Olá! Eu sou Luis Fernando Rodrigues Bueno$/)
    expect(screen.getByRole('link', { name: 'Luis Fernando Rodrigues Bueno' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/luisnanddo',
    )
    expect(screen.queryByText(/Aqui eu publico/)).toBeNull()
    expect(screen.getAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)).toEqual([
      'Posts',
      'Shower thought',
    ])
  })
})
