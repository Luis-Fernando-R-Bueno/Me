// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Registro } from '../lerRegistro'
import { secaoDoId } from '../secoesDados'
import HistoricoPorAno from '.'

const registro = (slug: string, data: string): Registro => ({
  secao: 'posts',
  slug,
  titulo: slug,
  data,
  resumo: 'Resumo.',
  texto: 'x',
})

describe('HistoricoPorAno', () => {
  it('agrupa por ano, do mais recente para o mais antigo, com o sumario dos anos', () => {
    render(
      <MemoryRouter>
        <HistoricoPorAno
          secao={secaoDoId('posts')}
          registros={[registro('c', '2026-02-01'), registro('b', '2026-01-01'), registro('a', '2025-07-01')]}
        />
      </MemoryRouter>,
    )

    expect(screen.getAllByRole('heading', { level: 2 }).map((titulo) => titulo.textContent)).toEqual(['2026', '2025'])
    expect(screen.getAllByRole('link', { name: /Resumo\./ })).toHaveLength(3)
    const anos = screen.getByRole('navigation', { name: 'Anos' })
    expect([...anos.querySelectorAll('a')].map((link) => link.getAttribute('href'))).toEqual(['#ano-2026', '#ano-2025'])
  })

  it('sem nada, avisa', () => {
    render(<HistoricoPorAno secao={secaoDoId('posts')} registros={[]} />)

    expect(screen.getByText('Nenhum registro publicado ainda.')).toBeInTheDocument()
  })
})
