// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Registro } from '../lerRegistro'
import { secaoDoId } from '../secoesDados'
import SecaoDaInicio from '.'

function abrir(registros: Registro[], buscando = false) {
  render(
    <MemoryRouter>
      <SecaoDaInicio secao={secaoDoId('posts')} registros={registros} buscando={buscando} />
    </MemoryRouter>,
  )
}

const registro = (numero: number): Registro => ({
  secao: 'posts',
  slug: `post-${numero}`,
  titulo: `Post ${numero}`,
  data: '2026-12-01',
  resumo: 'Resumo.',
  texto: 'x',
})

describe('SecaoDaInicio', () => {
  it('mostra os 5 mais recentes e o link para a lista', () => {
    abrir([1, 2, 3, 4, 5, 6, 7].map(registro))

    expect(screen.getByRole('heading', { level: 2, name: 'Posts' })).toHaveAttribute('id', 'inicio-posts')
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
    expect(screen.queryByText('Post 6')).toBeNull()
    expect(screen.getByRole('link', { name: 'Ver todos os posts' })).toHaveAttribute('href', '/posts')
  })

  it('na busca, mostra todos os achados, sem o link para a lista', () => {
    abrir([1, 2, 3, 4, 5, 6, 7].map(registro), true)

    expect(screen.getAllByRole('listitem')).toHaveLength(7)
    expect(screen.queryByRole('link', { name: 'Ver todos os posts' })).toBeNull()
  })

  it('sem nada publicado, diz Em breve.', () => {
    abrir([])

    expect(screen.getByText('Em breve.')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Ver todos os posts' })).toBeNull()
  })
})
