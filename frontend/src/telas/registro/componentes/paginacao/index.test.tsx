// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Registro } from '../../../../dados/lerRegistro'
import Paginacao from '.'

const registro = (slug: string, titulo: string): Registro => ({
  secao: 'posts',
  slug,
  titulo,
  data: '2026-12-01',
  resumo: 'Resumo.',
  texto: 'x',
})

function abrir(anterior: Registro | null, proximo: Registro | null) {
  render(
    <MemoryRouter>
      <Paginacao anterior={anterior} proximo={proximo} />
    </MemoryRouter>,
  )
}

describe('Paginacao', () => {
  it('leva ao anterior e ao seguinte, com rel prev e next', () => {
    abrir(registro('velho', 'Velho'), registro('novo', 'Novo'))

    expect(screen.getByRole('navigation', { name: 'Anterior e próximo' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Anterior Velho' })).toHaveAttribute('rel', 'prev')
    expect(screen.getByRole('link', { name: 'Próximo Novo' })).toHaveAttribute('href', '/posts/novo')
  })

  it('o lado sem vizinho fica vazio', () => {
    abrir(null, registro('novo', 'Novo'))

    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('sem anterior nem seguinte, nao aparece', () => {
    abrir(null, null)

    expect(screen.queryByRole('navigation')).toBeNull()
  })
})
