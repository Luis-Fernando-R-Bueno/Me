// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ListaRegistros from '.'

describe('ListaRegistros', () => {
  it('mostra a data curta, o titulo com o link e o resumo, na ordem recebida', () => {
    render(
      <MemoryRouter>
        <ListaRegistros
          registros={[
            { secao: 'posts', slug: 'segundo', titulo: 'Segundo', data: '2026-12-15', resumo: 'Resumo do segundo.', texto: 'x' },
            { secao: 'shower-thought', slug: 'primeira', titulo: 'Primeira', data: '2026-05-03', resumo: 'Resumo da primeira.', texto: 'x' },
          ]}
        />
      </MemoryRouter>,
    )

    const links = screen.getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual(['Segundo', 'Primeira'])
    expect(links[1]).toHaveAttribute('href', '/shower-thought/primeira')
    expect(screen.getByText('03 mai. 2026')).toHaveAttribute('datetime', '2026-05-03')
    expect(screen.getByText('Resumo do segundo.')).toBeInTheDocument()
  })
})
