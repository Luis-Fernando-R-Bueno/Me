// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Inicio from '.'

describe('Inicio', () => {
  it('mostra a abertura, os cartoes e as secoes, sem a busca e sem o bloco do fim', () => {
    const { container } = render(
      <MemoryRouter>
        <Inicio />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Olá! Eu sou Luis Fernando$/)
    // O "!" e o "i" que dividem o mesmo ponto.
    expect(container.querySelector('.saudacao-inicio__exclamacao')).toHaveTextContent(/^!$/)
    expect(container.querySelector('.saudacao-inicio__i')).toHaveTextContent(/^i$/)
    expect(screen.queryByRole('searchbox')).toBeNull()
    const cartoes = within(screen.getByRole('navigation', { name: 'Seções' })).getAllByRole('link')
    expect(cartoes.map((cartao) => cartao.getAttribute('href'))).toEqual(['#inicio-posts', '#inicio-shower-thought', '/about-me'])
    expect(screen.getAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)).toEqual([
      'Posts',
      'Shower thought',
    ])
    expect(screen.queryByText('Vamos conversar?')).toBeNull()
  })
})
