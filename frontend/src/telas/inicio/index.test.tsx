// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Inicio from '.'

describe('Inicio', () => {
  it('mostra a abertura, a busca, os cartoes, as secoes e o bloco do fim', () => {
    render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Olá! Eu sou Luis Fernando$/)
    expect(screen.getByRole('searchbox', { name: 'Buscar nos posts e nas ideias' })).toBeInTheDocument()
    const cartoes = within(screen.getByRole('navigation', { name: 'Seções' })).getAllByRole('link')
    expect(cartoes.map((cartao) => cartao.getAttribute('href'))).toEqual(['#inicio-posts', '#inicio-shower-thought', '/about-me'])
    expect(screen.getAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)).toEqual([
      'Posts',
      'Shower thought',
      'Vamos conversar?',
    ])
  })
})
