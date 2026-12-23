// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ROTA_INICIO } from '../../../rotas'
import Cabecalho from '.'

function abrir(endereco: string) {
  render(
    <MemoryRouter initialEntries={[endereco]}>
      <Cabecalho />
    </MemoryRouter>,
  )
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))

describe('Cabecalho', () => {
  it('leva o nome ao inicio e mostra About, Shower thought e Posts', () => {
    abrir('/')

    expect(screen.getByRole('link', { name: 'Luis Fernando' })).toHaveAttribute('href', ROTA_INICIO)
    expect(menu().getAllByRole('link').map((link) => link.textContent)).toEqual([
      'About',
      'Shower thought',
      'Posts',
    ])
    expect(menu().queryByRole('link', { current: 'page' })).toBeNull()
  })

  it('nao tem os perfis do autor nem botao: so o nome e o menu', () => {
    abrir('/')

    expect(screen.queryByRole('link', { name: /Instagram|GitHub/ })).toBeNull()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getAllByRole('link')).toHaveLength(4)
  })

  it('marca a secao na lista e em cada registro dela', () => {
    abrir('/shower-thought')
    expect(menu().getByRole('link', { current: 'page' })).toHaveTextContent('Shower thought')
  })

  it('marca a secao tambem num registro', () => {
    abrir('/posts/primeira-trilha')
    expect(menu().getByRole('link', { current: 'page' })).toHaveTextContent('Posts')
  })
})
