// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import ListaRegistros from '.'

function abrir() {
  return render(
    <MemoryRouter>
      <ListaRegistros
        registros={[
          { secao: 'posts', slug: 'segundo', titulo: 'Segundo', data: '2026-12-15', resumo: 'Resumo do segundo.', texto: 'x' },
          { secao: 'shower-thought', slug: 'primeira', titulo: 'Primeira', data: '2026-05-03', resumo: 'Resumo da primeira.', texto: 'O **texto** da ideia.' },
        ]}
      />
    </MemoryRouter>,
  )
}

describe('ListaRegistros', () => {
  it('mostra o titulo, o resumo e a data curta, na ordem recebida', () => {
    abrir()

    expect(screen.getAllByRole('listitem').map((item) => item.querySelector('.lista-registros__titulo')?.textContent)).toEqual([
      'Segundo',
      'Primeira',
    ])
    expect(screen.getByText('03 mai. 2026')).toHaveAttribute('datetime', '2026-05-03')
    expect(screen.getByText('Resumo do segundo.')).toBeInTheDocument()
  })

  it('o post e um link para a pagina dele', () => {
    abrir()

    expect(screen.getByRole('link', { name: /^Segundo/ })).toHaveAttribute('href', '/posts/segundo')
  })

  it('o shower thought abre na lista, com o texto e o link para a pagina dele', async () => {
    const { container } = abrir()
    const aberto = container.querySelector('details')!

    expect(aberto).not.toHaveAttribute('open')
    await userEvent.click(screen.getByText('Primeira'))

    expect(aberto).toHaveAttribute('open')
    expect((await screen.findByText('texto')).tagName).toBe('STRONG')
    expect(screen.getByRole('link', { name: 'Abrir a página' })).toHaveAttribute('href', '/shower-thought/primeira')
  })
})
