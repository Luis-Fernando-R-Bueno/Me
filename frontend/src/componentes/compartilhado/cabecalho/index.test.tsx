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
  it('leva o nome ao inicio e mostra Posts, Shower thought e About me', () => {
    abrir('/about-me')

    expect(screen.getByRole('link', { name: 'Luis Fernando' })).toHaveAttribute('href', ROTA_INICIO)
    expect(menu().getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Posts',
      'Shower thought',
      'About me',
    ])
  })

  it('na pagina inicial, mostra so o menu, sem o nome e sem item marcado', () => {
    abrir('/')

    expect(screen.queryByRole('link', { name: 'Luis Fernando' })).toBeNull()
    expect(menu().getAllByRole('link')).toHaveLength(3)
    expect(menu().queryByRole('link', { current: 'page' })).toBeNull()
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
