// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { Registro } from '../../../../dados/lerRegistro'
import { secaoDoId } from '../../../../dados/secoesDados'
import BuscaNaSecao from '.'

const registros: Registro[] = [
  { secao: 'posts', slug: 'agenda', titulo: 'Uma agenda de eventos', data: '2026-12-02', resumo: 'Resumo.', texto: 'Texto.' },
  { secao: 'posts', slug: 'apostila', titulo: 'Da apostila para a tela', data: '2025-06-01', resumo: 'Resumo.', texto: 'Texto.' },
]

function abrir(lista: Registro[]) {
  return render(
    <MemoryRouter>
      <BuscaNaSecao secao={secaoDoId('posts')} registros={lista} />
    </MemoryRouter>,
  )
}

describe('BuscaNaSecao', () => {
  it('filtra a lista enquanto se digita e anuncia o resultado', () => {
    abrir(registros)

    const campo = screen.getByRole('searchbox', { name: 'Buscar nos posts' })
    expect(campo).toHaveAttribute('placeholder', 'Busque um post')
    expect(screen.getAllByRole('heading', { level: 2 }).map((ano) => ano.textContent)).toEqual(['2026', '2025'])

    fireEvent.change(campo, { target: { value: 'APÓSTILA' } })
    expect(screen.getByRole('status')).toHaveTextContent('1 resultado para “APÓSTILA”')
    expect(screen.getAllByRole('heading', { level: 2 }).map((ano) => ano.textContent)).toEqual(['2025'])
    expect(screen.queryByText('Uma agenda de eventos')).toBeNull()
  })

  it('sem achado, avisa e limpa a busca de volta para a lista inteira', () => {
    abrir(registros)

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'nada disso' } })
    expect(screen.getByRole('status')).toHaveTextContent('Nenhum resultado para “nada disso”.')
    expect(screen.queryByRole('heading', { level: 2 })).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'Limpar a busca' }))
    expect(screen.getByRole('searchbox')).toHaveValue('')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
  })

  it('sem nada publicado, so o aviso, sem a busca', () => {
    abrir([])

    expect(screen.getByText('Nenhum registro publicado ainda.')).toBeInTheDocument()
    expect(screen.queryByRole('searchbox')).toBeNull()
  })
})
