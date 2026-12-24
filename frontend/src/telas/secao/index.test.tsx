// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Secao from '.'

describe('Secao', () => {
  it('mostra o titulo, a descricao e a busca da secao, e a descricao vai para os buscadores', () => {
    render(
      <MemoryRouter initialEntries={['/shower-thought']}>
        <Secao id="shower-thought" />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Shower thought' })).toBeInTheDocument()
    expect(screen.getByText('Ideias, anotações e reflexões curtas.')).toBeInTheDocument()
    // A busca da secao, so nas ideias.
    expect(screen.getByRole('searchbox', { name: 'Buscar nas ideias' })).toHaveAttribute('placeholder', 'Busque uma ideia')
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      'Ideias, anotações e reflexões curtas.',
    )
    // O titulo na cor da forma de Shower thought no menu.
    expect(document.querySelector('.cabecalho-pagina')).toHaveClass('cabecalho-pagina--shower-thought')
  })

  it('deixa o titulo de Posts na cor da forma de Posts no menu', () => {
    render(
      <MemoryRouter initialEntries={['/posts']}>
        <Secao id="posts" />
      </MemoryRouter>,
    )

    const titulo = screen.getByRole('heading', { level: 1, name: 'Posts' })
    expect(titulo.closest('.cabecalho-pagina')).toHaveClass('cabecalho-pagina--posts')
  })
})
